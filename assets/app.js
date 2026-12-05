/* ============================================================
 * app.js — 听说乐园 主逻辑：首页 / 听力闯关 / 口语跟读 /
 * 音标跟读 / 错题本 / 进度 / 管理后台
 * 纯原生 JavaScript，无框架、无外部网络依赖。
 * ============================================================ */

const $ = (id) => document.getElementById(id);

/* ---------------- 工具 ---------------- */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(iso) {
  try {
    const d = new Date(iso);
    return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
  } catch (e) {
    return "";
  }
}

function zhDistractors(targetZh, allZh, n = 3) {
  const others = shuffle(allZh.filter((z) => z && z !== targetZh));
  return others.slice(0, n);
}

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------------- 登录 / 注册 ---------------- */
let authMode = "login";

function showAuth() {
  $("shell").classList.add("hidden");
  $("view-auth").classList.remove("hidden");
  setAuthMode("login");
  $("auth-message").textContent = "";
  $("auth-message").className = "auth-message";
}

function setAuthMode(mode) {
  authMode = mode;
  $("tab-login").classList.toggle("active", mode === "login");
  $("tab-register").classList.toggle("active", mode === "register");
  $("auth-submit").textContent = mode === "login" ? "登录" : "注册并开始练习";
}

$("tab-login").addEventListener("click", () => setAuthMode("login"));
$("tab-register").addEventListener("click", () => setAuthMode("register"));

$("auth-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = $("auth-username").value;
  const password = $("auth-password").value;
  const msg = $("auth-message");
  const res = authMode === "login" ? elsAuth.login(username, password) : elsAuth.register(username, password);
  if (res.ok) {
    msg.textContent = res.msg;
    msg.className = "auth-message ok";
    enterApp();
  } else {
    msg.textContent = res.msg;
    msg.className = "auth-message error";
  }
});

function enterApp() {
  $("view-auth").classList.add("hidden");
  $("shell").classList.remove("hidden");
  refreshHeader();
  refreshNavRole();
  showView("dashboard");
}

$("btn-logout").addEventListener("click", () => {
  elsSpeech.stop();
  elsAuth.logout();
  showAuth();
});

/* ---------------- 顶部状态 ---------------- */
function refreshHeader() {
  const p = elsAuth.getProgress();
  if (!p) return;
  const { level, next } = elsLevelOf(p.xp);
  $("header-level").textContent = `${level.icon} ${level.name}`;
  $("header-xp").textContent = `${p.xp} XP`;
  const pct = next ? Math.min(100, Math.round(((p.xp - level.min) / (next.min - level.min)) * 100)) : 100;
  $("header-xp-fill").style.width = `${pct}%`;
  const roleBadge = $("header-role");
  if (roleBadge) roleBadge.textContent = elsAuth.isAdmin() ? "管理员" : "学生";
}

function refreshNavRole() {
  const adminBtn = $("nav-admin");
  if (adminBtn) adminBtn.classList.toggle("hidden", !elsAuth.isAdmin());
}

/* ---------------- 导航 ---------------- */
const viewRenderers = {
  dashboard: renderDashboard,
  listening: renderListeningSetup,
  speaking: renderSpeakingSetup,
  phonetics: renderPhonetics,
  errors: renderErrors,
  profile: renderProfile,
  admin: renderAdmin
};

function showView(name) {
  if (name === "admin" && !elsAuth.isAdmin()) name = "dashboard";
  elsSpeech.stop();
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  $(`view-${name}`).classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  refreshHeader();
  (viewRenderers[name] || renderDashboard)();
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});

/* ---------------- 首页 ---------------- */
function renderDashboard() {
  const p = elsAuth.getProgress();
  if (!p) return;
  const acc = p.answered ? Math.round((p.correct / p.answered) * 100) : 0;
  const username = elsAuth.currentUsername();

  const stats = [
    { num: `${acc}%`, label: "听力正确率" },
    { num: p.speakBest ? `${p.speakBest}` : "—", label: "口语最佳分" },
    { num: p.streak, label: "连续打卡（天）" },
    { num: p.errors.length, label: "错题数量" }
  ];

  const modules = [
    { key: "listening", icon: "👂", title: "听力闯关", desc: "听单词、句子和短对话，选出正确意思，训练听觉反应。" },
    { key: "speaking", icon: "🎤", title: "口语跟读", desc: "听标准发音后跟读句子，系统逐词打分，标出没读准的词。" },
    { key: "phonetics", icon: "🔤", title: "音标跟读", desc: "常见元音辅音例词跟读，配合发音要点，打牢基础发音。" },
    { key: "errors", icon: "📕", title: "错题本", desc: "听力选错、口语读错的内容自动收集，方便回头重练。" },
    { key: "profile", icon: "👤", title: "我的进度", desc: "查看经验值、等级、连续打卡和练习记录，见证自己的进步。" }
  ];
  if (elsAuth.isAdmin()) {
    modules.push({ key: "admin", icon: "🛠️", title: "管理后台", desc: "查看本机用户与练习统计，重置或删除本地账号，修改登录密码。" });
  }

  $("view-dashboard").innerHTML = `
    <div class="hero-banner">
      <div>
        <h2 class="welcome">你好，<span class="name">${escapeHtml(username)}</span>！</h2>
        <p class="hero-sub">今天也来练一会儿听说吧 💪</p>
      </div>
      <div class="hero-badge">沪教版初中英语 · 听说练习</div>
    </div>
    <div class="stat-grid">
      ${stats.map(s => `<div class="stat-tile"><div class="num">${s.num}</div><div class="label">${s.label}</div></div>`).join("")}
    </div>
    <div class="module-grid">
      ${modules.map(m => `
        <button class="module-card" data-go="${m.key}" type="button">
          <div class="icon">${m.icon}</div>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
        </button>`).join("")}
    </div>`;

  document.querySelectorAll("[data-go]").forEach((card) => {
    card.addEventListener("click", () => showView(card.dataset.go));
  });
}

/* ================= 听力闯关 ================= */
const listenState = { theme: "all", queue: [], index: 0, correct: 0, answered: 0, xpGained: 0, locked: false };

function themeOptions(selected) {
  return ELS_DATA.map(u => `<option value="${u.id}" ${u.id === selected ? "selected" : ""}>${u.grade} · ${u.theme}</option>`).join("");
}

function renderListeningSetup() {
  $("view-listening").innerHTML = `
    <div class="card">
      <h2>👂 听力闯关</h2>
      <p class="muted" style="margin:8px 0 4px">每轮 8 题：单词辨义 → 句子理解 → 短对话理解交替出现。听完后点击你认为正确的选项。</p>
      <div class="setup-row">
        <label>话题范围</label>
        <select id="listen-theme">
          <option value="all">全部话题</option>
          ${themeOptions(listenState.theme)}
        </select>
        <button id="listen-start" class="btn btn-primary" type="button">开始闯关</button>
      </div>
      <p class="muted">提示：点击“播放”按钮可反复听音频；发音使用浏览器内置语音，不产生任何费用。</p>
    </div>`;

  $("listen-theme").addEventListener("change", (e) => { listenState.theme = e.target.value; });
  $("listen-start").addEventListener("click", startListening);
}

function buildListenQueue(theme) {
  const match = (unitId) => theme === "all" || unitId === theme;
  const words = shuffle(elsAllWords().filter(w => match(w.unitId)));
  const sentences = shuffle(elsAllSentences().filter(s => match(s.unitId)));
  const dialogues = shuffle(elsAllDialogues().filter(d => match(d.unitId)));

  const pools = [
    words.map(d => ({ kind: "word", data: d })),
    sentences.map(d => ({ kind: "sentence", data: d })),
    dialogues.map(d => ({ kind: "dialogue", data: d }))
  ];

  const queue = [];
  let i = 0;
  while (queue.length < 8 && pools.some(p => p.length)) {
    const pool = pools[i % pools.length];
    if (pool.length) queue.push(pool.shift());
    i++;
  }
  return queue;
}

function startListening() {
  listenState.queue = buildListenQueue(listenState.theme);
  listenState.index = 0;
  listenState.correct = 0;
  listenState.answered = 0;
  listenState.xpGained = 0;
  listenState.locked = false;
  if (!listenState.queue.length) {
    $("view-listening").innerHTML = `<div class="card empty-state"><div class="icon">🔇</div>该话题暂时没有题目，请换一个话题试试。</div>`;
    return;
  }
  renderListenQuestion();
}

function renderListenQuestion() {
  const item = listenState.queue[listenState.index];
  if (!item) return renderListenEnd();
  listenState.locked = false;
  const total = listenState.queue.length;
  let tag, audioBtn, questionHtml, options, correctIndex;

  if (item.kind === "word") {
    tag = "单词辨义";
    audioBtn = `<button class="btn btn-light" id="play-audio" type="button">🔊 播放单词</button>`;
    questionHtml = `<div class="question-en">What does the word mean?</div><div class="question-zh">听到的单词是什么意思？</div>`;
    const poolZh = elsAllWords().map(w => w.zh);
    options = shuffle([item.data.zh, ...zhDistractors(item.data.zh, poolZh)]);
    correctIndex = options.indexOf(item.data.zh);
  } else if (item.kind === "sentence") {
    tag = "句子理解";
    audioBtn = `<button class="btn btn-light" id="play-audio" type="button">🔊 播放句子</button>`;
    questionHtml = `<div class="question-en">What does the sentence mean?</div><div class="question-zh">听到的句子是什么意思？</div>`;
    const poolZh = elsAllSentences().map(s => s.zh);
    options = shuffle([item.data.zh, ...zhDistractors(item.data.zh, poolZh)]);
    correctIndex = options.indexOf(item.data.zh);
  } else {
    tag = "对话理解";
    audioBtn = `<button class="btn btn-light" id="play-dialogue" type="button">🔊 播放对话</button>`;
    questionHtml = `<div class="question-en">${escapeHtml(item.data.question)}</div><div class="question-zh">${escapeHtml(item.data.zhQuestion)}</div>`;
    options = item.data.options;
    correctIndex = item.data.answer;
  }

  $("view-listening").innerHTML = `
    <div class="card">
      <div class="quiz-head">
        <span class="quiz-tag">${tag}</span>
        <span class="quiz-progress">第 ${listenState.index + 1} / ${total} 题</span>
      </div>
      ${questionHtml}
      <div class="audio-row">${audioBtn}<span class="muted" id="listen-unit">话题：${escapeHtml(item.data.unit || "")}</span></div>
      <div class="option-list" id="option-list">
        ${options.map((opt, i) => `<button class="option" data-i="${i}" type="button">${escapeHtml(opt)}</button>`).join("")}
      </div>
      <div id="feedback"></div>
      <div class="audio-row">
        <button id="next-btn" class="btn btn-primary hidden" type="button">下一题</button>
      </div>
    </div>`;

  if (item.kind === "dialogue") {
    $("play-dialogue").addEventListener("click", () => elsSpeech.speakSequence(item.data.lines, 1));
  } else {
    $("play-audio").addEventListener("click", () => elsSpeech.playItem(item.data, 1));
  }

  document.querySelectorAll(".option").forEach((btn) => {
    btn.addEventListener("click", () => handleListenAnswer(Number(btn.dataset.i), correctIndex, item));
  });
  $("next-btn").addEventListener("click", () => {
    listenState.index += 1;
    renderListenQuestion();
  });
}

function handleListenAnswer(choice, correctIndex, item) {
  if (listenState.locked) return;
  listenState.locked = true;
  listenState.answered += 1;
  const p = elsAuth.getProgress();
  const isCorrect = choice === correctIndex;

  document.querySelectorAll(".option").forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctIndex) btn.classList.add("correct");
    else if (i === choice) btn.classList.add("wrong");
  });

  const fb = $("feedback");
  if (isCorrect) {
    listenState.correct += 1;
    listenState.xpGained += 10;
    elsAuth.updateProgress({
      xp: p.xp + 10,
      stars: p.stars + 1,
      answered: p.answered + 1,
      correct: p.correct + 1
    });
    fb.innerHTML = `<div class="feedback good">✅ 答对啦！+10 XP，获得 1 颗 ⭐</div>`;
  } else {
    listenState.xpGained += 2;
    elsAuth.updateProgress(
      { xp: p.xp + 2, answered: p.answered + 1 },
      {
        type: `听力 · ${item.kind === "word" ? "单词" : item.kind === "sentence" ? "句子" : "对话"}`,
        en: item.data.en || item.data.question,
        zh: item.data.zh || item.data.zhQuestion,
        reason: "选择题回答错误",
        time: new Date().toISOString()
      }
    );
    fb.innerHTML = `<div class="feedback bad">❌ 正确答案已标绿，听听原文再记一遍吧。+2 XP</div>`;
  }
  $("next-btn").classList.remove("hidden");
  refreshHeader();
}

function renderListenEnd() {
  const acc = listenState.answered ? Math.round((listenState.correct / listenState.answered) * 100) : 0;
  $("view-listening").innerHTML = `
    <div class="card empty-state">
      <div class="icon">🏁</div>
      <h2>本轮闯关结束</h2>
      <p style="margin:14px 0">答对 <strong>${listenState.correct}</strong> / ${listenState.answered} 题，正确率 ${acc}%，获得 ${listenState.xpGained} XP</p>
      <div class="audio-row" style="justify-content:center">
        <button id="again" class="btn btn-primary" type="button">再来一轮</button>
        <button id="back-home" class="btn btn-ghost" type="button">返回首页</button>
      </div>
    </div>`;
  $("again").addEventListener("click", startListening);
  $("back-home").addEventListener("click", () => showView("dashboard"));
}

/* ================= 口语跟读 ================= */
const speakState = { theme: "all", mode: "word", pool: [], index: 0, rounds: 0, best: 0, lastScore: null };

function renderSpeakingSetup() {
  $("view-speaking").innerHTML = `
    <div class="card">
      <h2>🎤 口语跟读</h2>
      <p class="muted" style="margin:8px 0 4px">先听发音，再点击麦克风朗读目标句子，系统逐词比对并打分；没读准的词会标红。</p>
      <div class="setup-row">
        <label>练习内容</label>
        <select id="speak-mode">
          <option value="word" ${speakState.mode === "word" ? "selected" : ""}>单词跟读</option>
          <option value="sentence" ${speakState.mode === "sentence" ? "selected" : ""}>句子跟读</option>
        </select>
        <label>话题范围</label>
        <select id="speak-theme">
          <option value="all">全部话题</option>
          ${themeOptions(speakState.theme)}
        </select>
        <button id="speak-start" class="btn btn-primary" type="button">开始练习</button>
      </div>
      <p class="muted" id="asr-note"></p>
    </div>`;

  $("asr-note").textContent = elsSpeech.asrSupported
    ? "当前浏览器支持语音识别；如麦克风被拒绝，请在浏览器地址栏允许麦克风权限后重试。"
    : "当前浏览器不支持语音识别（如部分 Safari）：可手动输入朗读内容，或使用“自评过关”完成练习。";

  $("speak-mode").addEventListener("change", (e) => { speakState.mode = e.target.value; });
  $("speak-theme").addEventListener("change", (e) => { speakState.theme = e.target.value; });
  $("speak-start").addEventListener("click", startSpeaking);
}

function startSpeaking() {
  const match = (id) => speakState.theme === "all" || id === speakState.theme;
  const source = speakState.mode === "word" ? elsAllWords() : elsAllSentences();
  speakState.pool = shuffle(source.filter(x => match(x.unitId)));
  speakState.index = 0;
  speakState.rounds = 0;
  speakState.best = 0;
  speakState.lastScore = null;
  if (!speakState.pool.length) {
    $("view-speaking").innerHTML = `<div class="card empty-state"><div class="icon">🔇</div>该话题暂时没有练习内容，请换一个话题试试。</div>`;
    return;
  }
  renderSpeakCard();
}

function renderSpeakCard() {
  const item = speakState.pool[speakState.index];
  if (!item) return renderSpeakEnd();
  speakState.lastScore = null;

  $("view-speaking").innerHTML = `
    <div class="card">
      <div class="quiz-head">
        <span class="quiz-tag">${speakState.mode === "word" ? "单词跟读" : "句子跟读"} · ${escapeHtml(item.unit || "")}</span>
        <span class="quiz-progress">第 ${speakState.index + 1} / ${speakState.pool.length} 条</span>
      </div>
      <div class="speak-target">${escapeHtml(item.en)}</div>
      <div class="speak-hint">${escapeHtml(item.zh)}</div>

      <div class="audio-row">
        <button class="btn btn-light" id="play-slow" type="button">🐢 慢速播放（0.75×）</button>
        <button class="btn btn-light" id="play-normal" type="button">🔊 常速播放（1×）</button>
      </div>

      <div class="score-box">
        <button class="mic-btn" id="mic-btn" type="button" title="点击开始朗读">🎙️</button>
        <div class="score-circle" id="score-circle">--</div>
        <div>
          <div class="speech-result" id="speech-result">${elsSpeech.asrSupported ? "点击麦克风，朗读上面的内容" : "浏览器不支持语音识别，可在下方输入你朗读的内容"}</div>
          <div class="muted" id="score-msg"></div>
        </div>
      </div>

      <div class="word-chips" id="word-chips"></div>

      <div id="fallback-area" class="hidden">
        <textarea class="fallback-textarea" id="manual-text" placeholder="输入你读到的英文内容（可选）"></textarea>
        <div class="audio-row">
          <button class="btn btn-light" id="manual-score" type="button">按输入内容打分</button>
          <button class="btn btn-light" id="manual-pass" type="button">我已读熟，自评过关</button>
        </div>
      </div>

      <div class="audio-row">
        <button class="btn btn-ghost" id="retry-btn" type="button">🔁 再练一次</button>
        <button class="btn btn-primary" id="next-speak" type="button">下一条</button>
      </div>
    </div>`;

  $("play-slow").addEventListener("click", () => elsSpeech.playItem(item, 0.75));
  $("play-normal").addEventListener("click", () => elsSpeech.playItem(item, 1));
  $("next-speak").addEventListener("click", () => { speakState.index += 1; renderSpeakCard(); });
  $("retry-btn").addEventListener("click", renderSpeakCard);

  if (elsSpeech.asrSupported) {
    $("mic-btn").addEventListener("click", onMicClick);
  } else {
    $("fallback-area").classList.remove("hidden");
    $("manual-score").addEventListener("click", () => {
      const typed = $("manual-text").value;
      applySpeakingScore(elsScoreSpeaking(item.en, typed), item, false);
    });
    $("manual-pass").addEventListener("click", () => applySpeakingScore({ score: 100, matched: elsNormalize(item.en).split(" ").filter(Boolean), missing: [], said: [] }, item, true));
  }
}

async function onMicClick() {
  const item = speakState.pool[speakState.index];
  const mic = $("mic-btn");
  mic.classList.add("recording");
  mic.textContent = "…";
  const res = await elsSpeech.recognizeOnce();
  mic.classList.remove("recording");
  mic.textContent = "🎙️";

  if (!res.ok) {
    const note = {
      unsupported: "当前浏览器不支持语音识别，请使用下方手动输入。",
      "not-allowed": "麦克风权限被拒绝，请在浏览器设置中允许后重试。",
      "no-speech": "没有听到声音，靠近麦克风再试一次。",
      network: "语音识别网络异常，可改用手动输入练习。",
      aborted: "识别已中断，请再试一次。"
    }[res.error] || "识别失败，请再试一次。";
    $("speech-result").textContent = note;
    if (res.error === "unsupported") $("fallback-area").classList.remove("hidden");
    return;
  }
  $("speech-result").textContent = `识别结果：${res.text}`;
  applySpeakingScore(elsScoreSpeaking(item.en, res.text), item, false);
}

function applySpeakingScore(scored, item, selfPassed) {
  const p = elsAuth.getProgress();
  if (!p) return;
  speakState.lastScore = scored.score;
  speakState.rounds += 1;
  speakState.best = Math.max(speakState.best, p.speakBest, scored.score);

  let xp, star = 0, msg;
  if (scored.score >= 80) { xp = 12; star = 1; msg = "🎉 发音很扎实，继续保持！"; }
  else if (scored.score >= 60) { xp = 8; msg = "👍 不错，把标红的词再多读几遍。"; }
  else { xp = 3; msg = "💪 别灰心，先慢速跟读，再逐词练习标红部分。"; }

  const newBest = Math.max(p.speakBest, scored.score);
  const patch = {
    xp: p.xp + xp,
    stars: p.stars + star,
    speakRounds: p.speakRounds + 1,
    speakBest: newBest
  };

  let errorPayload = null;
  if (scored.score < 60 && !selfPassed) {
    errorPayload = {
      type: "口语跟读",
      en: item.en,
      zh: item.zh,
      reason: scored.missing.length ? `未读准：${scored.missing.join(", ")}` : "朗读完整度不足",
      time: new Date().toISOString()
    };
  }
  elsAuth.updateProgress(patch, errorPayload);

  const circle = $("score-circle");
  circle.textContent = scored.score;
  circle.style.color = scored.score >= 80 ? "var(--green)" : scored.score >= 60 ? "var(--amber)" : "var(--red)";
  circle.style.background = scored.score >= 80 ? "#ecf9f2" : scored.score >= 60 ? "#fdf3e3" : "#fdeef0";
  $("score-msg").textContent = `${msg} 本轮 +${xp} XP${star ? "，+1 ⭐" : ""}`;

  const tokens = elsNormalize(item.en).split(" ").filter(Boolean);
  $("word-chips").innerHTML = tokens.map(t =>
    `<span class="chip ${scored.missing.includes(t) ? "missing" : "matched"}">${t}</span>`
  ).join("");

  refreshHeader();
}

function renderSpeakEnd() {
  const p = elsAuth.getProgress();
  $("view-speaking").innerHTML = `
    <div class="card empty-state">
      <div class="icon">🎯</div>
      <h2>本轮练习完成</h2>
      <p style="margin:14px 0">本轮练习 ${speakState.pool.length} 条，你的历史口语最佳分为 <strong>${p ? p.speakBest : 0}</strong> 分。</p>
      <div class="audio-row" style="justify-content:center">
        <button id="speak-again" class="btn btn-primary" type="button">再来一轮</button>
        <button id="speak-home" class="btn btn-ghost" type="button">返回首页</button>
      </div>
    </div>`;
  $("speak-again").addEventListener("click", startSpeaking);
  $("speak-home").addEventListener("click", () => showView("dashboard"));
}

/* ================= 音标跟读 ================= */
function renderPhonetics() {
  $("view-phonetics").innerHTML = `
    <div class="card">
      <h2>🔤 音标跟读</h2>
      <p class="muted" style="margin:6px 0 4px">点击播放按钮听例词，跟读模仿发音；下方文字为发音要点。例词由浏览器语音合成本地朗读，不调用外部音频接口。</p>
    </div>
    <div class="phonetic-grid">
      ${ELS_PHONETICS.map((p, i) => `
        <div class="phonetic-card">
          <div class="phonetic-symbol">${escapeHtml(p.symbol)}</div>
          <div class="phonetic-example">${escapeHtml(p.example)}</div>
          <div class="phonetic-zh">${escapeHtml(p.zh)}</div>
          <p class="phonetic-tip muted">${escapeHtml(p.tip)}</p>
          <button class="btn btn-light" data-phon="${i}" type="button">🔊 播放例词</button>
        </div>`).join("")}
    </div>`;

  document.querySelectorAll("[data-phon]").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = ELS_PHONETICS[Number(btn.dataset.phon)];
      elsSpeech.playItem(item, 0.9);
    });
  });
}

/* ================= 错题本 ================= */
function renderErrors() {
  const p = elsAuth.getProgress();
  if (!p) return;
  if (!p.errors.length) {
    $("view-errors").innerHTML = `
      <div class="card empty-state">
        <div class="icon">📕</div>
        <h2>错题本是空的</h2>
        <p>听力答错或口语读不准的内容会自动收集到这里，方便回头复习。</p>
      </div>`;
    return;
  }
  $("view-errors").innerHTML = `
    <div class="card">
      <div class="quiz-head">
        <h2>📕 错题本</h2>
        <button id="clear-errors" class="btn btn-danger" type="button">清空错题</button>
      </div>
      <div id="error-list">
        ${p.errors.map((e, i) => `
          <div class="error-row">
            <div class="info">
              <div class="en"><span class="quiz-tag">${escapeHtml(e.type)}</span> ${escapeHtml(e.en)}</div>
              <div class="zh">${escapeHtml(e.zh)}</div>
              <div class="reason">${escapeHtml(e.reason || "")} · ${formatTime(e.time)}</div>
            </div>
            <div class="error-actions">
              <button class="btn btn-light" data-replay="${i}" type="button">🔊</button>
              <button class="btn btn-danger" data-del="${i}" type="button">删除</button>
            </div>
          </div>`).join("")}
      </div>
    </div>`;

  document.querySelectorAll("[data-replay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const e = p.errors[Number(btn.dataset.replay)];
      elsSpeech.playItem({ en: e.en, audio: "" }, 0.9);
    });
  });
  document.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      elsAuth.removeError(Number(btn.dataset.del));
      renderErrors();
    });
  });
  $("clear-errors").addEventListener("click", () => {
    if (confirm("确定要清空全部错题记录吗？")) {
      elsAuth.updateProgress({ errors: [] });
      renderErrors();
    }
  });
}

/* ================= 我的进度 ================= */
function renderProfile() {
  const p = elsAuth.getProgress();
  const user = elsAuth.getUser(elsAuth.currentUsername());
  if (!p || !user) return;
  const acc = p.answered ? Math.round((p.correct / p.answered) * 100) : 0;
  const { level, next } = elsLevelOf(p.xp);
  const joinDate = new Date(user.createdAt).toLocaleDateString("zh-CN");

  $("view-profile").innerHTML = `
    <div class="card">
      <h2>👤 我的进度</h2>
      <p class="muted" style="margin:6px 0 16px">账号：${escapeHtml(user.username)} · 角色：${user.role === "admin" ? "管理员" : "学生"} · 注册于 ${joinDate}</p>
      <div class="profile-grid">
        <div class="profile-item"><div class="label">当前等级</div><div class="value">${level.icon} ${level.name}</div></div>
        <div class="profile-item"><div class="label">经验值 XP</div><div class="value">${p.xp}${next ? ` / ${next.min} 升级` : "（已满级）"}</div></div>
        <div class="profile-item"><div class="label">听力作答 / 答对</div><div class="value">${p.answered} / ${p.correct}（${acc}%）</div></div>
        <div class="profile-item"><div class="label">口语练习轮数 / 最佳分</div><div class="value">${p.speakRounds} / ${p.speakBest || "—"}</div></div>
        <div class="profile-item"><div class="label">连续打卡</div><div class="value">${p.streak} 天</div></div>
        <div class="profile-item"><div class="label">收藏星星 / 错题</div><div class="value">⭐ ${p.stars} · ${p.errors.length} 条</div></div>
      </div>
      <div class="audio-row" style="margin-top:18px">
        <button id="reset-data" class="btn btn-danger" type="button">清空我的练习记录</button>
        <button id="logout-2" class="btn btn-ghost" type="button">退出登录</button>
      </div>
      <p class="muted" style="margin-top:14px;line-height:1.8">
        说明：本网站为纯前端免费练习工具，账号密码与学习记录仅保存在当前浏览器本地，不上传服务器；
        清理浏览器数据会同时清空本机记录。口语识别依赖浏览器内置 Web Speech API，不接入任何付费语音接口。
      </p>
    </div>`;

  $("logout-2").addEventListener("click", () => { elsAuth.logout(); showAuth(); });
  $("reset-data").addEventListener("click", () => {
    if (confirm("将清空经验值、星星、打卡和错题等全部练习记录，且无法恢复，确定继续吗？")) {
      elsAuth.resetProgress();
      renderProfile();
      refreshHeader();
    }
  });
}

/* ---------------- 启动 ---------------- */
boot();
function boot() {
  elsAuth.ensureAdmin();
  if (elsAuth.currentUsername() && elsAuth.getUser(elsAuth.currentUsername())) enterApp();
  else showAuth();
}
