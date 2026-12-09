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