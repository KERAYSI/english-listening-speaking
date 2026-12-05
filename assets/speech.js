/* ============================================================
 * speech.js — 浏览器内置语音能力封装
 * 听力播放：优先播放条目自带的本地录音（item.audio，相对路径）；
 *           本地音频缺失 / 加载失败时回退到浏览器 SpeechSynthesis。
 * 口语识别：Web Speech API SpeechRecognition（Chrome / Edge 支持较好；
 *           不支持的浏览器会自动降级为手动自评模式）
 * 本站不调用任何付费 TTS / ASR 接口。
 * ============================================================ */

const elsSpeech = {
  ttsSupported: typeof window.speechSynthesis !== "undefined",
  _audio: null,

  _pickVoice() {
    if (!this.ttsSupported) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /en[-_]US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  },

  /* 播放一段英文文本；rate: 0.75 / 1 / 1.25 */
  speak(text, rate = 1, onend) {
    if (!this.ttsSupported) {
      if (typeof onend === "function") onend();
      return false;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voice = this._pickVoice();
    if (voice) u.voice = voice;
    u.lang = "en-US";
    u.rate = rate;
    u.pitch = 1;
    u.volume = 1;
    if (typeof onend === "function") {
      u.onend = onend;
      u.onerror = onend;
    }
    window.speechSynthesis.speak(u);
    return true;
  },

  /* 条目级播放：有本地录音先放录音，否则 TTS 朗读英文文本 */
  playItem(item, rate = 1, onend) {
    if (item && item.audio) {
      this._playLocal(item.audio, item.en || "", rate, onend);
      return true;
    }
    return this.speak(item ? item.en : "", rate, onend);
  },

  _playLocal(src, fallbackText, rate, onend) {
    this.stop();
    const a = new Audio(src);
    this._audio = a;
    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        if (typeof onend === "function") onend();
      }
    };
    a.onended = finish;
    a.onerror = () => { this.speak(fallbackText, rate, finish); };
    a.play().catch(() => { this.speak(fallbackText, rate, finish); });
  },

  stop() {
    if (this.ttsSupported) window.speechSynthesis.cancel();
    if (this._audio) {
      try { this._audio.pause(); } catch (e) { /* ignore */ }
      this._audio = null;
    }
  },

  /* 依次播放对话多行 */
  speakSequence(lines, rate = 1, done) {
    if (!lines || !lines.length) {
      if (done) done();
      return;
    }
    let i = 0;
    const next = () => {
      if (i >= lines.length) {
        if (done) done();
        return;
      }
      this.speak(lines[i].en, rate, () => {
        i += 1;
        setTimeout(next, 350);
      });
    };
    next();
  },

  asrSupported: typeof window.SpeechRecognition !== "undefined" ||
                typeof window.webkitSpeechRecognition !== "undefined",

  /* 识别一次语音，Promise: { ok, text, error } */
  recognizeOnce() {
    return new Promise(resolve => {
      if (!this.asrSupported) {
        resolve({ ok: false, text: "", error: "unsupported" });
        return;
      }
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      let rec;
      try {
        rec = new Rec();
      } catch (e) {
        resolve({ ok: false, text: "", error: "init-failed" });
        return;
      }
      rec.lang = "en-US";
      rec.continuous = false;
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      let settled = false;
      const finish = (payload) => {
        if (settled) return;
        settled = true;
        resolve(payload);
      };

      rec.onresult = (event) => {
        const text = (event.results[0][0] || {}).transcript || "";
        finish({ ok: true, text: text.trim(), error: null });
      };
      rec.onerror = (event) => {
        finish({ ok: false, text: "", error: event.error || "unknown" });
      };
      rec.onend = () => {
        /* 若有结果已由 onresult 返回，这里不再覆盖 */
        finish({ ok: false, text: "", error: "no-speech" });
      };

      try {
        rec.start();
      } catch (e) {
        finish({ ok: false, text: "", error: "start-failed" });
      }
    });
  }
};

/* 文本归一化：小写、去标点、压缩空格，用于跟读打分 */
function elsNormalize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* 词级匹配：targetTokens, saidTokens；返回 { score, matched, missing, said } */
function elsScoreSpeaking(targetEn, saidEn) {
  const targetTokens = elsNormalize(targetEn).split(" ").filter(Boolean);
  const saidTokens = elsNormalize(saidEn).split(" ").filter(Boolean);
  const saidBag = {};
  saidTokens.forEach(t => { saidBag[t] = (saidBag[t] || 0) + 1; });
  const matched = [];
  const missing = [];
  targetTokens.forEach(t => {
    if ((saidBag[t] || 0) > 0) {
      saidBag[t] -= 1;
      matched.push(t);
    } else {
      missing.push(t);
    }
  });
  const score = targetTokens.length ? Math.round((matched.length / targetTokens.length) * 100) : 0;
  return { score, matched, missing, said: saidTokens };
}
