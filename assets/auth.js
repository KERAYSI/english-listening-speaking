/* ============================================================
 * auth.js — 本地登录 / 注册系统（纯前端，无后端、无付费接口）
 * 注意：账号与练习记录仅保存在当前浏览器 localStorage 中，
 * 密码仅做简单编码，属于演示级登录，不能用于生产环境安全认证。
 * ============================================================ */

const ELS_USERS_KEY = "els_users_v1";
const ELS_SESSION_KEY = "els_session_v1";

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
  currentUsername() {
    return localStorage.getItem(ELS_SESSION_KEY) || null;
  },

  getUser(username) {
    return elsReadUsers()[username] || null;
  },

  register(username, password) {
    username = (username || "").trim();
    if (username.length < 3) return { ok: false, msg: "用户名至少 3 个字符" };
    if (password.length < 4) return { ok: false, msg: "密码至少 4 个字符" };
    const users = elsReadUsers();
    if (users[username]) return { ok: false, msg: "这个用户名已经被注册啦" };
    users[username] = {
      username,
      pwd: elsEncodePwd(password),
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
    return { ok: true, msg: "登录成功！" };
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
