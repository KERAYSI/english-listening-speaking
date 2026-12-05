/* ============================================================
 * auth.js — 本地登录 / 注册 / 管理员系统（纯前端，无后端）
 *
 * 重要安全说明：
 * 本站为静态演示站点，账号、密码与练习记录只保存在当前浏览器
 * localStorage 中；密码仅做 Base64 简单编码，不是加密哈希。
 * 管理员账号同样保存在本机，前端代码对所有访问者可见，因此
 * 本“管理后台”只能管理本机已注册的演示用户，不能作为生产环境
 * 的安全权限系统使用。
 * ============================================================ */

const ELS_USERS_KEY = "els_users_v2";
const ELS_SESSION_KEY = "els_session_v2";
const ELS_ADMIN_USER = "admin";
const ELS_ADMIN_DEFAULT_PWD = "admin123";

function elsToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function elsReadUsers() {
  try {
    return JSON.parse(localStorage.getItem(ELS_USERS_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function elsWriteUsers(users) {
  localStorage.setItem(ELS_USERS_KEY, JSON.stringify(users));
}

function elsEncodePwd(pwd) {
  return btoa(unescape(encodeURIComponent(pwd)));
}

function elsDefaultProgress() {
  return {
    xp: 0,
    stars: 0,
    streak: 0,
    lastDate: "",
    answered: 0,      // 听力作答总数
    correct: 0,      // 听力答对数
    speakRounds: 0,  // 口语练习轮数
    speakBest: 0,    // 口语最高分
    errors: [],      // 错题本 { type, en, zh, reason, time }
    doneThemes: []   // 已完成的话题
  };
}

const elsAuth = {
  ELS_ADMIN_USER,

  /* 首次启动时确保内置管理员账号存在（仅本机） */
  ensureAdmin() {
    const users = elsReadUsers();
    if (!users[ELS_ADMIN_USER]) {
      users[ELS_ADMIN_USER] = {
        username: ELS_ADMIN_USER,
        pwd: elsEncodePwd(ELS_ADMIN_DEFAULT_PWD),
        role: "admin",
        createdAt: new Date().toISOString(),
        progress: elsDefaultProgress()
      };
      elsWriteUsers(users);
    }
  },

  currentUsername() {
    return localStorage.getItem(ELS_SESSION_KEY) || null;
  },

  getUser(username) {
    return elsReadUsers()[username] || null;
  },

  currentRole() {
    const u = this.getUser(this.currentUsername());
    return u ? u.role : null;
  },

  isAdmin() {
    return this.currentRole() === "admin";
  },

  register(username, password) {
    username = (username || "").trim();
    if (username.length < 3) return { ok: false, msg: "用户名至少 3 个字符" };
    if (username.length > 20) return { ok: false, msg: "用户名最多 20 个字符" };
    if (password.length < 4) return { ok: false, msg: "密码至少 4 个字符" };
    if (password.length > 32) return { ok: false, msg: "密码最多 32 个字符" };
    const users = elsReadUsers();
    if (users[username]) return { ok: false, msg: "这个用户名已经被注册啦" };
    if (username === ELS_ADMIN_USER) return { ok: false, msg: "该用户名已被系统占用" };
    users[username] = {
      username,
      pwd: elsEncodePwd(password),
      role: "student",
      createdAt: new Date().toISOString(),
      progress: elsDefaultProgress()
    };
    elsWriteUsers(users);
    localStorage.setItem(ELS_SESSION_KEY, username);
    return { ok: true, msg: "注册成功，欢迎加入！" };
  },

  login(username, password) {
    username = (username || "").trim();
    const users = elsReadUsers();
    const user = users[username];
    if (!user) return { ok: false, msg: "用户名不存在，请先注册" };
    if (user.pwd !== elsEncodePwd(password)) return { ok: false, msg: "密码不正确，再试一次" };
    localStorage.setItem(ELS_SESSION_KEY, username);
    this.touchStreak(user);
    users[username] = user;
    elsWriteUsers(users);
    return { ok: true, msg: "登录成功！", role: user.role };
  },

  logout() {
    localStorage.removeItem(ELS_SESSION_KEY);
  },

  touchStreak(user) {
    const today = elsToday();
    if (user.progress.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86400000);
    const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
    user.progress.streak = user.progress.lastDate === yStr ? user.progress.streak + 1 : 1;
    user.progress.lastDate = today;
  },

  /* 修改进度并落盘；patch 为要合并的字段；addError 追加错题 */
  updateProgress(patch, addError) {
    const username = this.currentUsername();
    if (!username) return null;
    const users = elsReadUsers();
    const user = users[username];
    if (!user) return null;
    this.touchStreak(user);
    const p = user.progress;
    Object.keys(patch || {}).forEach(k => {
      p[k] = patch[k];
    });
    if (addError) {
      const exists = p.errors.some(e => e.en === addError.en);
      if (!exists) p.errors.unshift(addError);
      if (p.errors.length > 100) p.errors.pop();
    }
    users[username] = user;
    elsWriteUsers(users);
    return p;
  },

  getProgress() {
    const username = this.currentUsername();
    const user = username ? elsReadUsers()[username] : null;
    return user ? user.progress : null;
  },

  removeError(index) {
    const p = this.getProgress();
    if (!p) return;
    p.errors.splice(index, 1);
    this.updateProgress({ errors: p.errors });
  },

  resetProgress() {
    const username = this.currentUsername();
    if (!username) return;
    const users = elsReadUsers();
    users[username].progress = elsDefaultProgress();
    users[username].progress.lastDate = elsToday();
    users[username].progress.streak = 1;
    elsWriteUsers(users);
  },

  /* ---------- 管理员功能（本机演示级） ---------- */

  /* 返回所有本机用户（不含密码字段），供管理面板展示 */
  listUsers() {
    const users = elsReadUsers();
    return Object.values(users)
      .map(u => ({
        username: u.username,
        role: u.role,
        createdAt: u.createdAt,
        progress: u.progress
      }))
      .sort((a, b) => a.username.localeCompare(b.username, "zh-CN"));
  },

  adminDeleteUser(name) {
    if (!this.isAdmin()) return { ok: false, msg: "无管理员权限" };
    if (name === this.currentUsername()) return { ok: false, msg: "不能删除当前正在登录的管理员账号" };
    const users = elsReadUsers();
    const target = users[name];
    if (!target) return { ok: false, msg: "用户不存在" };
    if (target.role === "admin") return { ok: false, msg: "不允许删除其他管理员账号" };
    delete users[name];
    elsWriteUsers(users);
    return { ok: true, msg: `已删除本机用户 ${name}` };
  },

  adminResetUser(name) {
    if (!this.isAdmin()) return { ok: false, msg: "无管理员权限" };
    const users = elsReadUsers();
    const target = users[name];
    if (!target) return { ok: false, msg: "用户不存在" };
    target.progress = elsDefaultProgress();
    target.progress.lastDate = elsToday();
    target.progress.streak = 1;
    users[name] = target;
    elsWriteUsers(users);
    return { ok: true, msg: `已重置 ${name} 的练习记录` };
  },

  changePassword(oldPwd, newPwd) {
    const uname = this.currentUsername();
    if (!uname) return { ok: false, msg: "当前未登录" };
    const users = elsReadUsers();
    const u = users[uname];
    if (!u) return { ok: false, msg: "账号状态异常，请重新登录" };
    if (u.pwd !== elsEncodePwd(oldPwd)) return { ok: false, msg: "原密码不正确" };
    if (!newPwd || newPwd.length < 4) return { ok: false, msg: "新密码至少 4 个字符" };
    if (newPwd.length > 32) return { ok: false, msg: "新密码最多 32 个字符" };
    u.pwd = elsEncodePwd(newPwd);
    users[uname] = u;
    elsWriteUsers(users);
    return { ok: true, msg: "密码已更新，下次登录请使用新密码" };
  }
};

/* 等级与称号：按 XP 划分 */
const ELS_LEVELS = [
  { min: 0, name: "见习听众", icon: "🌱" },
  { min: 100, name: "听音能手", icon: "🔊" },
  { min: 250, name: "口语新星", icon: "🎤" },
  { min: 450, name: "对话达人", icon: "💬" },
  { min: 700, name: "听说学霸", icon: "🏆" },
  { min: 1000, name: "英语之星", icon: "🌟" }
];

function elsLevelOf(xp) {
  let lv = ELS_LEVELS[0];
  let next = null;
  ELS_LEVELS.forEach((l, i) => {
    if (xp >= l.min) {
      lv = l;
      next = ELS_LEVELS[i + 1] || null;
    }
  });
  return { level: lv, next };
}
