/* ============================================================
 * admin.js — 管理员面板（本机演示级，纯前端）
 * 仅对登录角色为 admin 的账号开放；管理范围限于当前浏览器
 * localStorage 中已注册的用户记录。不连接后端、不跨设备同步。
 * ============================================================ */

function renderAdmin() {
  const root = $("view-admin");

  if (!elsAuth.isAdmin()) {
    root.innerHTML = `
      <div class="card empty-state">
        <div class="icon">🔒</div>
        <h2>无管理员权限</h2>
        <p>该页面仅对管理员账号开放。如需要本机管理员功能，请使用内置管理员账号登录。</p>
      </div>`;
    return;
  }

  const users = elsAuth.listUsers();
  const me = elsAuth.currentUsername();

  const totalXp = users.reduce((s, u) => s + (u.progress.xp || 0), 0);
  const totalAnswered = users.reduce((s, u) => s + (u.progress.answered || 0), 0);
  const totalCorrect = users.reduce((s, u) => s + (u.progress.correct || 0), 0);
  const totalErrors = users.reduce((s, u) => s + (u.progress.errors.length), 0);
  const adminCount = users.filter(u => u.role === "admin").length;
  const acc = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const topicCount = ELS_DATA.length;
  const wordCount = elsAllWords().length;
  const sentenceCount = elsAllSentences().length;
  const dialogueCount = elsAllDialogues().length;
  const phonemeCount = ELS_PHONETICS.length;

  root.innerHTML = `
    <div class="card">
      <div class="quiz-head">
        <h2>🛠️ 管理后台</h2>
        <span class="quiz-tag">本机演示模式</span>
      </div>
      <p class="muted" style="margin:6px 0 14px">管理对象为当前浏览器中注册的练习账号；所有数据只保存在本机，不会上传服务器。</p>

      <div class="stat-grid admin-stat-grid">
        <div class="stat-tile"><div class="num">${users.length}</div><div class="label">本机用户（管理员 ${adminCount}）</div></div>
        <div class="stat-tile"><div class="num">${totalXp}</div><div class="label">累计经验值 XP</div></div>
        <div class="stat-tile"><div class="num">${acc}%</div><div class="label">累计听力正确率</div></div>
        <div class="stat-tile"><div class="num">${totalErrors}</div><div class="label">错题总数</div></div>
      </div>

      <div class="bank-overview">
        <h3>题库概览</h3>
        <div class="bank-chips">
          <span class="chip">话题 ${topicCount}</span>
          <span class="chip">单词 ${wordCount}</span>
          <span class="chip">句子 ${sentenceCount}</span>
          <span class="chip">对话 ${dialogueCount}</span>
          <span class="chip">音标 ${phonemeCount}</span>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>用户列表</h3>
      <div class="table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>用户名</th><th>角色</th><th>注册时间</th><th>XP</th>
              <th>听力（对/答）</th><th>口语轮数</th><th>错题</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${users.map(u => {
              const p = u.progress || {};
              const isSelf = u.username === me;
              const isAdminRow = u.role === "admin";
              const joined = formatTime(u.createdAt);
              const rowAcc = p.answered ? `${p.correct}/${p.answered}` : "—";
              return `
              <tr>
                <td><strong>${escapeHtml(u.username)}</strong>${isSelf ? ' <span class="quiz-tag">当前账号</span>' : ""}</td>
                <td>${isAdminRow ? '<span class="role-badge admin">管理员</span>' : '<span class="role-badge">学生</span>'}</td>
                <td class="muted">${joined}</td>
                <td>${p.xp || 0}</td>
                <td>${rowAcc}</td>
                <td>${p.speakRounds || 0}</td>
                <td>${(p.errors || []).length}</td>
                <td class="admin-actions">
                  <button class="btn btn-light" data-reset="${escapeHtml(u.username)}" type="button"
                    ${isSelf || isAdminRow ? "disabled" : ""}>重置记录</button>
                  <button class="btn btn-danger" data-del="${escapeHtml(u.username)}" type="button"
                    ${isSelf || isAdminRow ? "disabled" : ""}>删除用户</button>
                </td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <p class="muted" id="admin-message" style="margin-top:12px"></p>
    </div>

    <div class="card">
      <h3>修改当前账号密码</h3>
      <p class="muted" style="margin:6px 0 14px">仅修改本机保存的登录密码；下次登录需使用新密码。</p>
      <form id="admin-pwd-form" autocomplete="off">
        <div class="setup-row">
          <label>原密码</label>
          <input id="pwd-old" type="password" maxlength="32" placeholder="当前密码" />
          <label>新密码</label>
          <input id="pwd-new" type="password" maxlength="32" placeholder="至少 4 个字符" />
          <label>确认新密码</label>
          <input id="pwd-confirm" type="password" maxlength="32" placeholder="再次输入新密码" />
          <button class="btn btn-primary" type="submit">更新密码</button>
        </div>
        <p class="muted" id="pwd-message"></p>
      </form>
    </div>

    <div class="card notice-card">
      <h3>⚠️ 安全边界（请务必阅读）</h3>
      <ul class="notice-list">
        <li>本站是纯静态网页，没有服务器和数据库；管理员权限与账号信息都保存在本机浏览器中。</li>
        <li>前端代码对所有访问者可见，内置管理员密码可在源码中查看，本后台<strong>不是生产级权限系统</strong>。</li>
        <li>重置或删除用户只影响当前浏览器中的本地记录；其他设备、其他浏览器上的账号不受影响。</li>
        <li>请勿在本站使用其他平台的重要密码；正式多用户教学场景需要配套后端、数据库与服务端鉴权。</li>
      </ul>
    </div>`;

  const msg = $("admin-message");

  document.querySelectorAll("[data-reset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.reset;
      if (!confirm(`确定重置「${name}」的全部练习记录（XP、星星、错题等）吗？此操作不可恢复。`)) return;
      const res = elsAuth.adminResetUser(name);
      msg.textContent = res.msg;
      msg.className = res.ok ? "muted ok-text" : "muted error-text";
      if (res.ok) renderAdmin();
    });
  });

  document.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.del;
      if (!confirm(`确定删除本机用户「${name}」及其全部练习记录吗？此操作不可恢复。`)) return;
      const res = elsAuth.adminDeleteUser(name);
      msg.textContent = res.msg;
      msg.className = res.ok ? "muted ok-text" : "muted error-text";
      if (res.ok) renderAdmin();
    });
  });

  $("admin-pwd-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const oldPwd = $("pwd-old").value;
    const newPwd = $("pwd-new").value;
    const confirmPwd = $("pwd-confirm").value;
    const pMsg = $("pwd-message");
    if (newPwd !== confirmPwd) {
      pMsg.textContent = "两次输入的新密码不一致";
      pMsg.className = "error-text";
      return;
    }
    const res = elsAuth.changePassword(oldPwd, newPwd);
    pMsg.textContent = res.msg;
    pMsg.className = res.ok ? "ok-text" : "error-text";
    if (res.ok) $("admin-pwd-form").reset();
  });
}
