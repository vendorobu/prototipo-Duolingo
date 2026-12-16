const safeStore = {
  mem: {},
  get(key) {
    try { return window.localStorage.getItem(key); }
    catch (e) { return this.mem[key] || null; }
  },
  set(key, val) {
    this.mem[key] = val;
    try { window.localStorage.setItem(key, val); } catch (e) {}
  },
  remove(key) {
    delete this.mem[key];
    try { window.localStorage.removeItem(key); } catch (e) {}
  }
};

const STORAGE_KEY = "yvg_duo_users_v2";
const CURRENT_USER_KEY = "yvg_duo_current_user_v2";
const CONTENT_KEY = "yvg_duo_content_v2";
const LAST_VARIATION_KEY = "yvg_duo_last_variation_v1";
const LAST_FIRST_Q_KEY = "yvg_last_first_q_v1";
const RECENT_QUESTIONS_KEY = "yvg_recent_questions_v1";

let cachedCloudBank = null;

const DEFAULT_BRAND_LOGOS = {
  isotipoAmarillo: "assets/logo-isotipo-amarillo.png",
  isotipoOscuro: "assets/logo-isotipo-oscuro.png",
  isotipoBlanco: "assets/logo-isotipo-blanco.png",
  completoOscuro: "assets/logo-completo-oscuro.png",
  completoBlanco: "assets/logo-completo-blanco.png"
};

function getConfiguredBrandLogos() {
  if (typeof APP_CONFIG !== "undefined" && APP_CONFIG && APP_CONFIG.logos) {
    return { ...DEFAULT_BRAND_LOGOS, ...APP_CONFIG.logos };
  }
  return { ...DEFAULT_BRAND_LOGOS };
}

function normalizeUser(u) {
  return {
    id: u.id || ("u_" + Date.now()),
    name: u.name || "Usuario",
    email: u.email || "",
    dailyGoal: u.dailyGoal || "5 min",
    points: Number(u.points || 0),
    streak: Number(u.streak || 0),
    activeDays: Array.isArray(u.activeDays) ? u.activeDays : [],
    completedMissions: Array.isArray(u.completedMissions) ? u.completedMissions : [],
    completedChallenges: Array.isArray(u.completedChallenges) ? u.completedChallenges : [],
    completedLessons: Array.isArray(u.completedLessons) ? u.completedLessons : [],
    openedChests: Array.isArray(u.openedChests) ? u.openedChests : [],
    journal: Array.isArray(u.journal) ? u.journal : [],
    favoriteQuotes: Array.isArray(u.favoriteQuotes) ? u.favoriteQuotes : [],
    oracleDraws: Number(u.oracleDraws || 0),
    unlockedBadges: Array.isArray(u.unlockedBadges) ? u.unlockedBadges : []
  };
}

function loadUsersDB() {
  try {
    const saved = JSON.parse(safeStore.get(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved) && saved.length > 0) {
      return saved.map(normalizeUser);
    }
  } catch (e) {}
  return PRESET_TEST_USERS.map(normalizeUser);
}

function saveUsersDB(usersDB) {
  safeStore.set(STORAGE_KEY, JSON.stringify(usersDB));
}

function loadDynamicContent() {
  const fallbackLogos = getConfiguredBrandLogos();
  try {
    const saved = JSON.parse(safeStore.get(CONTENT_KEY) || "null");
    if (saved && typeof saved === "object") {
      return {
        quote: saved.quote || APP_CONFIG.defaultQuote,
        missions: Array.isArray(saved.missions) ? saved.missions : JSON.parse(JSON.stringify(APP_CONFIG.defaultMissions)),
        resources: Array.isArray(saved.resources) ? saved.resources : JSON.parse(JSON.stringify(APP_CONFIG.defaultResources)),
        oracleCards: Array.isArray(saved.oracleCards) ? saved.oracleCards : JSON.parse(JSON.stringify(APP_CONFIG.defaultOracleCards)),
        logos: saved.logos && typeof saved.logos === "object" ? { ...fallbackLogos, ...saved.logos } : fallbackLogos
      };
    }
  } catch (e) {}
  return {
    quote: APP_CONFIG.defaultQuote,
    missions: JSON.parse(JSON.stringify(APP_CONFIG.defaultMissions)),
    resources: JSON.parse(JSON.stringify(APP_CONFIG.defaultResources)),
    oracleCards: JSON.parse(JSON.stringify(APP_CONFIG.defaultOracleCards)),
    logos: fallbackLogos
  };
}

function saveDynamicContent(content) {
  safeStore.set(CONTENT_KEY, JSON.stringify(content));
}

function pickNonRepeating(poolKey, list) {
  if (!Array.isArray(list) || list.length === 0) return null;
  if (list.length === 1) return list[0];

  let lastMap = {};
  try {
    lastMap = JSON.parse(safeStore.get(LAST_VARIATION_KEY) || "{}");
  } catch (e) {}

  const prevIdx = typeof lastMap[poolKey] === "number" ? lastMap[poolKey] : -1;
  let nextIdx = Math.floor(Math.random() * list.length);
  if (nextIdx === prevIdx) {
    nextIdx = (nextIdx + 1) % list.length;
  }

  lastMap[poolKey] = nextIdx;
  safeStore.set(LAST_VARIATION_KEY, JSON.stringify(lastMap));
  return list[nextIdx];
}

function getQuestionSignature(item) {
  if (!item || typeof item !== "object") return "";
  return String(item.id || item.question || item.prompt || item.title || "").trim();
}

function pickSessionQuestions(poolKey, list, count = 15, userId = "guest") {
  if (!Array.isArray(list) || list.length === 0) return [];
  if (list.length === 1) return [list[0]];

  const uidStr = String(userId || "guest");
  const scopedKey = `${uidStr}_${poolKey}`;

  let recentMap = {};
  try {
    recentMap = JSON.parse(safeStore.get(RECENT_QUESTIONS_KEY) || "{}");
  } catch (e) {}

  const recentKeys = Array.isArray(recentMap[scopedKey]) ? recentMap[scopedKey] : [];
  const recentSet = new Set(recentKeys);

  const freshPool = list.filter(item => {
    const sig = getQuestionSignature(item);
    return sig && !recentSet.has(sig);
  });

  const olderPool = list.filter(item => {
    const sig = getQuestionSignature(item);
    return sig && recentSet.has(sig);
  });

  function shuffleWithSeed(arr, extraSalt = 0) {
    const copy = [...arr];
    const uidHash = uidStr.split("").reduce((acc, ch) => ((acc << 5) - acc) + ch.charCodeAt(0), 0);
    let seed = (Date.now() + extraSalt * 7919) ^ uidHash;
    seed = seed >>> 0;

    function rand() {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const ordered = [
    ...shuffleWithSeed(freshPool, 1),
    ...shuffleWithSeed(olderPool, 2)
  ];

  // Evita preguntas iguales consecutivas y repetidas dentro de la misma sesión
  const deduped = [];
  const seenInSession = new Set();
  for (const item of ordered) {
    const sig = getQuestionSignature(item);
    if (!sig) continue;
    const prev = deduped[deduped.length - 1];
    const prevSig = prev ? getQuestionSignature(prev) : "";
    if (sig !== prevSig && !seenInSession.has(sig)) {
      deduped.push(item);
      seenInSession.add(sig);
    }
  }

  // Si hay menos preguntas únicas que `count`, completa sin repetir consecutivas
  if (deduped.length < count) {
    for (const item of ordered) {
      if (deduped.length >= count) break;
      const sig = getQuestionSignature(item);
      if (!sig) continue;
      const prev = deduped[deduped.length - 1];
      const prevSig = prev ? getQuestionSignature(prev) : "";
      if (sig !== prevSig) {
        deduped.push(item);
      }
    }
  }

  const selected = deduped.slice(0, Math.min(count, deduped.length));

  let lastFirstMap = {};
  try {
    lastFirstMap = JSON.parse(safeStore.get(LAST_FIRST_Q_KEY) || "{}");
  } catch (e) {}

  if (selected.length > 1 && selected[0] && selected[0].question === lastFirstMap[scopedKey]) {
    const swapIdx = 1 + Math.floor(Math.random() * (selected.length - 1));
    [selected[0], selected[swapIdx]] = [selected[swapIdx], selected[0]];
  }

  if (selected[0] && selected[0].question) {
    lastFirstMap[scopedKey] = selected[0].question;
    safeStore.set(LAST_FIRST_Q_KEY, JSON.stringify(lastFirstMap));
  }

  const keepWindow = Math.max(1, Math.min(list.length - 1, Math.floor(list.length / 2)));
  const newlyUsed = selected.map(getQuestionSignature).filter(Boolean);
  recentMap[scopedKey] = [...newlyUsed, ...recentKeys].slice(0, keepWindow);
  safeStore.set(RECENT_QUESTIONS_KEY, JSON.stringify(recentMap));

  return selected;
}

function mergeUniverseBuckets(baseObj = {}, remoteObj = {}) {
  const out = JSON.parse(JSON.stringify(baseObj || {}));
  if (!remoteObj || typeof remoteObj !== "object") return out;

  Object.keys(remoteObj).forEach(uId => {
    const rVal = remoteObj[uId];
    if (Array.isArray(rVal) && rVal.length > 0) {
      out[uId] = rVal;
    } else if (rVal && typeof rVal === "object") {
      out[uId] = { ...(out[uId] || {}) };
      Object.keys(rVal).forEach(subKey => {
        if (Array.isArray(rVal[subKey]) && rVal[subKey].length > 0) {
          out[uId][subKey] = rVal[subKey];
        }
      });
    }
  });
  return out;
}

function resolveLessonQuestionPool(bank, universeId, lessonId) {
  if (!bank || typeof bank !== "object") return null;

  if (bank.lessonBanks && typeof bank.lessonBanks === "object") {
    const lPool = bank.lessonBanks[universeId];
    if (Array.isArray(lPool) && lPool.length > 0) return lPool;
    if (lPool && typeof lPool === "object" && Array.isArray(lPool[lessonId]) && lPool[lessonId].length > 0) {
      return lPool[lessonId];
    }
  }

  if (bank.lessonsBank && typeof bank.lessonsBank === "object") {
    if (Array.isArray(bank.lessonsBank[lessonId]) && bank.lessonsBank[lessonId].length > 0) {
      return bank.lessonsBank[lessonId];
    }
  }

  const uBanks = bank.universesBank || bank.universeBanks;
  if (uBanks && typeof uBanks === "object") {
    const uPool = uBanks[universeId];
    if (Array.isArray(uPool) && uPool.length > 0) {
      return uPool;
    }
    if (uPool && typeof uPool === "object" && Array.isArray(uPool[lessonId]) && uPool[lessonId].length > 0) {
      return uPool[lessonId];
    }
  }

  if (bank.lesson1Bank && typeof bank.lesson1Bank === "object") {
    if (Array.isArray(bank.lesson1Bank[lessonId]) && bank.lesson1Bank[lessonId].length > 0) {
      return bank.lesson1Bank[lessonId];
    }
  }

  return null;
}

async function fetchCloudBank() {
  if (cachedCloudBank) return cachedCloudBank;

  const currentDynamic = typeof dynamicContent !== "undefined" && dynamicContent
    ? dynamicContent
    : loadDynamicContent();

  const fallbackBank = {
    reflectionQuotes: [
      currentDynamic.quote,
      ...(Array.isArray(currentDynamic.oracleCards) ? currentDynamic.oracleCards : []),
      ...(Array.isArray(APP_CONFIG.soliTips) ? APP_CONFIG.soliTips : [])
    ].filter(Boolean),
    lessonBanks: mergeUniverseBuckets(APP_CONFIG.lessonBanks || APP_CONFIG.quizBanks || {}, {}),
    personalBanks: mergeUniverseBuckets(APP_CONFIG.personalBanks || APP_CONFIG.reflectionBanks || APP_CONFIG.defaultLesson1Bank || {}, {}),
    universesBank: JSON.parse(JSON.stringify(APP_CONFIG.universesBank || APP_CONFIG.universeBanks || {})),
    bubblesBank: JSON.parse(JSON.stringify(APP_CONFIG.bubblesBank || {})),
    lessonsBank: JSON.parse(JSON.stringify(APP_CONFIG.lessonsBank || {})),
    lesson1Bank: JSON.parse(JSON.stringify(APP_CONFIG.defaultLesson1Bank || {})),
    quizBanks: JSON.parse(JSON.stringify(APP_CONFIG.quizBanks || {}))
  };

  const url = (APP_CONFIG.cloudBankUrl || "").trim();
  if (!url) {
    cachedCloudBank = fallbackBank;
    return cachedCloudBank;
  }

  try {
    const resp = await fetch(url, { cache: "no-store" });
    if (!resp.ok) throw new Error("No se pudo cargar el banco en la nube");
    const remote = await resp.json();

    const mergedQuotes = Array.isArray(remote.reflectionQuotes) && remote.reflectionQuotes.length > 0
      ? remote.reflectionQuotes
      : fallbackBank.reflectionQuotes;

    const mergedLessonBanks = mergeUniverseBuckets(
      fallbackBank.lessonBanks,
      remote.lessonBanks || remote.quizBanks
    );

    const mergedPersonalBanks = mergeUniverseBuckets(
      fallbackBank.personalBanks,
      remote.personalBanks || remote.reflectionBanks || remote.lesson1Bank
    );

    const mergedUniversesBank = mergeUniverseBuckets(
      fallbackBank.universesBank,
      remote.universesBank || remote.universeBanks
    );

    const mergedBubblesBank = { ...fallbackBank.bubblesBank };
    if (remote.bubblesBank && typeof remote.bubblesBank === "object") {
      Object.keys(remote.bubblesBank).forEach(bId => {
        if (Array.isArray(remote.bubblesBank[bId]) && remote.bubblesBank[bId].length > 0) {
          mergedBubblesBank[bId] = remote.bubblesBank[bId];
        }
      });
    }

    const mergedLessonsBank = { ...fallbackBank.lessonsBank };
    if (remote.lessonsBank && typeof remote.lessonsBank === "object") {
      Object.keys(remote.lessonsBank).forEach(lessonId => {
        if (Array.isArray(remote.lessonsBank[lessonId]) && remote.lessonsBank[lessonId].length > 0) {
          mergedLessonsBank[lessonId] = remote.lessonsBank[lessonId];
        }
      });
    }

    const mergedLesson1 = { ...fallbackBank.lesson1Bank };
    if (remote.lesson1Bank && typeof remote.lesson1Bank === "object") {
      Object.keys(remote.lesson1Bank).forEach(lessonId => {
        if (Array.isArray(remote.lesson1Bank[lessonId]) && remote.lesson1Bank[lessonId].length > 0) {
          mergedLesson1[lessonId] = remote.lesson1Bank[lessonId];
        }
      });
    }

    const mergedQuizBanks = mergeUniverseBuckets(
      fallbackBank.quizBanks,
      remote.quizBanks || remote.lessonBanks
    );

    cachedCloudBank = {
      reflectionQuotes: mergedQuotes,
      lessonBanks: mergedLessonBanks,
      personalBanks: mergedPersonalBanks,
      universesBank: mergedUniversesBank,
      universeBanks: mergedUniversesBank,
      bubblesBank: mergedBubblesBank,
      lessonsBank: mergedLessonsBank,
      lesson1Bank: mergedLesson1,
      quizBanks: mergedQuizBanks
    };
  } catch (err) {
    cachedCloudBank = fallbackBank;
  }

  return cachedCloudBank;
}

function getLevelInfo(pts) {
  let current = APP_CONFIG.levels[0];
  for (const lvl of APP_CONFIG.levels) {
    if (pts >= lvl.min) current = lvl;
  }
  const isMax = current.min === current.next;
  const pct = isMax ? 100 : Math.min(100, Math.round(((pts - current.min) / (current.next - current.min)) * 100));
  const nextObj = APP_CONFIG.levels.find(l => l.min === current.next);
  return {
    name: current.name,
    pct,
    isMax,
    remaining: isMax ? 0 : Math.max(0, current.next - pts),
    nextName: nextObj ? nextObj.name : current.name,
    nextPoints: current.next
  };
}

function getTodayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function registerActivityStreak(user) {
  const today = getTodayIso();
  if (!user.activeDays.includes(today)) {
    user.activeDays.push(today);
    user.streak = Math.max(user.streak + 1, user.activeDays.length);
  }
  if (user.streak === 0) user.streak = 1;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
