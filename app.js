/* ==========================================================================
   YO VIVO EN GRATITUD — APP PRINCIPAL (SVG ANIMADOS, SONIDOS, DORADAS Y REPASO)
   ========================================================================== */

let selectedCapsuleId = null;
let activeContext = null; // { path, capsule, lesson }
let lessonSteps = [];   // array de pasos (incluye repasos si hubo errores)
let stepIndex = 0;
let lessonStartTime = 0;
let stepState = {};
let selectedQuickMood = null;
let breathInterval = null;
let breathingRunning = false;
let audioCtx = null;

/* ==========================================================================
   DIBUJOS ANIMADOS SVG (CARICATURA / PERSONAJE)
   ========================================================================== */

function renderCartoonSvg(variant = 'sprout', size = 44) {
  if (variant === 'hero') {
    return `
      <svg class="cartoon-float" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="54" r="34" fill="#E8F5EC" stroke="#4E9A68" stroke-width="4"/>
        <path d="M50 20 C46 8, 30 8, 30 20 C40 20, 46 20, 50 20 Z" fill="#68B984" stroke="#38774E" stroke-width="3"/>
        <path d="M50 20 C54 6, 72 8, 70 22 C60 22, 54 20, 50 20 Z" fill="#4E9A68" stroke="#38774E" stroke-width="3"/>
        <circle cx="38" cy="52" r="5" fill="#2D3134"/>
        <circle cx="62" cy="52" r="5" fill="#2D3134"/>
        <circle cx="36.5" cy="50.5" r="1.8" fill="#FFF"/>
        <circle cx="60.5" cy="50.5" r="1.8" fill="#FFF"/>
        <circle cx="31" cy="60" r="5" fill="#F6B8AE" opacity="0.75"/>
        <circle cx="69" cy="60" r="5" fill="#F6B8AE" opacity="0.75"/>
        <path d="M40 63 Q50 72 60 63" stroke="#2D3134" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      </svg>
    `;
  }
  return `
    <svg class="cartoon-float" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="55" r="32" fill="#FFF7DC" stroke="#E08E26" stroke-width="4"/>
      <path d="M50 23 C45 10, 28 11, 30 24 C40 24, 46 23, 50 23 Z" fill="#68B984" stroke="#38774E" stroke-width="3"/>
      <path d="M50 23 C55 9, 73 11, 70 25 C60 25, 54 23, 50 23 Z" fill="#4E9A68" stroke="#38774E" stroke-width="3"/>
      <circle cx="39" cy="53" r="4.5" fill="#2D3134"/>
      <circle cx="61" cy="53" r="4.5" fill="#2D3134"/>
      <path d="M41 64 Q50 71 59 64" stroke="#2D3134" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>
  `;
}

/* ==========================================================================
   MOTOR DE SONIDOS SUAVES (WEB AUDIO API)
   ========================================================================== */

function ensureAudioCtx() {
  if (!state.soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSound(type) {
  const ctx = ensureAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'tap') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.start(now);
    osc.stop(now + 0.09);
  } else if (type === 'chime') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.setValueAtTime(783.99, now + 0.09); // G5
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.start(now);
    osc.stop(now + 0.24);
  } else if (type === 'gentle_miss') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(310, now);
    osc.frequency.linearRampToValueAtTime(255, now + 0.18);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.22);
  } else if (type === 'success' || type === 'gold') {
    const notes = type === 'gold' ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      o.type = 'triangle';
      const t0 = now + idx * 0.09;
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.11, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
      o.start(t0);
      o.stop(t0 + 0.28);
    });
  }
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  updateSoundButton();
  if (state.soundEnabled) playSound('chime');
}

function updateSoundButton() {
  const icon = document.getElementById('soundIcon');
  if (icon) icon.textContent = state.soundEnabled ? '🔊' : '🔇';
}

/* ==========================================================================
   INICIALIZACIÓN Y NAVEGACIÓN
   ========================================================================== */

function init() {
  state.telemetry.sessionsStarted += 1;
  saveState();

  const brandEl = document.getElementById('brandCartoon');
  if (brandEl) brandEl.innerHTML = renderCartoonSvg('sprout', 36);

  const welcomeEl = document.getElementById('welcomeCartoon');
  if (welcomeEl) welcomeEl.innerHTML = renderCartoonSvg('hero', 84);

  updateSoundButton();

  if (!state.welcomed) {
    openModal('welcomeModal');
  }

  renderAll();
  renderQuickMoodGrid();
}

function acceptWelcome() {
  playSound('chime');
  state.welcomed = true;
  saveState();
  closeModal('welcomeModal');
}

function switchView(viewName) {
  playSound('tap');
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');

  document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'units') renderPathsOverview();
  if (viewName === 'journal') renderJournalAndTelemetry();
}

function openModal(id) {
  playSound('tap');
  if (id === 'calmModal') {
    state.telemetry.calmModalOpenedCount += 1;
    saveState();
  }
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

/* ==========================================================================
   CÁPSULAS (5 LECCIONES POR CÁPSULA → CÁPSULA DORADA) Y CAMINOS
   ========================================================================== */

function getAllCapsulesFlat() {
  return PATH_DEFINITIONS.flatMap(p =>
    p.capsules.map(c => ({ ...c, pathId: p.id, pathTitle: p.title, colorMain: p.colorMain, colorDark: p.colorDark }))
  );
}

function isPathUnlocked(pathId) {
  if (pathId === 1) return true;
  const prevPath = PATH_DEFINITIONS.find(p => p.id === pathId - 1);
  if (!prevPath) return true;
  return prevPath.capsules.every(c => state.goldCapsules.includes(c.id));
}

function isCapsuleUnlocked(capsule, pathId) {
  if (!isPathUnlocked(pathId)) return false;
  const flat = getAllCapsulesFlat();
  const idx = flat.findIndex(c => c.id === capsule.id);
  if (idx === 0) return true;
  const prevCap = flat[idx - 1];
  return state.goldCapsules.includes(prevCap.id);
}

function getCapsuleCompletedLessonsCount(capsule) {
  return capsule.lessons.filter(l => state.completedLessons.includes(l.id)).length;
}

function isCapsuleGold(capsule) {
  return state.goldCapsules.includes(capsule.id) || getCapsuleCompletedLessonsCount(capsule) >= capsule.lessons.length;
}

function getNextLessonInCapsule(capsule) {
  return capsule.lessons.find(l => !state.completedLessons.includes(l.id)) || capsule.lessons[0];
}

/* ==========================================================================
   RENDERIZADO DEL CAMINO DE CÁPSULAS
   ========================================================================== */

function renderAll() {
  const pathObj = PATH_DEFINITIONS.find(p => p.id === state.selectedPathId) || PATH_DEFINITIONS[0];
  document.documentElement.style.setProperty('--unit-main', pathObj.colorMain);
  document.documentElement.style.setProperty('--unit-dark', pathObj.colorDark);
  document.documentElement.style.setProperty('--unit-light', pathObj.colorLight);

  const totalCapsules = getAllCapsulesFlat().length;
  const goldCount = PATH_DEFINITIONS.reduce((acc, p) => acc + p.capsules.filter(c => isCapsuleGold(c)).length, 0);

  document.getElementById('topUnitBadge').textContent = `${pathObj.code}`;
  document.getElementById('topGoldCount').textContent = `${goldCount}`;
  document.getElementById('topCePoints').textContent = `${state.cePoints} CE`;

  const weekCount = getLast7DaysPracticeCount();
  document.getElementById('topStreakCount').textContent = `${weekCount}/7d`;

  document.getElementById('bannerKicker').textContent = `CAMINO ${pathObj.id} DE ${PATH_DEFINITIONS.length} · EL PODER DE LA GRATITUD`;
  document.getElementById('bannerTitle').textContent = pathObj.title;
  document.getElementById('bannerSub').textContent = `${pathObj.capsules.length} cápsulas · 5 lecciones por cápsula → Cápsula Dorada`;

  const pathEl = document.getElementById('duolingoPath');
  pathEl.innerHTML = '';

  const offsets = [0, -56, 56];
  let foundCurrent = false;

  pathObj.capsules.forEach((capsule, idx) => {
    const unlocked = isCapsuleUnlocked(capsule, pathObj.id);
    const gold = isCapsuleGold(capsule);
    const doneCount = getCapsuleCompletedLessonsCount(capsule);
    const totalInCap = capsule.lessons.length;

    let status = 'locked';
    if (gold) status = 'gold';
    else if (unlocked && !foundCurrent) {
      status = 'current';
      foundCurrent = true;
    } else if (unlocked) {
      status = 'unlocked';
    }

    const offset = offsets[idx % offsets.length];
    const wrapper = document.createElement('div');
    wrapper.className = 'path-node-wrapper';
    wrapper.style.transform = `translateX(${offset}px)`;

    if (status === 'current') {
      const bubble = document.createElement('div');
      bubble.className = 'start-bubble';
      bubble.textContent = 'EMPEZAR';
      wrapper.appendChild(bubble);
    }

    const ring = document.createElement('div');
    ring.className = `node-ring ${status === 'current' ? 'current' : ''} ${gold ? 'gold-ring' : ''}`;

    const btn = document.createElement('button');
    btn.className = `node-btn ${gold ? 'gold' : unlocked ? 'unlocked' : 'locked'}`;
    btn.innerHTML = `<span>${!unlocked ? '🔒' : gold ? '👑' : capsule.icon}</span>`;
    if (gold) {
      btn.innerHTML += `<span class="node-crown-badge">DORADA</span>`;
    }

    btn.onclick = (e) => {
      e.stopPropagation();
      playSound('tap');
      selectedCapsuleId = (selectedCapsuleId === capsule.id) ? null : capsule.id;
      renderAll();
    };

    ring.appendChild(btn);
    wrapper.appendChild(ring);

    const sublbl = document.createElement('div');
    sublbl.className = 'node-sublabel';
    sublbl.textContent = capsule.title;
    wrapper.appendChild(sublbl);

    const progTag = document.createElement('div');
    progTag.className = `node-mini-progress ${gold ? 'is-gold' : ''}`;
    progTag.textContent = gold ? `👑 Dorada (${doneCount}/${totalInCap})` : `${doneCount}/${totalInCap} lecciones`;
    wrapper.appendChild(progTag);

    if (selectedCapsuleId === capsule.id) {
      const pop = document.createElement('div');
      pop.className = 'node-popover';
      pop.style.transform = `translateX(${-offset * 0.45}px)`;

      if (!unlocked) {
        pop.innerHTML = `
          <div class="popover-title">${capsule.title}</div>
          <div class="popover-meta">Completa las 5 lecciones de la cápsula anterior para obtener su Cápsula Dorada y desbloquear esta.</div>
          <button class="btn-3d" disabled>Bloqueada por ahora</button>
        `;
      } else {
        const nextLesson = getNextLessonInCapsule(capsule);
        pop.innerHTML = `
          <div class="popover-title">${gold ? '👑 ' : ''}${capsule.title}</div>
          <div class="popover-meta">${capsule.subtitle} · ${doneCount}/${totalInCap} completadas</div>
          <div class="lesson-chip-list">
            ${capsule.lessons.map((l, lIdx) => {
              const isDone = state.completedLessons.includes(l.id);
              const prevDone = lIdx === 0 || state.completedLessons.includes(capsule.lessons[lIdx - 1].id);
              const canOpen = isDone || prevDone || gold;
              return `
                <button class="lesson-item-btn ${isDone ? 'done' : ''}" ${canOpen ? '' : 'disabled'}
                  onclick="startLesson('${pathObj.id}', '${capsule.id}', '${l.id}')">
                  <span>${lIdx + 1}. ${l.title}</span>
                  <span>${isDone ? '👑' : canOpen ? '▶' : '🔒'}</span>
                </button>
              `;
            }).join('')}
          </div>
          <button class="btn-3d ${gold ? 'gold' : ''}" onclick="startLesson('${pathObj.id}', '${capsule.id}', '${nextLesson.id}')">
            ${gold ? 'Repasar Cápsula Dorada' : `Continuar (${nextLesson.id})`}
          </button>
        `;
      }
      wrapper.appendChild(pop);
    }

    pathEl.appendChild(wrapper);

    if (idx === 1) {
      const mascot = document.createElement('div');
      mascot.className = 'mascot-card';
      mascot.innerHTML = `
        <div>${renderCartoonSvg('sprout', 56)}</div>
        <div class="mascot-text">${pathObj.mascotMsg}</div>
      `;
      pathEl.appendChild(mascot);
    }
  });

  const allCapsGold = pathObj.capsules.every(c => isCapsuleGold(c));
  const nextPathBtnWrap = document.createElement('div');
  nextPathBtnWrap.className = 'path-node-wrapper';
  nextPathBtnWrap.innerHTML = `
    <button class="btn-3d ${allCapsGold ? 'gold' : 'secondary'}" style="max-width:300px;"
      onclick="handleNextPathClick(${pathObj.id}, ${allCapsGold})">
      ${pathObj.id < PATH_DEFINITIONS.length
        ? (allCapsGold ? `👑 Ir al Camino ${pathObj.id + 1}` : `Completa las 3 cápsulas doradas para el Camino ${pathObj.id + 1}`)
        : '👑 Camino Final · 105 Lecciones'}
    </button>
  `;
  pathEl.appendChild(nextPathBtnWrap);

  renderRightRail(pathObj, goldCount, totalCapsules);
}

function handleNextPathClick(currentPathId, allCapsGold) {
  if (currentPathId >= PATH_DEFINITIONS.length) {
    playSound('gold');
    alert('👑 ¡Estás en el último camino de Yo Vivo en Gratitud (105 lecciones)!');
    return;
  }
  if (!allCapsGold) {
    playSound('gentle_miss');
    alert('Completa las 5 lecciones de cada cápsula de este camino para hacerlas Doradas y avanzar al siguiente.');
    return;
  }
  playSound('success');
  state.selectedPathId = currentPathId + 1;
  selectedCapsuleId = null;
  saveState();
  renderAll();
}

function renderRightRail(pathObj, goldCount, totalCapsules) {
  const weekCount = getLast7DaysPracticeCount();
  document.getElementById('railWeekGoal').textContent = `Meta: ${weekCount}/7d`;

  const daysLabels = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const container = document.getElementById('weekDotsContainer');
  container.innerHTML = '';

  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const dayIdx = (d.getDay() + 6) % 7;
    const isPracticed = state.practicedDates.includes(iso);
    const isRest = state.restDates.includes(iso);

    const el = document.createElement('div');
    el.className = `day-dot ${isPracticed ? 'done' : isRest ? 'rest' : ''}`;
    el.innerHTML = `<div>${daysLabels[dayIdx]}</div><div style="margin-top:2px;">${isPracticed ? '🌿' : isRest ? '🌙' : '·'}</div>`;
    container.appendChild(el);
  }

  const pct = Math.round((goldCount / totalCapsules) * 100);
  document.getElementById('railGoldProgressText').textContent = `${goldCount} / ${totalCapsules}`;
  document.getElementById('railGoldProgressBar').style.width = `${pct}%`;
}

function openUnitGuide() {
  playSound('tap');
  const pathObj = PATH_DEFINITIONS.find(p => p.id === state.selectedPathId) || PATH_DEFINITIONS[0];
  document.getElementById('guideKicker').textContent = `GUÍA · CAMINO ${pathObj.id}`;
  document.getElementById('guideTitle').textContent = pathObj.title;
  document.getElementById('guideDesc').textContent = pathObj.guideIntro;
  document.getElementById('guideTips').innerHTML = pathObj.guideBullets.map(b => `<div style="margin-bottom:6px;">${b}</div>`).join('');
  openModal('guideModal');
}

/* ==========================================================================
   VISTA DE CAMINOS
   ========================================================================== */

function renderPathsOverview() {
  const list = document.getElementById('unitsOverviewList');
  list.innerHTML = '';

  PATH_DEFINITIONS.forEach(p => {
    const unlocked = isPathUnlocked(p.id);
    const goldCaps = p.capsules.filter(c => isCapsuleGold(c)).length;
    const totalLessons = p.capsules.reduce((a, c) => a + c.lessons.length, 0);
    const doneLessons = p.capsules.reduce((a, c) => a + getCapsuleCompletedLessonsCount(c), 0);

    const card = document.createElement('div');
    card.className = `unit-card-overview ${unlocked ? '' : 'locked'}`;
    card.innerHTML = `
      <div>
        <div style="font-size:0.75rem; font-weight:900; text-transform:uppercase; color:${p.colorDark};">
          Camino ${p.id} · 👑 ${goldCaps}/${p.capsules.length} doradas · ${doneLessons}/${totalLessons} lecciones
        </div>
        <div style="font-weight:900; font-size:1.1rem; margin:2px 0;">${p.title}</div>
        <div style="font-size:0.85rem; color:var(--text-muted); font-weight:600;">${p.subtitle}</div>
      </div>
      <button class="btn-3d" style="width:auto; padding:10px 16px; background:${unlocked ? p.colorMain : '#D5D0C8'}; box-shadow:0 4px 0 ${unlocked ? p.colorDark : '#B5B0A8'};"
        ${unlocked ? '' : 'disabled'}
        onclick="selectPathAndGo(${p.id})">
        ${unlocked ? (state.selectedPathId === p.id ? 'Activo' : 'Abrir') : '🔒'}
      </button>
    `;
    list.appendChild(card);
  });
}

function selectPathAndGo(pathId) {
  playSound('chime');
  state.selectedPathId = pathId;
  selectedCapsuleId = null;
  saveState();
  renderAll();
  switchView('learn');
}

/* ==========================================================================
   REPRODUCTOR DE LECCIÓN / TALLER CON REPASO AUTOMÁTICO AL EQUIVOCARSE
   ========================================================================== */

function startLesson(pathId, capsuleId, lessonId) {
  const pathObj = PATH_DEFINITIONS.find(p => p.id === Number(pathId));
  const capsule = pathObj?.capsules.find(c => c.id === capsuleId);
  const lesson = capsule?.lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  playSound('chime');
  selectedCapsuleId = null;
  activeContext = { path: pathObj, capsule, lesson };
  lessonStartTime = Date.now();
  stepIndex = 0;

  stepState = {
    mood: null,
    matchedPairs: [],
    selectedLeft: null,
    selectedRight: null,
    matchMistakeAdded: false,
    scenarioChoice: null,
    scenarioMistakeAdded: false,
    gratitudeText: '',
    reviewDoneMap: {}
  };

  // Pasos base: 0=Mood, 1=Match, 2=Scenario, 3=Gratitude, 4=Summary
  lessonSteps = ['mood', 'match', 'scenario', 'gratitude', 'summary'];

  document.getElementById('lessonOverlay').classList.add('open');
  renderLessonStep();
}

function queueReviewStep(reviewKey) {
  // Inserta el paso de repaso antes del resumen ('summary') si aún no está en cola
  const summaryIdx = lessonSteps.indexOf('summary');
  if (!lessonSteps.includes(reviewKey) && summaryIdx !== -1) {
    lessonSteps.splice(summaryIdx, 0, reviewKey);
  }
}

function closeLesson() {
  playSound('tap');
  document.getElementById('lessonOverlay').classList.remove('open');
  activeContext = null;
  renderAll();
}

function renderLessonStep() {
  if (!activeContext) return;
  const { lesson } = activeContext;
  const currentType = lessonSteps[stepIndex];

  const body = document.getElementById('lessonBody');
  const footer = document.getElementById('lessonFooter');
  const insightBox = document.getElementById('insightContainer');
  const nextBtn = document.getElementById('lessonPrimaryBtn');
  const progress = document.getElementById('lessonProgressFill');
  const counter = document.getElementById('lessonStepCounter');

  footer.className = 'lesson-footer';
  insightBox.style.display = 'none';
  progress.style.width = `${((stepIndex + 1) / lessonSteps.length) * 100}%`;
  counter.textContent = `${stepIndex + 1}/${lessonSteps.length}`;

  const isReview = currentType.startsWith('review_');

  if (currentType === 'mood') {
    nextBtn.textContent = 'Continuar';
    nextBtn.disabled = !stepState.mood;

    body.innerHTML = `
      <div class="step-kicker">${lesson.id} · ${lesson.kind}: ${lesson.title}</div>
      <div class="step-question">¿Cómo llegas a este taller o lección hoy?</div>
      <div class="mood-grid">
        ${MOOD_OPTIONS.map(m => `
          <button class="choice-card ${stepState.mood?.id === m.id ? 'selected' : ''}" onclick="selectLessonMood('${m.id}')">
            <span style="font-size:1.5rem;">${m.emoji}</span>
            <span>${m.label}</span>
          </button>
        `).join('')}
      </div>
    `;

    if (stepState.mood) {
      footer.classList.add('insight-active');
      insightBox.style.display = 'block';
      document.getElementById('insightTitle').textContent = '🌿 Validación sin juicio';
      document.getElementById('insightText').textContent = stepState.mood.reply;
    }
  } else if (currentType === 'match' || currentType === 'review_match') {
    const allMatched = stepState.matchedPairs.length === lesson.pairs.length;
    nextBtn.textContent = 'Continuar';
    nextBtn.disabled = !allMatched;

    const shuffledRight = [...lesson.pairs]
      .map((p, i) => ({ text: p.right, idx: i }))
      .sort((a, b) => a.text.localeCompare(b.text));

    body.innerHTML = `
      ${isReview ? `<div class="review-pill">🔁 Repaso de práctica · Afina esta relación</div>` : ''}
      <div class="step-kicker">${isReview ? 'Repaso guiado' : 'Ejercicio práctico'} · Conexión de ideas</div>
      <div class="step-question">${lesson.matchIntro}</div>
      <div class="match-columns">
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${lesson.pairs.map((p, idx) => {
            const isMatched = stepState.matchedPairs.includes(idx);
            const isSel = stepState.selectedLeft === idx;
            return `
              <button id="left-${idx}" class="choice-card ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}"
                onclick="pickMatchSide('left', ${idx})">
                <span>${p.left}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${shuffledRight.map(item => {
            const isMatched = stepState.matchedPairs.includes(item.idx);
            const isSel = stepState.selectedRight === item.idx;
            return `
              <button id="right-${item.idx}" class="choice-card ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}"
                onclick="pickMatchSide('right', ${item.idx})">
                <span>${item.text}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    if (allMatched) {
      footer.classList.add('insight-active');
      insightBox.style.display = 'block';
      document.getElementById('insightTitle').textContent = '💡 Insight de Gratitud';
      document.getElementById('insightText').textContent = lesson.matchInsight;
    }
  } else if (currentType === 'scenario' || currentType === 'review_scenario') {
    const chosenIdx = isReview ? (stepState.reviewDoneMap[currentType] ?? null) : stepState.scenarioChoice;
    nextBtn.textContent = 'Continuar';
    nextBtn.disabled = chosenIdx === null;

    body.innerHTML = `
      ${isReview ? `<div class="review-pill">🔁 Repaso de escenario · Practiquémoslo de nuevo</div>` : ''}
      <div class="step-kicker">${isReview ? 'Repaso de situación' : 'Escenario cotidiano'}</div>
      <div class="scenario-box">
        <div>${renderCartoonSvg('sprout', 52)}</div>
        <div>${lesson.scenario}</div>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${lesson.options.map((opt, idx) => `
          <button class="choice-card ${chosenIdx === idx ? 'selected' : ''}" onclick="selectScenarioOption(${idx}, '${currentType}')">
            <span style="font-weight:900; color:var(--unit-dark);">${String.fromCharCode(65 + idx)}.</span>
            <span>${opt.text}</span>
          </button>
        `).join('')}
      </div>
    `;

    if (chosenIdx !== null) {
      const chosen = lesson.options[chosenIdx];
      footer.classList.add(chosen.adaptive ? 'insight-active' : 'gentle-active');
      insightBox.style.display = 'block';
      document.getElementById('insightTitle').textContent = chosen.adaptive
        ? '✨ Respuesta reguladora'
        : '🔁 Mirada orientadora (se añadirá al repaso)';
      document.getElementById('insightText').textContent = chosen.feedback;
    }
  } else if (currentType === 'gratitude') {
    const moodLabel = stepState.mood ? stepState.mood.label.toLowerCase() : 'lo que traje hoy';
    nextBtn.textContent = 'Guardar y continuar';
    nextBtn.disabled = stepState.gratitudeText.trim().length < 3;

    body.innerHTML = `
      <div class="step-kicker">Ancla de gratitud situada</div>
      <div class="step-question">Completa este ancla con un detalle real de tu día:</div>
      <div class="gratitude-builder">
        <div class="gratitude-prompt">
          "Aunque hoy sentí <span class="highlight-chip">${moodLabel}</span>, agradezco que..."
        </div>
        <textarea id="lessonGratitudeInput" class="text-input-area"
          placeholder="Ej. Tomarme 5 minutos con mi café en silencio, o que alguien me preguntó cómo estaba..."
          oninput="updateLessonGratitude(this.value)">${stepState.gratitudeText}</textarea>
        <div style="font-size:0.8rem; font-weight:800; color:var(--text-muted); margin-bottom:8px;">
          Sugerencias rápidas (toca para usar):
        </div>
        <div class="chips-row">
          ${lesson.gratitudeSuggestions.map(s => `
            <button class="suggestion-chip" onclick="applyGratitudeSuggestion('${s}')">+ ${s}</button>
          `).join('')}
        </div>
      </div>
    `;
  } else if (currentType === 'summary') {
    const alreadyDone = state.completedLessons.includes(lesson.id);
    const earnedCe = alreadyDone ? 5 : lesson.ce;
    const capNowGold = isCapsuleGold(activeContext.capsule);
    nextBtn.textContent = 'Volver al camino';
    nextBtn.disabled = false;

    body.innerHTML = `
      <div style="text-align:center; padding:10px 0;">
        <div style="display:flex; justify-content:center; margin-bottom:8px;">${renderCartoonSvg('hero', 78)}</div>
        <div class="step-kicker">${capNowGold ? '👑 ¡CÁPSULA DORADA ACTIVA!' : `Lección ${lesson.id} completada`}</div>
        <h2 style="font-size:1.55rem; font-weight:900; margin-bottom:8px;">+${earnedCe} Puntos de Claridad Emocional</h2>
        <p style="color:var(--text-muted); font-weight:600; max-width:440px; margin:0 auto 16px;">
          ${capNowGold
            ? `Completaste las 5 lecciones de "${activeContext.capsule.title}". ¡Ya brilla como Cápsula Dorada!`
            : 'Cada lección suma hacia tu Cápsula Dorada (5 lecciones por cápsula).'}
        </p>

        <div class="side-card" style="text-align:left; background:var(--u1-light); border-color:#B4DCC1;">
          <div style="font-weight:900; color:var(--u1-dark); margin-bottom:4px;">🌉 Puente hacia tu día real:</div>
          <div style="font-size:0.94rem; font-weight:700;">${lesson.bridgeAction}</div>
        </div>
      </div>
    `;
  }
}

function selectLessonMood(moodId) {
  playSound('tap');
  stepState.mood = MOOD_OPTIONS.find(m => m.id === moodId);
  renderLessonStep();
}

function pickMatchSide(side, idx) {
  if (side === 'left') stepState.selectedLeft = idx;
  if (side === 'right') stepState.selectedRight = idx;

  if (stepState.selectedLeft !== null && stepState.selectedRight !== null) {
    if (stepState.selectedLeft === stepState.selectedRight) {
      playSound('chime');
      stepState.matchedPairs.push(stepState.selectedLeft);
      stepState.selectedLeft = null;
      stepState.selectedRight = null;
    } else {
      playSound('gentle_miss');
      if (!stepState.matchMistakeAdded) {
        stepState.matchMistakeAdded = true;
        queueReviewStep('review_match');
      }
      const lEl = document.getElementById(`left-${stepState.selectedLeft}`);
      const rEl = document.getElementById(`right-${stepState.selectedRight}`);
      if (lEl) lEl.classList.add('wrong-shake');
      if (rEl) rEl.classList.add('wrong-shake');
      setTimeout(() => {
        stepState.selectedLeft = null;
        stepState.selectedRight = null;
        renderLessonStep();
      }, 380);
      return;
    }
  } else {
    playSound('tap');
  }
  renderLessonStep();
}

function selectScenarioOption(idx, currentType) {
  const { lesson } = activeContext;
  const opt = lesson.options[idx];

  if (currentType.startsWith('review_')) {
    stepState.reviewDoneMap[currentType] = idx;
    state.telemetry.reviewsCompletedCount += 1;
    saveState();
  } else {
    stepState.scenarioChoice = idx;
    if (!opt.adaptive && !stepState.scenarioMistakeAdded) {
      stepState.scenarioMistakeAdded = true;
      queueReviewStep('review_scenario');
    }
  }

  playSound(opt.adaptive ? 'chime' : 'gentle_miss');
  renderLessonStep();
}

function updateLessonGratitude(val) {
  stepState.gratitudeText = val;
  document.getElementById('lessonPrimaryBtn').disabled = val.trim().length < 3;
}

function applyGratitudeSuggestion(text) {
  playSound('tap');
  stepState.gratitudeText = text;
  renderLessonStep();
}

function handleLessonNext() {
  const currentType = lessonSteps[stepIndex];

  if (currentType === 'gratitude') {
    finalizeLessonPersistence();
    stepIndex += 1;
    renderLessonStep();
    return;
  }

  if (currentType === 'summary') {
    closeLesson();
    return;
  }

  if (stepIndex < lessonSteps.length - 1) {
    playSound('chime');
    stepIndex += 1;
    renderLessonStep();
  }
}

function finalizeLessonPersistence() {
  const { path, capsule, lesson } = activeContext;
  const alreadyDone = state.completedLessons.includes(lesson.id);
  const earnedCe = alreadyDone ? 5 : lesson.ce;
  const elapsedSec = Math.max(15, Math.round((Date.now() - lessonStartTime) / 1000));

  if (!alreadyDone) {
    state.completedLessons.push(lesson.id);
  }

  const allInCapsuleDone = capsule.lessons.every(l => state.completedLessons.includes(l.id));
  const becameGoldNow = allInCapsuleDone && !state.goldCapsules.includes(capsule.id);

  if (becameGoldNow) {
    state.goldCapsules.push(capsule.id);
    playSound('gold');
  } else {
    playSound('success');
  }

  state.cePoints += earnedCe;
  const iso = todayISO();
  if (!state.practicedDates.includes(iso)) {
    state.practicedDates.push(iso);
  }

  state.journal.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' }),
    type: `${path.code} · ${lesson.id}`,
    mood: stepState.mood ? `${stepState.mood.emoji} ${stepState.mood.label}` : 'Registrado',
    gratitude: stepState.gratitudeText.trim(),
    durationSec: elapsedSec
  });

  state.telemetry.lessonsCompletedCount += 1;
  state.telemetry.totalSecondsSpent += elapsedSec;

  saveState();
}

/* ==========================================================================
   CHECK-IN DE BOLSILLO (20 SEGUNDOS)
   ========================================================================== */

function renderQuickMoodGrid() {
  const grid = document.getElementById('quickMoodGrid');
  grid.innerHTML = MOOD_OPTIONS.map(m => `
    <button class="choice-card ${selectedQuickMood?.id === m.id ? 'selected' : ''}" onclick="selectQuickMood('${m.id}')">
      <span style="font-size:1.4rem;">${m.emoji}</span>
      <span>${m.label}</span>
    </button>
  `).join('');
}

function selectQuickMood(id) {
  playSound('tap');
  selectedQuickMood = MOOD_OPTIONS.find(m => m.id === id);
  renderQuickMoodGrid();
}

function fillQuickGratitude(text) {
  playSound('tap');
  document.getElementById('quickGratitudeInput').value = text;
}

function saveQuickCheckin() {
  const text = document.getElementById('quickGratitudeInput').value.trim();
  if (!selectedQuickMood || text.length < 3) {
    playSound('gentle_miss');
    alert('Elige primero cómo te sientes y escribe un detalle breve de gratitud.');
    return;
  }

  playSound('success');
  state.cePoints += 5;
  const iso = todayISO();
  if (!state.practicedDates.includes(iso)) state.practicedDates.push(iso);

  state.journal.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' }),
    type: 'Check-in rápido',
    mood: `${selectedQuickMood.emoji} ${selectedQuickMood.label}`,
    gratitude: text,
    durationSec: 20
  });

  state.telemetry.quickCheckinsCount += 1;
  state.telemetry.totalSecondsSpent += 20;
  saveState();

  selectedQuickMood = null;
  document.getElementById('quickGratitudeInput').value = '';
  renderQuickMoodGrid();
  renderAll();
  switchView('journal');
}

/* ==========================================================================
   BITÁCORA PRIVADA Y SERVICIO DE USO
   ========================================================================== */

function renderJournalAndTelemetry() {
  const t = state.telemetry;
  const mins = Math.max(1, Math.round(t.totalSecondsSpent / 60));
  const totalCapsules = getAllCapsulesFlat().length;

  document.getElementById('telemetryMetricsGrid').innerHTML = `
    <div class="metric-box">
      <div class="metric-val">${state.completedLessons.length} / 105</div>
      <div class="metric-lbl">Lecciones completadas</div>
    </div>
    <div class="metric-box">
      <div class="metric-val">${state.goldCapsules.length} / ${totalCapsules}</div>
      <div class="metric-lbl">Cápsulas Doradas</div>
    </div>
    <div class="metric-box">
      <div class="metric-val">${t.reviewsCompletedCount}</div>
      <div class="metric-lbl">Repasos realizados</div>
    </div>
    <div class="metric-box">
      <div class="metric-val">${mins} min</div>
      <div class="metric-lbl">Tiempo de presencia</div>
    </div>
  `;

  if (t.validationFeedback) {
    document.getElementById('valQ1').value = t.validationFeedback.q1;
    document.getElementById('valQ2').value = t.validationFeedback.q2;
    document.getElementById('valQ3').value = t.validationFeedback.q3;
  }

  const list = document.getElementById('journalEntriesList');
  if (state.journal.length === 0) {
    list.innerHTML = `
      <div class="journal-entry" style="color:var(--text-muted); font-weight:600;">
        Aún no hay entradas registradas. Completa tu primera lección en <strong>Camino</strong> o haz un <strong>Check-in</strong> rápido.
      </div>
    `;
    return;
  }

  list.innerHTML = state.journal.map(item => `
    <div class="journal-entry">
      <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">
        <span>${item.type} · ${item.mood}</span>
        <span>${item.date}</span>
      </div>
      <div style="font-weight:700; font-size:0.95rem;">"Agradezco que ${item.gratitude}"</div>
    </div>
  `).join('');
}

/* ==========================================================================
   MOTOR DE RESPIRACIÓN GUIADA 4-4-6 (CONTENCIÓN)
   ========================================================================== */

function toggleBreathing() {
  playSound('tap');
  if (breathingRunning) {
    stopBreathing();
    return;
  }
  breathingRunning = true;
  document.getElementById('breathToggleBtn').textContent = 'Detener';
  runBreathCycle();
}

function runBreathCycle() {
  if (!breathingRunning) return;
  const circle = document.getElementById('breathCircle');

  circle.className = 'breath-circle inhale';
  circle.textContent = 'Inhala suave (4s)';

  breathInterval = setTimeout(() => {
    if (!breathingRunning) return;
    circle.className = 'breath-circle hold';
    circle.textContent = 'Sostén (4s)';

    breathInterval = setTimeout(() => {
      if (!breathingRunning) return;
      circle.className = 'breath-circle exhale';
      circle.textContent = 'Exhala largo (6s)';

      breathInterval = setTimeout(() => {
        if (breathingRunning) runBreathCycle();
      }, 6000);
    }, 4000);
  }, 4000);
}

function stopBreathing() {
  breathingRunning = false;
  clearTimeout(breathInterval);
  const circle = document.getElementById('breathCircle');
  circle.className = 'breath-circle';
  circle.textContent = 'Toca iniciar';
  document.getElementById('breathToggleBtn').textContent = 'Iniciar respiración';
}

function stopBreathAndClose() {
  stopBreathing();
  closeModal('calmModal');
}

// Iniciar aplicación
init();
