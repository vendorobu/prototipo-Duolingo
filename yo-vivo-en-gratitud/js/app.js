let usersDB = loadUsersDB();
let dynamicContent = loadDynamicContent();
let currentUserId = safeStore.get(CURRENT_USER_KEY) || null;
let selectedDailyGoal = "5 min";
let selectedMood = "😊 Radiante";
let activeUniverseId = "gratitud";
let activeLibraryCat = "Todos";
let soundEnabled = true;

const SESSION_QUESTIONS_COUNT = 15;
const APP_RECENT_QUESTIONS_KEY = "yvg_recent_questions_v1";

/* ESTADO DEL REPRODUCTOR DE LECCIÓN ESTILO DUOLINGO */
let lessonState = null;

/* LOGOS DE MARCA — YO VIVO EN GRATITUD */
const BRAND_LOGOS = {
  isotipoAmarillo: "assets/logo-isotipo-amarillo.png",
  isotipoOscuro: "assets/logo-isotipo-oscuro.png",
  isotipoBlanco: "assets/logo-isotipo-blanco.png",
  completoOscuro: "assets/logo-completo-oscuro.png",
  completoBlanco: "assets/logo-completo-blanco.png"
};

function getBrandLogos() {
  if (dynamicContent && dynamicContent.logos) {
    return { ...BRAND_LOGOS, ...dynamicContent.logos };
  }
  if (typeof APP_CONFIG !== "undefined" && APP_CONFIG && APP_CONFIG.logos) {
    return { ...BRAND_LOGOS, ...APP_CONFIG.logos };
  }
  return BRAND_LOGOS;
}

function applyBrandLogos() {
  const logos = getBrandLogos();

  document.querySelectorAll("[data-logo]").forEach(img => {
    const key = img.getAttribute("data-logo");
    if (logos[key]) {
      img.src = logos[key];
    }

    img.onerror = function () {
      this.style.display = "none";
      const fallback = this.nextElementSibling;
      if (fallback && fallback.classList.contains("logo-fallback")) {
        fallback.style.display = "inline-flex";
      }
    };
  });
}

/* MASCOTA SOLI EN SVG */
function getSoliSVG(mood = "happy") {
  const mouth = mood === "wow"
    ? `<ellipse cx="60" cy="70" rx="7" ry="9" fill="#2B2100"/>`
    : `<path d="M46 66 Q60 79 74 66" stroke="#2B2100" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
  return `
    <svg class="soli-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Soli">
      <g stroke="#F5B800" stroke-width="7" stroke-linecap="round">
        <line x1="60" y1="6" x2="60" y2="18"/>
        <line x1="60" y1="102" x2="60" y2="114"/>
        <line x1="6" y1="60" x2="18" y2="60"/>
        <line x1="102" y1="60" x2="114" y2="60"/>
        <line x1="22" y1="22" x2="31" y2="31"/>
        <line x1="89" y1="89" x2="98" y2="98"/>
        <line x1="98" y1="22" x2="89" y2="31"/>
        <line x1="31" y1="89" x2="22" y2="98"/>
      </g>
      <circle cx="60" cy="60" r="37" fill="#FFD200" stroke="#D9A900" stroke-width="4"/>
      <circle cx="47" cy="54" r="5" fill="#2B2100"/>
      <circle cx="73" cy="54" r="5" fill="#2B2100"/>
      <circle cx="48.5" cy="52" r="1.8" fill="#FFFFFF"/>
      <circle cx="74.5" cy="52" r="1.8" fill="#FFFFFF"/>
      <circle cx="38" cy="64" r="5" fill="#FF9600" opacity="0.45"/>
      <circle cx="82" cy="64" r="5" fill="#FF9600" opacity="0.45"/>
      ${mouth}
    </svg>
  `;
}

/* SONIDOS TIPO DUOLINGO GENERADOS EN VIVO (SIN ARCHIVOS EXTERNOS) */
let fxCtx = null;
function playSound(type) {
  if (!soundEnabled) return;
  try {
    if (!fxCtx) fxCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (fxCtx.state === "suspended") fxCtx.resume();
    const now = fxCtx.currentTime;

    const tone = (freq, start, dur, vol = 0.09, wave = "triangle") => {
      const o = fxCtx.createOscillator();
      const g = fxCtx.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(vol, now + start);
      g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      o.connect(g);
      g.connect(fxCtx.destination);
      o.start(now + start);
      o.stop(now + start + dur);
    };

    if (type === "correct") {
      tone(523.25, 0, 0.14);
      tone(659.25, 0.1, 0.24);
    } else if (type === "wrong") {
      tone(290, 0, 0.18, 0.07, "sine");
      tone(240, 0.12, 0.22, 0.06, "sine");
    } else if (type === "complete") {
      tone(523.25, 0, 0.13);
      tone(659.25, 0.11, 0.13);
      tone(783.99, 0.22, 0.15);
      tone(1046.5, 0.34, 0.35);
    } else if (type === "click") {
      tone(440, 0, 0.05, 0.04, "sine");
    }
  } catch (e) {}
}

function toggleSoundEffects() {
  soundEnabled = !soundEnabled;
  document.querySelectorAll(".sound-toggle-btn").forEach(btn => {
    btn.textContent = btn.classList.contains("icon-pill")
      ? (soundEnabled ? "🔊" : "🔇")
      : (soundEnabled ? "🔊 Sonidos: ON" : "🔇 Sonidos: OFF");
  });
  if (soundEnabled) playSound("click");
}

/* TOAST Y CONFETI */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast-banner");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

function launchConfetti() {
  const layer = document.getElementById("confetti-layer");
  const colors = ["#FFD200", "#58CC02", "#FF9600", "#1CB0F6", "#FF4B4B"];
  for (let i = 0; i < 38; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 0.45) + "s";
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 2300);
  }
}

/* LIMPIEZA DE TÍTULOS Y NORMALIZACIÓN DE PREGUNTAS DEL BANCO */
function cleanQuestionTitle(rawQuestion) {
  let txt = String(rawQuestion || "").trim();
  if (!txt) return "";

  txt = txt.replace(/^\(\d+\/\d+\)\s*/g, "");
  txt = txt.replace(/^\[[^\]]+\]\s*/g, "");
  txt = txt.replace(/^[A-Z]{1,4}\d+-P\d+\s*:\s*/i, "");
  txt = txt.replace(/\s*\((?:en lo cotidiano[^)]*|variante\s*\d+[^)]*)\)/gi, "");
  txt = txt.replace(/\s*[—–-]\s*Lecci[oó]n\s*\d+.*$/i, "");

  return txt.replace(/\s{2,}/g, " ").trim();
}

function isReflectivePrompt(cleanQ, item) {
  if (typeof item.correctIndex === "number") return false;
  if (item.type === "reflection") return true;
  const qLower = cleanQ.toLowerCase();
  return (
    qLower.includes("emoción de hoy") ||
    qLower.includes("qué sientes") ||
    qLower.includes("qué emoción") ||
    qLower.includes("qué agradeces") ||
    qLower.includes("qué necesitas hoy") ||
    qLower.includes("qué te gustaría")
  );
}

function normalizeBankQuestion(item, idx = 0, lessonTitle = "esta práctica", universeName = "Bienestar") {
  if (!item || typeof item !== "object") return null;

  const cleanQ = cleanQuestionTitle(item.question || item.prompt || "");
  if (!cleanQ) return null;

  const chips = Array.isArray(item.chips) ? item.chips.filter(Boolean) : [];
  const rawOptions = Array.isArray(item.options) && item.options.length >= 2
    ? item.options.slice(0, 4)
    : [];

  if ((item.type === "quiz" || rawOptions.length >= 2) && !isReflectivePrompt(cleanQ, item)) {
    const options = rawOptions.length >= 2 ? rawOptions : chips.slice(0, 4);
    const correctIndex = typeof item.correctIndex === "number"
      ? Math.max(0, Math.min(options.length - 1, item.correctIndex))
      : 0;

    return {
      type: "quiz",
      question: cleanQ,
      options,
      correctIndex,
      feedbackOk: item.feedbackOk || item.explanation || `¡Muy bien! Eso fortalece tu ${universeName.toLowerCase()}.`,
      feedbackAlt: item.feedbackAlt || `Buen intento: observar ${lessonTitle.toLowerCase()} con calma siempre suma.`
    };
  }

  return {
    type: "reflection",
    question: cleanQ,
    chips: chips.length > 0 ? chips : rawOptions
  };
}

function inferBubbleIdForLesson(universe, lessonId) {
  if (!universe || !Array.isArray(universe.lessons)) return null;
  const idx = universe.lessons.findIndex(l => l.id === lessonId);
  if (idx < 0) return null;
  const bubbleNum = Math.floor(idx / 5) + 1;
  return `${universe.id}_b${bubbleNum}`;
}

function collectAllBankItems(bank) {
  const all = [];
  if (!bank || typeof bank !== "object") return all;

  if (bank.quizBanks && typeof bank.quizBanks === "object") {
    Object.values(bank.quizBanks).forEach(arr => {
      if (Array.isArray(arr)) all.push(...arr);
    });
  }

  const uBanks = bank.universesBank || bank.universeBanks;
  if (uBanks && typeof uBanks === "object") {
    Object.values(uBanks).forEach(uVal => {
      if (Array.isArray(uVal)) {
        all.push(...uVal);
      } else if (uVal && typeof uVal === "object") {
        Object.values(uVal).forEach(arr => {
          if (Array.isArray(arr)) all.push(...arr);
        });
      }
    });
  }

  if (bank.bubblesBank && typeof bank.bubblesBank === "object") {
    Object.values(bank.bubblesBank).forEach(arr => {
      if (Array.isArray(arr)) all.push(...arr);
    });
  }

  if (bank.lessonsBank && typeof bank.lessonsBank === "object") {
    Object.values(bank.lessonsBank).forEach(arr => {
      if (Array.isArray(arr)) all.push(...arr);
    });
  }

  if (bank.lesson1Bank && typeof bank.lesson1Bank === "object") {
    Object.values(bank.lesson1Bank).forEach(arr => {
      if (Array.isArray(arr)) all.push(...arr);
    });
  }
  return all;
}

function buildPersonalFallbackPool(universeObj, rawLesson) {
  const uName = (universeObj && universeObj.name) || "Bienestar";
  const lTitle = (rawLesson && rawLesson.title) || "esta lección";

  return [
    {
      type: "reflection",
      question: `¿Qué momento de "${lTitle}" puedes aplicar hoy en tu rutina?`,
      chips: ["Un respiro consciente", "Agradecer en voz alta", "Escribir una nota breve", "Compartir calma"]
    },
    {
      type: "reflection",
      question: `En ${uName}, ¿qué aprendizaje te deja hoy "${lTitle}"?`,
      chips: ["Valorar lo sencillo", "Soltar la prisa", "Reconocer mi avance", "Estar presente"]
    },
    {
      type: "reflection",
      question: `¿A quién o a qué le das las gracias al practicar "${lTitle}"?`,
      chips: ["A mi propio esfuerzo", "A mi familia o amigos", "A este instante presente", "A lo aprendido hoy"]
    },
    {
      type: "reflection",
      question: `¿Cómo te sientes por dentro al conectar con "${lTitle}" hoy?`,
      chips: ["Más tranquilo/a", "Agradecido/a", "Con ganas de mejorar", "En calma"]
    }
  ];
}

function splitLessonAndPersonalPools(bank, universeId, lessonId, universeObj = null, rawLesson = null) {
  const lessonItems = [];
  const personalItems = [];
  const seen = new Set();

  const pushUnique = (item, forceType = null) => {
    if (!item || typeof item !== "object") return;
    const cleanQ = cleanQuestionTitle(item.question || item.prompt || "");
    if (!cleanQ) return;

    const key = `${cleanQ}::${JSON.stringify(item.options || item.chips || [])}`;
    if (seen.has(key)) return;
    seen.add(key);

    const candidate = { ...item, question: cleanQ };
    if (forceType) candidate.type = forceType;

    if (isReflectivePrompt(cleanQ, candidate)) {
      personalItems.push(candidate);
    } else {
      lessonItems.push(candidate);
    }
  };

  if (rawLesson && Array.isArray(rawLesson.steps)) {
    rawLesson.steps.forEach(step => {
      if (!step) return;
      if (step.type === "reflection") pushUnique(step, "reflection");
      else if (step.type === "quiz") pushUnique(step, "quiz");
    });
  }

  if (bank && typeof bank === "object") {
    const bubbleId = inferBubbleIdForLesson(universeObj, lessonId);

    // 1. Banco específico por lección (lessonsBank)
    if (bank.lessonsBank && Array.isArray(bank.lessonsBank[lessonId])) {
      bank.lessonsBank[lessonId].forEach(it => pushUnique(it));
    }

    // 2. Banco específico por burbuja (bubblesBank)
    if (bubbleId && bank.bubblesBank && Array.isArray(bank.bubblesBank[bubbleId])) {
      bank.bubblesBank[bubbleId].forEach(it => pushUnique(it));
    }

    // 3. Banco por universo (universesBank o universeBanks)
    const uBanks = bank.universesBank || bank.universeBanks;
    if (uBanks && uBanks[universeId]) {
      const uVal = uBanks[universeId];
      if (Array.isArray(uVal)) {
        if (bubbleId) {
          uVal
            .filter(q => q && q.bubbleId === bubbleId)
            .forEach(it => pushUnique(it));
        }
        uVal.forEach(it => pushUnique(it));
      } else if (typeof uVal === "object") {
        if (Array.isArray(uVal[lessonId])) {
          uVal[lessonId].forEach(it => pushUnique(it));
        }
        if (bubbleId && Array.isArray(uVal[bubbleId])) {
          uVal[bubbleId].forEach(it => pushUnique(it));
        }
        Object.values(uVal).forEach(arr => {
          if (Array.isArray(arr)) arr.forEach(it => pushUnique(it));
        });
      }
    }

    // 4. Banco legado lesson1Bank
    if (bank.lesson1Bank && Array.isArray(bank.lesson1Bank[lessonId])) {
      bank.lesson1Bank[lessonId].forEach(it => pushUnique(it, "reflection"));
    }

    // 5. Banco quizBanks por universo/burbuja
    if (bank.quizBanks && Array.isArray(bank.quizBanks[universeId])) {
      if (bubbleId) {
        bank.quizBanks[universeId]
          .filter(q => q && q.bubbleId === bubbleId)
          .forEach(q => pushUnique(q, "quiz"));
      }
      bank.quizBanks[universeId].forEach(q => pushUnique(q, "quiz"));
    }
  }

  if (lessonItems.length === 0 && bank && typeof bank === "object") {
    collectAllBankItems(bank).forEach(q => {
      if (!isReflectivePrompt(cleanQuestionTitle(q.question || q.prompt || ""), q)) {
        pushUnique(q, "quiz");
      }
    });
  }

  buildPersonalFallbackPool(universeObj, rawLesson).forEach(p => pushUnique(p, "reflection"));

  return { lessonItems, personalItems };
}

function selectUniqueSessionItems(poolKey, list, count, userId = "guest") {
  if (typeof pickSessionQuestions === "function") {
    return pickSessionQuestions(poolKey, list, count, userId);
  }
  if (!Array.isArray(list) || list.length === 0) return [];
  if (list.length === 1) return [list[0]];

  const uidStr = String(userId || "guest");
  const scopedKey = `${uidStr}_${poolKey}`;

  let recentMap = {};
  try {
    recentMap = JSON.parse(safeStore.get(APP_RECENT_QUESTIONS_KEY) || "{}");
  } catch (e) {}

  const recentTexts = Array.isArray(recentMap[scopedKey]) ? recentMap[scopedKey] : [];
  const recentSet = new Set(recentTexts);

  const freshPool = list.filter(item => {
    const qText = cleanQuestionTitle((item && (item.question || item.prompt)) || "");
    return qText && !recentSet.has(qText);
  });

  const olderPool = list.filter(item => {
    const qText = cleanQuestionTitle((item && (item.question || item.prompt)) || "");
    return qText && recentSet.has(qText);
  });

  const shuffleWithSeed = (arr, extraSalt = 0) => {
    const copy = [...arr];
    const uidHash = uidStr.split("").reduce((acc, ch) => ((acc << 5) - acc) + ch.charCodeAt(0), 0);
    let seed = ((Date.now() + extraSalt * 7919) ^ uidHash) >>> 0;

    const nextRand = () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const ordered = [
    ...shuffleWithSeed(freshPool, 1),
    ...shuffleWithSeed(olderPool, 2)
  ];

  const deduped = [];
  for (const item of ordered) {
    const prev = deduped[deduped.length - 1];
    const prevQ = prev ? cleanQuestionTitle(prev.question || prev.prompt || "") : "";
    const currQ = cleanQuestionTitle((item && (item.question || item.prompt)) || "");
    if (!currQ) continue;
    if (currQ !== prevQ || ordered.length === 1) {
      deduped.push(item);
    }
  }

  const selected = deduped.slice(0, Math.min(count, deduped.length));
  const keepWindow = Math.max(1, Math.min(list.length - 1, Math.floor(list.length / 2)));
  const newlyUsed = selected
    .map(it => cleanQuestionTitle((it && (it.question || it.prompt)) || ""))
    .filter(Boolean);

  recentMap[scopedKey] = [...newlyUsed, ...recentTexts].slice(0, keepWindow);
  safeStore.set(APP_RECENT_QUESTIONS_KEY, JSON.stringify(recentMap));

  return selected;
}

function buildPatternedSessionQuestions(
  poolKey,
  lessonItems,
  personalItems,
  targetCount = SESSION_QUESTIONS_COUNT,
  userId = "guest",
  lessonPattern = [4, 2]
) {
  const orderedLesson = selectUniqueSessionItems(
    `${poolKey}_quiz`,
    lessonItems,
    Math.max(lessonItems.length, targetCount),
    userId
  );

  const orderedPersonal = selectUniqueSessionItems(
    `${poolKey}_ref`,
    personalItems,
    Math.max(personalItems.length, targetCount),
    userId
  );

  const result = [];
  const usedInSession = new Set();
  let lCursor = 0;
  let pCursor = 0;
  let patternIdx = 0;

  const takeFrom = (sourceList, getCursor, setCursor) => {
    if (!Array.isArray(sourceList) || sourceList.length === 0) return null;
    const prev = result[result.length - 1];
    const prevQ = prev ? cleanQuestionTitle(prev.question || prev.prompt || "") : "";

    for (let attempt = 0; attempt < sourceList.length; attempt++) {
      const idx = (getCursor() + attempt) % sourceList.length;
      const cand = sourceList[idx];
      const candQ = cleanQuestionTitle((cand && (cand.question || cand.prompt)) || "");
      if (candQ && candQ !== prevQ && !usedInSession.has(candQ)) {
        usedInSession.add(candQ);
        setCursor(idx + 1);
        return cand;
      }
    }

    for (let attempt = 0; attempt < sourceList.length; attempt++) {
      const idx = (getCursor() + attempt) % sourceList.length;
      const cand = sourceList[idx];
      const candQ = cleanQuestionTitle((cand && (cand.question || cand.prompt)) || "");
      if (candQ && candQ !== prevQ) {
        setCursor(idx + 1);
        return cand;
      }
    }

    const fallback = sourceList[getCursor() % sourceList.length];
    setCursor(getCursor() + 1);
    return fallback;
  };

  while (result.length < targetCount) {
    const isLessonTurn = patternIdx % 2 === 0;
    const chunkSize = lessonPattern[patternIdx % lessonPattern.length] || 1;
    const activeSource = isLessonTurn ? orderedLesson : orderedPersonal;
    const fallbackSource = isLessonTurn ? orderedPersonal : orderedLesson;

    for (let k = 0; k < chunkSize && result.length < targetCount; k++) {
      const picked = activeSource.length > 0
        ? takeFrom(activeSource, () => (isLessonTurn ? lCursor : pCursor), v => {
            if (isLessonTurn) lCursor = v;
            else pCursor = v;
          })
        : takeFrom(fallbackSource, () => (isLessonTurn ? pCursor : lCursor), v => {
            if (isLessonTurn) pCursor = v;
            else lCursor = v;
          });

      if (picked) {
        result.push(picked);
      }
    }

    patternIdx++;
  }

  return result.slice(0, targetCount);
}

/* AUTENTICACIÓN Y USUARIO ACTUAL */
function getCurrentUser() {
  return usersDB.find(u => u.id === currentUserId);
}

function selectDailyGoal(btn) {
  document.querySelectorAll(".goal-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selectedDailyGoal = btn.dataset.goal;
}

function handleTypedLogin() {
  const nameInput = document.getElementById("login-name");
  const emailInput = document.getElementById("login-email");
  const errorBox = document.getElementById("auth-error");

  const typedName = nameInput.value.trim();
  const typedEmail = emailInput.value.trim().toLowerCase();

  if (!typedName || !typedEmail) {
    errorBox.textContent = "Por favor escribe tu nombre y tu correo electrónico.";
    errorBox.style.display = "block";
    return;
  }

  errorBox.style.display = "none";

  let matchedUser = usersDB.find(
    u => u.email.toLowerCase() === typedEmail || u.name.toLowerCase() === typedName.toLowerCase()
  );

  if (!matchedUser) {
    matchedUser = normalizeUser({
      id: "u_" + Date.now(),
      name: typedName,
      email: typedEmail,
      dailyGoal: selectedDailyGoal
    });
    usersDB.push(matchedUser);
    saveUsersDB(usersDB);
  }

  currentUserId = matchedUser.id;
  safeStore.set(CURRENT_USER_KEY, matchedUser.id);
  nameInput.value = "";
  emailInput.value = "";
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("main-app").classList.remove("hidden");
  playSound("correct");
  showToast(`☀️ ¡Bienvenido/a, ${matchedUser.name.split(" ")[0]}!`);
  refreshUI();
}

document.getElementById("btn-enter-app").addEventListener("click", handleTypedLogin);
["login-name", "login-email"].forEach(id => {
  document.getElementById(id).addEventListener("keydown", e => {
    if (e.key === "Enter") handleTypedLogin();
  });
});

function logoutUser() {
  currentUserId = null;
  safeStore.remove(CURRENT_USER_KEY);
  document.getElementById("main-app").classList.add("hidden");
  document.getElementById("auth-screen").classList.remove("hidden");
  applyBrandLogos();
}

/* SISTEMA DE PUNTOS E INSIGNIAS */
function checkAndUnlockBadges(user) {
  const rules = {
    b_first: user.points > 0,
    b_diary1: user.journal.length >= 1,
    b_diary3: user.journal.length >= 3,
    b_missions: dynamicContent.missions.length > 0 && dynamicContent.missions.every(m => user.completedMissions.includes(m.id)),
    b_lessons: user.completedLessons.length >= 3,
    b_oracle: user.oracleDraws >= 1
  };

  APP_CONFIG.badges.forEach(b => {
    if (rules[b.id] && !user.unlockedBadges.includes(b.id)) {
      user.unlockedBadges.push(b.id);
      showToast(`🏅 ¡Insignia desbloqueada: ${b.title}!`);
    }
  });
}

function awardPoints(user, pts, silent = false) {
  user.points += pts;
  registerActivityStreak(user);
  checkAndUnlockBadges(user);
  saveUsersDB(usersDB);
  if (!silent) playSound("correct");
}

/* REGLAS DE UNIVERSOS Y BURBUJAS */
function isUniverseCompleted(user, universe) {
  if (!universe || !Array.isArray(universe.lessons) || universe.lessons.length === 0) {
    return false;
  }
  return universe.lessons.every(lesson => user.completedLessons.includes(lesson.id));
}

function isUniverseUnlocked(user, universeIndex) {
  if (universeIndex <= 0) return true;
  const previousUniverse = APP_CONFIG.universes[universeIndex - 1];
  return isUniverseCompleted(user, previousUniverse);
}

/* ACTUALIZACIÓN GENERAL DE INTERFAZ */
function refreshUI() {
  applyBrandLogos();

  const user = getCurrentUser();
  if (!user) return logoutUser();

  const lvl = getLevelInfo(user.points);
  const firstName = user.name.split(" ")[0];

  document.querySelectorAll(".js-user-firstname").forEach(el => el.textContent = firstName);
  document.querySelectorAll(".js-stat-streak").forEach(el => el.textContent = user.streak);
  document.querySelectorAll(".js-stat-points").forEach(el => el.textContent = user.points);
  document.querySelectorAll(".js-stat-level").forEach(el => el.textContent = lvl.name);

  document.getElementById("daily-quote-text").textContent = `"${dynamicContent.quote}"`;
  const isFav = user.favoriteQuotes.includes(dynamicContent.quote);
  document.getElementById("btn-fav-quote").textContent = isFav ? "💛 Guardada" : "💛 Guardar frase";

  renderNextLessonBanner(user);
  renderDailyChallenge(user);
  renderMissions(user);
  renderUniverses(user);
  renderJournal();
  renderLibrary();
  renderProducts();
  renderProgress(user, lvl);
  renderRightbar(user, lvl);
  renderAdminPanel();
}

/* TARJETA DE ACCESO RÁPIDO A LA RUTA EN MI DÍA */
function renderNextLessonBanner(user) {
  const box = document.getElementById("next-lesson-banner");
  let nextU = APP_CONFIG.universes[0];
  let nextL = nextU.lessons[0];

  outer:
  for (let i = 0; i < APP_CONFIG.universes.length; i++) {
    const u = APP_CONFIG.universes[i];
    if (!isUniverseUnlocked(user, i)) break;
    for (const l of u.lessons) {
      if (!user.completedLessons.includes(l.id)) {
        nextU = u;
        nextL = l;
        break outer;
      }
    }
  }

  box.innerHTML = `
    <div>
      <div class="font-display" style="font-size:12px; opacity:0.9;">🗺️ TU SIGUIENTE LECCIÓN (${escapeHtml(nextU.name)})</div>
      <div class="font-display" style="font-size:19px; margin-top:2px;">${nextL.icon} ${escapeHtml(nextL.title)}</div>
      <div class="muted-sub">Lección interactiva de ${SESSION_QUESTIONS_COUNT} preguntas • +30 XP</div>
    </div>
    <button type="button" class="btn-3d btn-yellow" style="width:auto; white-space:nowrap;" onclick="startLessonPlayer('${nextU.id}', '${nextL.id}')">
      ▶️ EMPEZAR
    </button>
  `;
}

/* RETO DEL DÍA */
function renderDailyChallenge(user) {
  const dayIdx = new Date().getDate() % APP_CONFIG.dailyChallenges.length;
  const ch = APP_CONFIG.dailyChallenges[dayIdx];
  const done = user.completedChallenges.includes(ch.id);
  const box = document.getElementById("daily-challenge-card");

  box.innerHTML = `
    <div class="row-between">
      <span class="tag" style="background:#FB923C; color:#FFF;">⚡ MI RETO DE HOY</span>
      <span class="xp-badge">+${ch.pts} XP • ⏱️ ${ch.time}</span>
    </div>
    <h3 class="section-h3" style="margin:10px 0 4px;">${escapeHtml(ch.title)}</h3>
    <p class="muted-sub" style="margin-bottom:12px;">${escapeHtml(ch.desc)}</p>
    <button type="button" class="btn-3d ${done ? 'btn-green' : 'btn-yellow'}" onclick="completeDailyChallenge('${ch.id}', ${ch.pts})" ${done ? 'disabled' : ''}>
      ${done ? '✅ RETO COMPLETADO HOY' : '✅ MARCAR RETO COMPLETADO'}
    </button>
  `;
}

function completeDailyChallenge(id, pts) {
  const user = getCurrentUser();
  if (user.completedChallenges.includes(id)) return;
  user.completedChallenges.push(id);
  awardPoints(user, pts);
  launchConfetti();
  showToast(`⚡ ¡Reto cumplido! +${pts} XP`);
  refreshUI();
}

/* MISIONES DIARIAS */
function renderMissions(user) {
  const list = document.getElementById("missions-list");
  let doneCount = 0;
  list.innerHTML = dynamicContent.missions.map(m => {
    const isDone = user.completedMissions.includes(m.id);
    if (isDone) doneCount++;
    return `
      <div class="mission-item ${isDone ? 'done' : ''}">
        <div>
          <strong style="font-size:15px;">${escapeHtml(m.title)}</strong>
          <div style="font-size:12px; color:var(--ink-muted); font-weight:600;">${escapeHtml(m.desc)} • ⏱️ ${escapeHtml(m.time)} (+${m.pts} XP)</div>
        </div>
        <button type="button" class="mission-check" onclick="toggleMission('${m.id}', ${m.pts})">
          ${isDone ? '✓' : '+'}
        </button>
      </div>
    `;
  }).join("");
  document.getElementById("missions-progress-tag").textContent = `${doneCount}/${dynamicContent.missions.length} listas`;
}

function toggleMission(missionId, pts) {
  const user = getCurrentUser();
  if (user.completedMissions.includes(missionId)) return;
  user.completedMissions.push(missionId);
  awardPoints(user, pts);
  showToast(`🎯 ¡Misión completada! +${pts} XP`);
  refreshUI();
}

/* DIARIO DE GRATITUD */
function selectMood(btn) {
  document.querySelectorAll(".mood-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selectedMood = btn.dataset.mood;
  playSound("click");
}

function saveJournalEntry() {
  const input = document.getElementById("journal-input");
  const text = input.value.trim();
  if (!text) {
    showToast("✍️ Escribe primero por qué agradeces hoy.");
    return;
  }
  const user = getCurrentUser();
  const now = new Date().toLocaleDateString("es-CO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  user.journal.unshift({ date: now, mood: selectedMood, text });
  awardPoints(user, 20);
  input.value = "";
  showToast("💛 Guardado en tu Diario (+20 XP)");
  refreshUI();
}

function renderJournal() {
  const user = getCurrentUser();
  if (!user) return;
  document.getElementById("diary-owner-name").textContent = user.name;

  const summaryBox = document.getElementById("diary-month-summary");
  if (user.journal.length === 0) {
    summaryBox.textContent = "✨ Resumen del mes: escribe tu primer agradecimiento en 'Mi Día' para empezar a ver tus patrones de bienestar.";
  } else {
    const moodCount = {};
    user.journal.forEach(e => { moodCount[e.mood] = (moodCount[e.mood] || 0) + 1; });
    const topMood = Object.entries(moodCount).sort((a, b) => b[1] - a[1])[0][0];
    summaryBox.innerHTML = `✨ <strong>Resumen de tu mes:</strong> Llevas <strong>${user.journal.length}</strong> momentos de gratitud guardados. Tu emoción predominante es <strong>${escapeHtml(topMood)}</strong>.`;
  }

  const filter = document.getElementById("diary-filter-mood").value;
  const entries = filter === "all" ? user.journal : user.journal.filter(e => e.mood === filter);
  const container = document.getElementById("journal-history-list");

  if (entries.length === 0) {
    container.innerHTML = `<div class="card"><p class="muted-sub" style="text-align:center;">No hay entradas todavía para este filtro.</p></div>`;
    return;
  }

  container.innerHTML = entries.map(entry => `
    <div class="card">
      <div class="row-between" style="font-size:12px; font-weight:800; color:var(--ink-muted); margin-bottom:8px;">
        <span>🗓️ ${escapeHtml(entry.date)}</span>
        <span class="tag">${escapeHtml(entry.mood)}</span>
      </div>
      <p style="font-size:15px; line-height:1.5; font-weight:600;">${escapeHtml(entry.text)}</p>
    </div>
  `).join("");
}

/* RUTA SERPENTEANTE ESTILO DUOLINGO (10 BURBUJAS x 5 LECCIONES) */
function renderUniverses(user) {
  const tabs = document.getElementById("universe-tabs");
  tabs.innerHTML = APP_CONFIG.universes.map((u, idx) => {
    const unlocked = isUniverseUnlocked(user, idx);
    const done = isUniverseCompleted(user, u);
    const prefix = !unlocked ? "🔒 " : (done ? "✅ " : "");
    return `
      <button type="button"
        class="u-tab ${u.id === activeUniverseId ? 'active' : ''}"
        style="${!unlocked ? 'opacity: 0.65;' : ''}"
        onclick="selectUniverse('${u.id}')">
        ${prefix}${escapeHtml(u.name)}
      </button>
    `;
  }).join("");

  const currentIdx = APP_CONFIG.universes.findIndex(u => u.id === activeUniverseId);
  const safeIdx = currentIdx >= 0 ? currentIdx : 0;
  const currentU = APP_CONFIG.universes[safeIdx];
  const unlocked = isUniverseUnlocked(user, safeIdx);

  const doneInUnit = currentU.lessons.filter(l => user.completedLessons.includes(l.id)).length;
  const totalLessons = currentU.lessons.length || 1;
  const pct = Math.round((doneInUnit / totalLessons) * 100);

  const banner = document.getElementById("unit-banner");
  banner.className = `unit-banner ${currentU.theme}`;
  document.getElementById("universe-progress-text").textContent =
    `${currentU.name.toUpperCase()} • ${doneInUnit}/${totalLessons} LECCIONES (${pct}%)`;
  document.getElementById("universe-title").textContent = currentU.name;
  document.getElementById("universe-desc").textContent = unlocked
    ? currentU.desc
    : "🔒 Completa todas las burbujas del universo anterior para desbloquear este camino.";

  if (!unlocked) {
    const prevU = APP_CONFIG.universes[safeIdx - 1];
    document.getElementById("duolingo-path").innerHTML = `
      <div style="text-align:center; padding: 24px 12px;">
        <div style="font-size:42px; margin-bottom:10px;">🔒</div>
        <h3 class="section-h3" style="margin-bottom:8px;">Universo bloqueado</h3>
        <p class="muted-sub" style="margin-bottom:16px;">
          Termina todas las burbujas de <strong>${escapeHtml(prevU.name)}</strong> para abrir este universo.
        </p>
        <button type="button" class="btn-3d btn-yellow" style="max-width:260px; margin:0 auto;" onclick="selectUniverse('${prevU.id}')">
          ⬅️ Ir a ${escapeHtml(prevU.name)}
        </button>
      </div>
    `;
    return;
  }

  const LESSONS_PER_BUBBLE = 5;
  const bubbles = [];
  for (let i = 0; i < currentU.lessons.length; i += LESSONS_PER_BUBBLE) {
    bubbles.push(currentU.lessons.slice(i, i + LESSONS_PER_BUBBLE));
  }

  const offsets = [-46, 38, -32, 42];
  let foundCurrentBubble = false;

  const nodesHtml = bubbles.map((bubbleLessons, bIdx) => {
    const meta = (currentU.bubbles && currentU.bubbles[bIdx]) || {
      name: `Burbuja ${bIdx + 1}`,
      icon: (bubbleLessons[0] && bubbleLessons[0].icon) || "💛"
    };

    const completedInBubble = bubbleLessons.filter(l => user.completedLessons.includes(l.id)).length;
    const isBubbleDone = completedInBubble === bubbleLessons.length;

    let state = "locked";
    if (isBubbleDone) {
      state = "completed";
    } else if (!foundCurrentBubble) {
      state = "current";
      foundCurrentBubble = true;
    }

    const nextLesson = bubbleLessons.find(l => !user.completedLessons.includes(l.id)) || bubbleLessons[0];
    const offset = offsets[bIdx % offsets.length];
    const soliSide = bIdx % 3 === 1 ? `<div class="path-mascot">${getSoliSVG("happy")}</div>` : "";
    const bubbleTag = state === "current" ? `<div class="start-bubble">¡${escapeHtml(meta.name).toUpperCase()}!</div>` : "";
    const symbol = isBubbleDone ? "💛" : (state === "locked" ? "🔒" : meta.icon);
    const currentLessonNum = isBubbleDone ? bubbleLessons.length : completedInBubble + 1;

    return `
      <div class="path-row">
        <div class="path-node-wrap" style="transform:translateX(${offset}px)">
          ${bubbleTag}
          <button type="button" class="path-node state-${state}"
            ${state === "locked" ? "disabled" : `onclick="startLessonPlayer('${currentU.id}', '${nextLesson.id}')"`}>
            ${symbol}
          </button>
          <div class="node-label">
            ${meta.icon} ${escapeHtml(meta.name)} (${completedInBubble}/${bubbleLessons.length})
            <div style="font-size:11px; color:var(--ink-muted); margin-top:2px;">
              ${state === "locked" ? "Completa la anterior" : (isBubbleDone ? "¡Burbuja amarilla completada!" : `Lección ${currentLessonNum}/${bubbleLessons.length}: ${escapeHtml(nextLesson.title)}`)}
            </div>
          </div>
        </div>
        ${soliSide}
      </div>
    `;
  }).join("");

  const allDone = doneInUnit === currentU.lessons.length;
  const chestOpened = user.openedChests.includes(currentU.id);
  const chestHtml = `
    <div class="path-row">
      <div class="path-node-wrap">
        ${allDone && !chestOpened ? '<div class="start-bubble">¡ABRIR COFRE!</div>' : ''}
        <button type="button"
          class="path-node ${chestOpened ? 'state-completed' : (allDone ? 'state-chest' : 'state-locked')}"
          ${allDone && !chestOpened ? `onclick="openUniverseChest('${currentU.id}', ${currentU.chestReward})"` : 'disabled'}>
          ${chestOpened ? '🏆' : '🎁'}
        </button>
        <div class="node-label">${chestOpened ? 'Cofre reclamado (+50 XP)' : 'Cofre de Recompensa (+50 XP)'}</div>
      </div>
    </div>
  `;

  document.getElementById("duolingo-path").innerHTML = nodesHtml + chestHtml;
}

function selectUniverse(id) {
  const user = getCurrentUser();
  const idx = APP_CONFIG.universes.findIndex(u => u.id === id);
  if (user && idx > 0 && !isUniverseUnlocked(user, idx)) {
    const prevU = APP_CONFIG.universes[idx - 1];
    playSound("wrong");
    showToast(`🔒 Completa todas las burbujas de "${prevU.name}" primero.`);
    return;
  }
  activeUniverseId = id;
  playSound("click");
  refreshUI();
}

function openUniverseGuide() {
  const u = APP_CONFIG.universes.find(x => x.id === activeUniverseId);
  if (!u) return;
  document.getElementById("guide-title").textContent = u.name;
  document.getElementById("guide-body").textContent = u.guide;
  document.getElementById("guide-modal").classList.add("open");
}

function closeUniverseGuide() {
  document.getElementById("guide-modal").classList.remove("open");
}

function openUniverseChest(universeId, reward) {
  const user = getCurrentUser();
  if (user.openedChests.includes(universeId)) return;
  user.openedChests.push(universeId);
  awardPoints(user, reward, true);
  playSound("complete");
  launchConfetti();
  showToast(`🎁 ¡Abriste el cofre del universo! +${reward} XP`);
  refreshUI();
}

/* REPRODUCTOR DE LECCIÓN MULTIPASO A PANTALLA COMPLETA (DUOLINGO) */
async function startLessonPlayer(universeId, lessonId) {
  const u = APP_CONFIG.universes.find(x => x.id === universeId);
  const rawLesson = u ? u.lessons.find(l => l.id === lessonId) : null;
  if (!u || !rawLesson) return;

  const lesson = JSON.parse(JSON.stringify(rawLesson));
  let bank = null;
  try {
    bank = typeof fetchCloudBank === "function" ? await fetchCloudBank() : null;
  } catch (e) {
    bank = null;
  }

  const currentUser = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  const userId = currentUser ? (currentUser.id || currentUser.email || currentUser.name || "guest") : "guest";
  const questionsPerSession = SESSION_QUESTIONS_COUNT;

  const { lessonItems, personalItems } = splitLessonAndPersonalPools(
    bank,
    u.id,
    lesson.id,
    u,
    rawLesson
  );

  const sessionQuestions = buildPatternedSessionQuestions(
    `univ_${u.id}_lesson_${lesson.id}`,
    lessonItems,
    personalItems,
    questionsPerSession,
    userId,
    [4, 2]
  );

  const normalizedSteps = sessionQuestions
    .map((item, idx) => normalizeBankQuestion(item, idx, lesson.title, u.name))
    .filter(Boolean)
    .slice(0, questionsPerSession)
    .map((qStep, idx, arr) => {
      const counterTag = ` (${idx + 1}/${arr.length})`;
      if (qStep.type === "quiz") {
        return {
          type: "quiz",
          tagLabel: `SELECCIÓN MÚLTIPLE${counterTag}`,
          question: qStep.question,
          options: qStep.options,
          correctIndex: qStep.correctIndex,
          feedbackOk: qStep.feedbackOk,
          feedbackAlt: qStep.feedbackAlt
        };
      }
      return {
        type: "reflection",
        tagLabel: `PREGUNTA ABIERTA${counterTag}`,
        question: qStep.question,
        chips: qStep.chips
      };
    });

  const introSteps = lesson.steps.filter(step => step && step.type === "intro");
  lesson.steps = [...introSteps, ...normalizedSteps];

  const quotesPool = bank && Array.isArray(bank.reflectionQuotes) ? bank.reflectionQuotes : [];
  const pickedQuote = typeof pickNonRepeating === "function"
    ? pickNonRepeating(`reflection_quote_${u.id}`, quotesPool)
    : (quotesPool.length > 0 ? quotesPool[Math.floor(Math.random() * quotesPool.length)] : null);

  if (pickedQuote) {
    lesson.steps = lesson.steps.map(step => {
      if (step.type === "intro") {
        return {
          ...step,
          soliText: `${step.soliText} 💛 Frase de reflexión: "${pickedQuote}"`
        };
      }
      return step;
    });
  }

  lessonState = {
    universe: u,
    lesson,
    stepIdx: 0,
    selectedOpt: null,
    checked: false,
    correctCount: 0,
    reflectionText: "",
    finished: false
  };
  document.getElementById("lesson-overlay").classList.remove("hidden");
  playSound("click");
  renderLessonStep();
}

function closeLessonPlayer() {
  lessonState = null;
  document.getElementById("lesson-overlay").classList.add("hidden");
}

function renderLessonStep() {
  const st = lessonState;
  const stage = document.getElementById("lesson-stage");
  const footer = document.getElementById("lesson-footer");
  const fb = document.getElementById("lesson-feedback");
  const btn = document.getElementById("lesson-action-btn");

  footer.className = "lesson-footer";
  fb.classList.add("hidden");

  if (st.finished) {
    document.getElementById("lesson-progress-fill").style.width = "100%";
    document.getElementById("lesson-step-counter").textContent = "¡Listo!";
    const user = getCurrentUser();
    stage.innerHTML = `
      <div class="celebration-box">
        <div class="soli-wrap">${getSoliSVG("wow")}</div>
        <span class="tag">🎉 ¡LECCIÓN COMPLETADA!</span>
        <h2 style="font-size:28px; margin-top:10px;">¡Increíble trabajo, ${escapeHtml(user.name.split(" ")[0])}!</h2>
        <p class="muted-sub" style="font-size:15px;">Has fortalecido tu bienestar en <strong>${escapeHtml(st.lesson.title)}</strong>.</p>
        <div class="celebration-stats">
          <div class="cel-card">
            <span>XP GANADO</span>
            <strong>+${st.earnedXp} XP</strong>
          </div>
          <div class="cel-card">
            <span>CONSTANCIA</span>
            <strong>🔥 ${user.streak} días</strong>
          </div>
        </div>
      </div>
    `;
    btn.className = "btn-3d btn-yellow lesson-main-btn";
    btn.disabled = false;
    btn.textContent = "VOLVER A MI RUTA";
    return;
  }

  const total = st.lesson.steps.length;
  const step = st.lesson.steps[st.stepIdx];
  const pct = Math.max(12, Math.round((st.stepIdx / total) * 100));
  document.getElementById("lesson-progress-fill").style.width = pct + "%";
  document.getElementById("lesson-step-counter").textContent = `${st.stepIdx + 1}/${total}`;

  if (step.type === "intro") {
    stage.innerHTML = `
      <span class="tag">${escapeHtml(st.universe.name.toUpperCase())}</span>
      <h2 class="lesson-prompt-title" style="margin-top:10px;">${st.lesson.icon} ${escapeHtml(st.lesson.title)}</h2>
      <div class="speech-row">
        <div class="soli-wrap-sm" style="margin:0; flex-shrink:0;">${getSoliSVG("happy")}</div>
        <div class="speech-bubble">${escapeHtml(step.soliText)}</div>
      </div>
    `;
    btn.className = "btn-3d btn-green lesson-main-btn";
    btn.disabled = false;
    btn.textContent = "CONTINUAR";
  } else if (step.type === "quiz") {
    stage.innerHTML = `
      <span class="tag">${escapeHtml(step.tagLabel || "DESAFÍO RÁPIDO")}</span>
      <h2 class="lesson-prompt-title" style="margin-top:10px;">${escapeHtml(step.question)}</h2>
      <div class="quiz-options">
        ${step.options.map((opt, idx) => {
          let cls = "";
          if (st.checked) {
            if (idx === step.correctIndex) cls = "is-correct";
            else if (idx === st.selectedOpt) cls = "is-wrong";
          } else if (idx === st.selectedOpt) {
            cls = "selected";
          }
          return `
            <button type="button" class="quiz-opt ${cls}" ${st.checked ? "disabled" : ""} onclick="selectQuizOption(${idx})">
              <span class="opt-num">${idx + 1}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;

    if (!st.checked) {
      btn.className = "btn-3d btn-green lesson-main-btn";
      btn.disabled = st.selectedOpt === null;
      btn.textContent = "COMPROBAR";
    } else {
      const isRight = st.selectedOpt === step.correctIndex;
      footer.className = `lesson-footer ${isRight ? "fb-correct" : "fb-wrong"}`;
      fb.classList.remove("hidden");
      fb.innerHTML = `
        <strong>${isRight ? "✅ ¡Excelente!" : "💛 ¡Buen intento!"}</strong>
        <p>${escapeHtml(isRight ? step.feedbackOk : step.feedbackAlt)}</p>
      `;
      btn.className = `btn-3d ${isRight ? "btn-green" : "btn-yellow"} lesson-main-btn`;
      btn.disabled = false;
      btn.textContent = "CONTINUAR";
    }
  } else if (step.type === "reflection") {
    const isLastStep = st.stepIdx === total - 1;
    stage.innerHTML = `
      <span class="tag">${escapeHtml(step.tagLabel || "✍️ PREGUNTA ABIERTA")}</span>
      <h2 class="lesson-prompt-title" style="margin-top:10px;">${escapeHtml(step.question)}</h2>
      <p class="muted-sub">Toca una idea rápida o escribe con tus propias palabras (se guardará en tu diario):</p>
      <div class="chips-row">
        ${step.chips.map(c => `<button type="button" class="insp-chip" onclick="useReflectionChip('${escapeHtml(c)}')">${escapeHtml(c)}</button>`).join("")}
      </div>
      <textarea id="lesson-reflection-input" rows="3" placeholder="Escribe tu respuesta abierta aquí...">${escapeHtml(st.reflectionText)}</textarea>
    `;
    btn.className = "btn-3d btn-green lesson-main-btn";
    btn.disabled = false;
    btn.textContent = isLastStep ? "FINALIZAR LECCIÓN" : "CONTINUAR";
  }
}

function selectQuizOption(idx) {
  lessonState.selectedOpt = idx;
  playSound("click");
  renderLessonStep();
}

function useReflectionChip(text) {
  const input = document.getElementById("lesson-reflection-input");
  input.value = text;
  lessonState.reflectionText = text;
  playSound("click");
}

function handleLessonAction() {
  const st = lessonState;
  if (!st) return;

  if (st.finished) {
    closeLessonPlayer();
    refreshUI();
    return;
  }

  const step = st.lesson.steps[st.stepIdx];

  if (step.type === "quiz" && !st.checked) {
    st.checked = true;
    const isRight = st.selectedOpt === step.correctIndex;
    if (isRight) st.correctCount++;
    playSound(isRight ? "correct" : "wrong");
    renderLessonStep();
    return;
  }

  if (step.type === "reflection") {
    const input = document.getElementById("lesson-reflection-input");
    const currentAnswer = input ? input.value.trim() : "";
    if (currentAnswer) {
      st.reflectionText = currentAnswer;
    }
  }

  st.stepIdx++;
  st.selectedOpt = null;
  st.checked = false;

  if (st.stepIdx >= st.lesson.steps.length) {
    const user = getCurrentUser();
    const alreadyDone = user.completedLessons.includes(st.lesson.id);
    const xp = alreadyDone ? 10 : 30;
    if (!alreadyDone) user.completedLessons.push(st.lesson.id);

    if (st.reflectionText) {
      const now = new Date().toLocaleDateString("es-CO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
      user.journal.unshift({ date: now, mood: "😊 Radiante", text: `[Lección: ${st.lesson.title}] ${st.reflectionText}` });
    }

    const lessonIdx = st.universe.lessons.findIndex(item => item.id === st.lesson.id);
    if (lessonIdx >= 0) {
      const bubbleIdx = Math.floor(lessonIdx / 5);
      const bubbleSlice = st.universe.lessons.slice(bubbleIdx * 5, bubbleIdx * 5 + 5);
      const bubbleName = (st.universe.bubbles && st.universe.bubbles[bubbleIdx] && st.universe.bubbles[bubbleIdx].name) || `Burbuja ${bubbleIdx + 1}`;
      if (bubbleSlice.every(l => user.completedLessons.includes(l.id))) {
        showToast(`💛 ¡${bubbleName} completada y ahora es amarilla!`);
      }
    }

    st.earnedXp = xp;
    st.finished = true;
    awardPoints(user, xp, true);
    playSound("complete");
    launchConfetti();
    renderLessonStep();
  } else {
    st.reflectionText = "";
    playSound("click");
    renderLessonStep();
  }
}

/* FRASE DEL DÍA, FAVORITOS Y WHATSAPP */
function shareQuote() {
  const msg = encodeURIComponent(`"${dynamicContent.quote}" ☀️ — Yo Vivo en Gratitud (${APP_CONFIG.company.website})`);
  window.open(`https://wa.me/?text=${msg}`, "_blank");
}

function toggleFavoriteQuote() {
  const user = getCurrentUser();
  const q = dynamicContent.quote;
  if (!user.favoriteQuotes.includes(q)) {
    user.favoriteQuotes.push(q);
    saveUsersDB(usersDB);
    playSound("correct");
    showToast("💛 Frase guardada en tus favoritos");
    refreshUI();
  }
}

/* BIBLIOTECA, ORÁCULO, RESPIRACIÓN Y AUDIO 432Hz */
function drawOracleCard() {
  const cards = dynamicContent.oracleCards;
  const random = cards[Math.floor(Math.random() * cards.length)];
  const box = document.getElementById("oracle-card-box");
  box.classList.add("flip-anim");
  setTimeout(() => {
    document.getElementById("oracle-card-result").textContent = `"${random}"`;
    box.classList.remove("flip-anim");
  }, 180);

  const user = getCurrentUser();
  user.oracleDraws++;
  awardPoints(user, 5);
  refreshUI();
}

let breathTimer = null;
let breathingOn = false;
function toggleBreathingGuide() {
  const circle = document.getElementById("breath-circle");
  const status = document.getElementById("breath-status");
  const btn = document.getElementById("breath-toggle-btn");

  if (breathingOn) {
    clearTimeout(breathTimer);
    breathingOn = false;
    circle.className = "breath-circle";
    status.textContent = "Listo";
    btn.textContent = "▶️ Iniciar respiración";
    return;
  }

  breathingOn = true;
  btn.textContent = "⏹️ Detener guía";

  const runCycle = () => {
    if (!breathingOn) return;
    circle.className = "breath-circle inhale";
    status.textContent = "Inhala (4s)";
    breathTimer = setTimeout(() => {
      if (!breathingOn) return;
      circle.className = "breath-circle hold";
      status.textContent = "Sostén (4s)";
      breathTimer = setTimeout(() => {
        if (!breathingOn) return;
        circle.className = "breath-circle exhale";
        status.textContent = "Exhala (6s)";
        breathTimer = setTimeout(runCycle, 6000);
      }, 4000);
    }, 4000);
  };
  runCycle();
}

let audioCtx = null, osc = null, isPlaying = false;
function toggleCalmAudio() {
  const btn = document.getElementById("audio-toggle-btn");
  if (!isPlaying) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(432, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    isPlaying = true;
    btn.textContent = "⏹️ Pausar 432Hz";
  } else {
    osc.stop();
    audioCtx.close();
    isPlaying = false;
    btn.textContent = "🎧 Frecuencia 432Hz";
  }
}

function renderLibrary() {
  const cats = ["Todos", "Blog", "Audio", "Playlist", "Video"];
  document.getElementById("library-filter-tabs").innerHTML = cats.map(c => `
    <button type="button" class="u-tab ${c === activeLibraryCat ? 'active' : ''}" onclick="filterLibrary('${c}')">${c}</button>
  `).join("");

  const items = activeLibraryCat === "Todos"
    ? dynamicContent.resources
    : dynamicContent.resources.filter(r => r.category === activeLibraryCat);

  const list = document.getElementById("library-resources-list");
  if (items.length === 0) {
    list.innerHTML = `<p class="muted-sub">Aún no hay recursos en esta categoría. Puedes subir uno desde el panel Admin.</p>`;
    return;
  }

  list.innerHTML = items.map(r => `
    <div class="mission-item">
      <div>
        <span class="tag" style="margin-bottom:4px;">${escapeHtml(r.category)}</span>
        <div style="font-weight:800; font-size:15px;">${escapeHtml(r.title)}</div>
        <div style="font-size:12px; color:var(--ink-muted); font-weight:600;">${escapeHtml(r.desc)}</div>
      </div>
      ${r.url ? `<a href="${escapeHtml(r.url)}" target="_blank" class="tag" style="text-decoration:none; white-space:nowrap;">Abrir ↗</a>` : ''}
    </div>
  `).join("");
}

function filterLibrary(cat) {
  activeLibraryCat = cat;
  renderLibrary();
}

function renderProducts() {
  document.getElementById("store-products-list").innerHTML = APP_CONFIG.products.map(p => `
    <div class="mission-item">
      <div>
        <strong style="font-size:14px;">${escapeHtml(p.name)}</strong>
        <div style="font-size:12px; color:var(--ink-muted); font-weight:700;">${escapeHtml(p.price)}</div>
      </div>
      <a href="${p.url}" target="_blank" class="tag" style="text-decoration:none; white-space:nowrap;">Ver tienda</a>
    </div>
  `).join("");
}

/* PROGRESO, CALENDARIO E INSIGNIAS */
function renderProgress(user, lvl) {
  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-email").textContent = `${user.email} • Meta diaria: ${user.dailyGoal}`;
  document.getElementById("profile-level-tag").textContent = `Nivel: ${lvl.name} (${user.points} XP)`;
  document.getElementById("level-progress-fill").style.width = lvl.pct + "%";
  document.getElementById("level-progress-label").textContent = lvl.isMax
    ? "¡Has alcanzado el nivel máximo! 🌟"
    : `Faltan ${lvl.remaining} XP para ${lvl.nextName}`;

  const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const calHtml = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const active = user.activeDays.includes(iso);
    calHtml.push(`
      <div class="day-pill ${active ? 'active-day' : ''} ${i === 0 ? 'today-day' : ''}">
        ${dayNames[d.getDay()]}
        <span>${active ? '🔥' : '⚪'}</span>
      </div>
    `);
  }
  document.getElementById("weekly-calendar").innerHTML = calHtml.join("");

  document.getElementById("stats-grid").innerHTML = `
    <div class="stat-box"><div class="stat-box-ico">🔥</div><div><strong>${user.streak}</strong><span>Días activos</span></div></div>
    <div class="stat-box"><div class="stat-box-ico">⭐</div><div><strong>${user.points} XP</strong><span>Puntos totales</span></div></div>
    <div class="stat-box"><div class="stat-box-ico">🗺️</div><div><strong>${user.completedLessons.length}</strong><span>Lecciones listas</span></div></div>
    <div class="stat-box"><div class="stat-box-ico">📖</div><div><strong>${user.journal.length}</strong><span>Entradas diario</span></div></div>
  `;

  document.getElementById("universes-progress-list").innerHTML = APP_CONFIG.universes.map(u => {
    const done = u.lessons.filter(l => user.completedLessons.includes(l.id)).length;
    const pct = Math.round((done / u.lessons.length) * 100);
    return `
      <div style="margin-bottom:12px;">
        <div class="row-between" style="font-size:13px; font-weight:800; margin-bottom:4px;">
          <span>${escapeHtml(u.name)}</span>
          <span>${done}/${u.lessons.length} (${pct}%)</span>
        </div>
        <div class="duo-bar-track"><div class="duo-bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");

  document.getElementById("badges-grid").innerHTML = APP_CONFIG.badges.map(b => {
    const unlocked = user.unlockedBadges.includes(b.id);
    return `
      <div class="badge-card ${unlocked ? 'unlocked' : ''}">
        <div class="badge-ico">${b.icon}</div>
        <strong>${escapeHtml(b.title)}</strong>
        <small>${escapeHtml(b.desc)}</small>
      </div>
    `;
  }).join("");
}

/* PANEL DERECHO DE ESCRITORIO */
function renderRightbar(user, lvl) {
  document.getElementById("rightbar-level-fill").style.width = lvl.pct + "%";
  document.getElementById("rightbar-level-text").textContent = lvl.isMax
    ? "¡Maestro del Bienestar! 🌟"
    : `${user.points} / ${lvl.nextPoints} XP para ${lvl.nextName}`;

  const questsHtml = dynamicContent.missions.slice(0, 3).map(m => {
    const done = user.completedMissions.includes(m.id);
    return `
      <div style="margin-bottom:10px;">
        <div class="row-between" style="font-size:12px; font-weight:800; margin-bottom:4px;">
          <span>${escapeHtml(m.title)}</span>
          <span>${done ? '✓' : `+${m.pts} XP`}</span>
        </div>
        <div class="duo-bar-track" style="height:10px;">
          <div class="duo-bar-fill" style="width:${done ? 100 : 15}%"></div>
        </div>
      </div>
    `;
  }).join("");
  document.getElementById("rightbar-quests-list").innerHTML = questsHtml;

  const tipIdx = (new Date().getDate() + user.points) % APP_CONFIG.soliTips.length;
  document.getElementById("rightbar-soli-tip").textContent = APP_CONFIG.soliTips[tipIdx];
}

/* PANEL ADMINISTRADOR */
function renderAdminPanel() {
  document.getElementById("admin-missions-manage").innerHTML = dynamicContent.missions.map(m => `
    <div class="mission-item" style="padding:10px 12px;">
      <div style="font-size:13px;"><strong>${escapeHtml(m.title)}</strong> (+${m.pts} XP)</div>
      <button type="button" class="tag" style="border:none; cursor:pointer; background:#FEE2E2; color:#B91C1C;" onclick="adminDeleteMission('${m.id}')">Eliminar</button>
    </div>
  `).join("");

  document.getElementById("admin-resources-manage").innerHTML = dynamicContent.resources.map(r => `
    <div class="mission-item" style="padding:10px 12px;">
      <div style="font-size:13px;"><strong>[${escapeHtml(r.category)}]</strong> ${escapeHtml(r.title)}</div>
      <button type="button" class="tag" style="border:none; cursor:pointer; background:#FEE2E2; color:#B91C1C;" onclick="adminDeleteResource('${r.id}')">Eliminar</button>
    </div>
  `).join("");

  document.getElementById("admin-users-table").innerHTML = usersDB.map(u => `
    <div class="mission-item" style="padding:10px 12px;">
      <div>
        <strong style="font-size:13px;">${escapeHtml(u.name)}</strong>
        <div style="font-size:11px; color:var(--ink-muted);">${escapeHtml(u.email)}</div>
      </div>
      <span class="tag">⭐ ${u.points} XP • 📖 ${u.journal.length}</span>
    </div>
  `).join("");
}

function adminUpdateQuote() {
  const input = document.getElementById("admin-new-quote");
  const val = input.value.trim();
  if (!val) return;
  dynamicContent.quote = val;
  saveDynamicContent(dynamicContent);
  input.value = "";
  playSound("correct");
  showToast("✨ Frase del día actualizada");
  refreshUI();
}

function adminAddMission() {
  const title = document.getElementById("admin-m-title").value.trim();
  const desc = document.getElementById("admin-m-desc").value.trim();
  const time = document.getElementById("admin-m-time").value.trim() || "5 min";
  const pts = parseInt(document.getElementById("admin-m-pts").value, 10) || 20;
  if (!title || !desc) return showToast("Completa título y descripción de la misión.");

  dynamicContent.missions.push({ id: "m_" + Date.now(), title, desc, time, pts });
  saveDynamicContent(dynamicContent);
  document.getElementById("admin-m-title").value = "";
  document.getElementById("admin-m-desc").value = "";
  document.getElementById("admin-m-time").value = "";
  playSound("correct");
  showToast("🎯 Misión agregada a Mi Día");
  refreshUI();
}

function adminDeleteMission(id) {
  dynamicContent.missions = dynamicContent.missions.filter(m => m.id !== id);
  saveDynamicContent(dynamicContent);
  refreshUI();
}

function adminAddResource() {
  const category = document.getElementById("admin-res-cat").value;
  const title = document.getElementById("admin-res-title").value.trim();
  const desc = document.getElementById("admin-res-desc").value.trim();
  const url = document.getElementById("admin-res-url").value.trim();
  if (!title || !desc) return showToast("Completa título y descripción del recurso.");

  dynamicContent.resources.unshift({ id: "r_" + Date.now(), category, title, desc, url });
  saveDynamicContent(dynamicContent);
  document.getElementById("admin-res-title").value = "";
  document.getElementById("admin-res-desc").value = "";
  document.getElementById("admin-res-url").value = "";
  playSound("correct");
  showToast("📚 Recurso publicado en Biblioteca");
  refreshUI();
}

function adminDeleteResource(id) {
  dynamicContent.resources = dynamicContent.resources.filter(r => r.id !== id);
  saveDynamicContent(dynamicContent);
  refreshUI();
}

function adminAddOracleCard() {
  const input = document.getElementById("admin-oracle-text");
  const val = input.value.trim();
  if (!val) return;
  dynamicContent.oracleCards.push(val);
  saveDynamicContent(dynamicContent);
  input.value = "";
  playSound("correct");
  showToast("🔮 Carta añadida al Oráculo");
}

function adminResetDemo() {
  if (!confirm("¿Restablecer los contenidos y usuarios de demostración?")) return;
  safeStore.remove(CONTENT_KEY);
  safeStore.remove(STORAGE_KEY);
  dynamicContent = loadDynamicContent();
  usersDB = loadUsersDB();
  logoutUser();
  showToast("♻️ Demo restablecida");
}

/* NAVEGACIÓN ENTRE PESTAÑAS */
function switchTab(viewName) {
  ["hoy", "universos", "diario", "biblioteca", "progreso", "admin"].forEach(v => {
    document.getElementById("view-" + v).classList.add("hidden");
  });
  document.getElementById("view-" + viewName).classList.remove("hidden");

  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  playSound("click");
}

/* INICIALIZACIÓN */
const authSoliEl = document.getElementById("auth-soli");
if (authSoliEl) authSoliEl.innerHTML = getSoliSVG("happy");
document.getElementById("profile-soli").innerHTML = getSoliSVG("happy");
document.getElementById("rightbar-soli").innerHTML = getSoliSVG("happy");

applyBrandLogos();

if (currentUserId && getCurrentUser()) {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("main-app").classList.remove("hidden");
  refreshUI();
}
