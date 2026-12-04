/* ==========================================================================
   LÓGICA DE INTERFAZ, CAMINO ESTILO DUOLINGO, LECCIONES Y CONTENCIÓN
   ========================================================================== */

let selectedNodeId = null;
let activeLesson = null;
let lessonStepIndex = 0;
let lessonStartTime = 0;
let stepData = {};
let selectedQuickMood = null;
let breathInterval = null;
let breathingRunning = false;

/* ==========================================================================
   INICIALIZACIÓN Y NAVEGACIÓN
   ========================================================================== */

function init() {
  state.telemetry.sessionsStarted += 1;
  saveState();

  if (!state.welcomed) {
    openModal('welcomeModal');
  }

  renderAll();
  renderQuickMoodGrid();
}

function acceptWelcome() {
  state.welcomed = true;
  saveState();
  closeModal('welcomeModal');
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');

  document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'units') renderUnitsOverview();
  if (viewName === 'journal') renderJournalAndTelemetry();
}

function openModal(id) {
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
   LÓGICA DE DESBLOQUEO SECUENCIAL (ESTILO DUOLINGO)
   ========================================================================== */

function getAllLessonsFlat() {
  return UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unitId: u.id })));
}

function isUnitUnlocked(unitId) {
  if (unitId === 1) return true;
  const prevUnit = UNITS.find(u => u.id === unitId - 1);
  return prevUnit.lessons.every(l => state.completedLessons.includes(l.id));
}

function getLessonStatus(lessonId, unitId) {
  if (state.completedLessons.includes(lessonId)) return 'completed';
  if (!isUnitUnlocked(unitId)) return 'locked';

  const flat = getAllLessonsFlat();
  const idx = flat.findIndex(l => l.id === lessonId);
  if (idx === 0) return 'current';
  const prevId = flat[idx - 1].id;
  if (state.completedLessons.includes(prevId)) return 'current';
  return 'locked';
}

function getCurrentActiveLessonId() {
  const flat = getAllLessonsFlat();
  const next = flat.find(l => !state.completedLessons.includes(l.id));
  return next ? next.id : flat[flat.length - 1].id;
}

/* ==========================================================================
   RENDERIZADO DEL CAMINO DE UNIDAD (ESTILO DUOLINGO)
   ========================================================================== */

function renderAll() {
  const unit = UNITS.find(u => u.id === state.selectedUnitId) || UNITS[0];
  document.documentElement.style.setProperty('--unit-main', unit.colorMain);
  document.documentElement.style.setProperty('--unit-dark', unit.colorDark);
  document.documentElement.style.setProperty('--unit-light', unit.colorLight);

  document.getElementById('topUnitBadge').textContent = `${unit.code} · ${unit.title.split(' ')[0]}`;
  document.getElementById('topCePoints').textContent = `${state.cePoints} CE`;

  const weekCount = getLast7DaysPracticeCount();
  document.getElementById('topStreakCount').textContent = `${weekCount}/7 días`;

  document.getElementById('bannerKicker').textContent = `UNIDAD ${unit.id} · ETAPA ${unit.id} DE ${UNITS.length}`;
  document.getElementById('bannerTitle').textContent = unit.title;
  document.getElementById('bannerSub').textContent = unit.subtitle;

  const pathEl = document.getElementById('duolingoPath');
  pathEl.innerHTML = '';

  const offsets = [0, -58, 54, 0];

  unit.lessons.forEach((lesson, idx) => {
    const status = getLessonStatus(lesson.id, unit.id);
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
    ring.className = `node-ring ${status === 'current' ? 'current' : ''}`;

    const btn = document.createElement('button');
    btn.className = `node-btn ${status === 'completed' ? 'completed' : status === 'current' ? 'unlocked' : 'locked'}`;
    btn.innerHTML = `<span>${status === 'locked' ? '🔒' : lesson.icon}</span>`;
    if (status === 'completed') {
      btn.innerHTML += `<span class="node-badge-check">✓</span>`;
    }

    btn.onclick = (e) => {
      e.stopPropagation();
      selectedNodeId = (selectedNodeId === lesson.id) ? null : lesson.id;
      renderAll();
    };

    ring.appendChild(btn);
    wrapper.appendChild(ring);

    if (selectedNodeId === lesson.id) {
      const pop = document.createElement('div');
      pop.className = 'node-popover';
      pop.style.transform = `translateX(${-offset * 0.5}px)`;

      if (status === 'locked') {
        pop.innerHTML = `
          <div class="popover-title">${lesson.id} · ${lesson.title}</div>
          <div class="popover-meta">Completa la cápsula anterior para desbloquear este paso.</div>
          <button class="btn-3d" disabled>Bloqueado por ahora</button>
        `;
      } else {
        pop.innerHTML = `
          <div class="popover-title">${lesson.id} · ${lesson.title}</div>
          <div class="popover-meta">⏱ ${lesson.duration} · ✨ +${lesson.ce} Claridad Emocional</div>
          <button class="btn-3d ${status === 'completed' ? 'gold' : ''}" onclick="startLesson('${lesson.id}')">
            ${status === 'completed' ? 'Practicar de nuevo (+5 CE)' : 'Comenzar cápsula'}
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
        <div class="mascot-avatar">🌱</div>
        <div class="mascot-text">${unit.mascotMsg}</div>
      `;
      pathEl.appendChild(mascot);
    }
  });

  const unitDone = unit.lessons.every(l => state.completedLessons.includes(l.id));
  const trophyWrap = document.createElement('div');
  trophyWrap.className = 'path-node-wrapper';
  trophyWrap.innerHTML = `
    <div class="node-ring">
      <button class="node-btn ${unitDone ? 'completed' : 'locked'}" onclick="handleUnitTrophyClick(${unit.id}, ${unitDone})">
        <span>${unitDone ? '🏆' : '🎁'}</span>
      </button>
    </div>
    <div style="font-size:0.82rem; font-weight:800; color:var(--text-muted); margin-top:6px;">
      ${unitDone ? '¡Unidad integrada!' : `Hito de Unidad ${unit.id}`}
    </div>
  `;
  pathEl.appendChild(trophyWrap);

  renderRightRail(unit);
}

function handleUnitTrophyClick(unitId, unitDone) {
  if (!unitDone) return;
  if (unitId < UNITS.length) {
    state.selectedUnitId = unitId + 1;
    selectedNodeId = getCurrentActiveLessonId();
    saveState();
    renderAll();
  } else {
    alert('¡Has completado todas las unidades del prototipo! Puedes repasar cualquier cápsula cuando quieras.');
  }
}

function renderRightRail(unit) {
  const weekCount = getLast7DaysPracticeCount();
  document.getElementById('railWeekGoal').textContent = `Meta: ${weekCount}/7 días`;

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

  const completedInUnit = unit.lessons.filter(l => state.completedLessons.includes(l.id)).length;
  const pct = Math.round((completedInUnit / unit.lessons.length) * 100);
  document.getElementById('railUnitProgressText').textContent = `${completedInUnit} / ${unit.lessons.length}`;
  document.getElementById('railUnitProgressBar').style.width = `${pct}%`;
}

function openUnitGuide() {
  const unit = UNITS.find(u => u.id === state.selectedUnitId) || UNITS[0];
  document.getElementById('guideKicker').textContent = `GUÍA CLÍNICA · UNIDAD ${unit.id}`;
  document.getElementById('guideTitle').textContent = unit.title;
  document.getElementById('guideDesc').textContent = unit.guideIntro;
  document.getElementById('guideTips').innerHTML = unit.guideBullets.map(b => `<div style="margin-bottom:6px;">${b}</div>`).join('');
  openModal('guideModal');
}

/* ==========================================================================
   VISTA DE UNIDADES (SELECTOR ESTILO DUOLINGO)
   ========================================================================== */

function renderUnitsOverview() {
  const list = document.getElementById('unitsOverviewList');
  list.innerHTML = '';

  UNITS.forEach(u => {
    const unlocked = isUnitUnlocked(u.id);
    const doneCount = u.lessons.filter(l => state.completedLessons.includes(l.id)).length;

    const card = document.createElement('div');
    card.className = `unit-card-overview ${unlocked ? '' : 'locked'}`;
    card.innerHTML = `
      <div>
        <div style="font-size:0.76rem; font-weight:900; text-transform:uppercase; color:${u.colorDark};">
          Unidad ${u.id} · ${doneCount}/${u.lessons.length} cápsulas
        </div>
        <div style="font-weight:900; font-size:1.1rem; margin:2px 0;">${u.title}</div>
        <div style="font-size:0.86rem; color:var(--text-muted); font-weight:600;">${u.subtitle}</div>
      </div>
      <button class="btn-3d" style="width:auto; padding:10px 16px; background:${unlocked ? u.colorMain : '#D5D0C8'}; box-shadow:0 4px 0 ${unlocked ? u.colorDark : '#B5B0A8'};"
        ${unlocked ? '' : 'disabled'}
        onclick="selectUnitAndGo(${u.id})">
        ${unlocked ? (state.selectedUnitId === u.id ? 'Activa' : 'Ir') : '🔒'}
      </button>
    `;
    list.appendChild(card);
  });
}

function selectUnitAndGo(unitId) {
  state.selectedUnitId = unitId;
  selectedNodeId = null;
  saveState();
  renderAll();
  switchView('learn');
}

/* ==========================================================================
   REPRODUCTOR DE MICRO-LECCIÓN DE 5 PASOS CLÍNICOS
   ========================================================================== */

function startLesson(lessonId) {
  const flat = getAllLessonsFlat();
  activeLesson = flat.find(l => l.id === lessonId);
  if (!activeLesson) return;

  selectedNodeId = null;
  lessonStepIndex = 0;
  lessonStartTime = Date.now();
  stepData = {
    mood: null,
    matchedPairs: [],
    selectedLeft: null,
    selectedRight: null,
    scenarioChoice: null,
    gratitudeText: ''
  };

  document.getElementById('lessonOverlay').classList.add('open');
  renderLessonStep();
}

function closeLesson() {
  document.getElementById('lessonOverlay').classList.remove('open');
  activeLesson = null;
  renderAll();
}

function renderLessonStep() {
  const body = document.getElementById('lessonBody');
  const footer = document.getElementById('lessonFooter');
  const insightBox = document.getElementById('insightContainer');
  const nextBtn = document.getElementById('lessonPrimaryBtn');
  const progress = document.getElementById('lessonProgressFill');

  footer.className = 'lesson-footer';
  insightBox.style.display = 'none';
  progress.style.width = `${((lessonStepIndex + 1) / 5) * 100}%`;

  if (lessonStepIndex === 0) {
    nextBtn.textContent = 'Continuar';
    nextBtn.disabled = !stepData.mood;

    body.innerHTML = `
      <div class="step-kicker">Paso 1 de 5 · Termómetro de entrada (15 seg)</div>
      <div class="step-question">Antes de empezar, ¿qué estado se parece más a cómo llegas ahora?</div>
      <div class="mood-grid">
        ${MOOD_OPTIONS.map(m => `
          <button class="choice-card ${stepData.mood?.id === m.id ? 'selected' : ''}" onclick="selectLessonMood('${m.id}')">
            <span style="font-size:1.5rem;">${m.emoji}</span>
            <span>${m.label}</span>
          </button>
        `).join('')}
      </div>
    `;

    if (stepData.mood) {
      footer.classList.add('insight-active');
      insightBox.style.display = 'block';
      document.getElementById('insightTitle').textContent = '🌿 Validación sin juicio';
      document.getElementById('insightText').textContent = stepData.mood.reply;
    }
  } else if (lessonStepIndex === 1) {
    const allMatched = stepData.matchedPairs.length === activeLesson.pairs.length;
    nextBtn.textContent = 'Continuar';
    nextBtn.disabled = !allMatched;

    const shuffledRight = [...activeLesson.pairs]
      .map((p, i) => ({ text: p.right, idx: i }))
      .sort((a, b) => a.text.localeCompare(b.text));

    body.innerHTML = `
      <div class="step-kicker">Paso 2 de 5 · Discriminación emocional</div>
      <div class="step-question">${activeLesson.matchIntro}</div>
      <div class="match-columns">
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${activeLesson.pairs.map((p, idx) => {
            const isMatched = stepData.matchedPairs.includes(idx);
            const isSel = stepData.selectedLeft === idx;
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
            const isMatched = stepData.matchedPairs.includes(item.idx);
            const isSel = stepData.selectedRight === item.idx;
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
      document.getElementById('insightTitle').textContent = '💡 Insight Psicológico';
      document.getElementById('insightText').textContent = activeLesson.matchInsight;
    }
  } else if (lessonStepIndex === 2) {
    nextBtn.textContent = 'Continuar';
    nextBtn.disabled = stepData.scenarioChoice === null;

    body.innerHTML = `
      <div class="step-kicker">Paso 3 de 5 · Escenario cotidiano</div>
      <div class="scenario-box">
        <span style="font-size:1.75rem;">💬</span>
        <div>${activeLesson.scenario}</div>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${activeLesson.options.map((opt, idx) => `
          <button class="choice-card ${stepData.scenarioChoice === idx ? 'selected' : ''}" onclick="selectScenarioOption(${idx})">
            <span style="font-weight:900; color:var(--unit-dark);">${String.fromCharCode(65 + idx)}.</span>
            <span>${opt.text}</span>
          </button>
        `).join('')}
      </div>
    `;

    if (stepData.scenarioChoice !== null) {
      const chosen = activeLesson.options[stepData.scenarioChoice];
      footer.classList.add(chosen.adaptive ? 'insight-active' : 'gentle-active');
      insightBox.style.display = 'block';
      document.getElementById('insightTitle').textContent = chosen.adaptive ? '✨ Respuesta reguladora' : '🧭 Mirada orientadora';
      document.getElementById('insightText').textContent = chosen.feedback;
    }
  } else if (lessonStepIndex === 3) {
    const moodLabel = stepData.mood ? stepData.mood.label.toLowerCase() : 'lo que traje hoy';
    nextBtn.textContent = 'Completar cápsula';
    nextBtn.disabled = stepData.gratitudeText.trim().length < 3;

    body.innerHTML = `
      <div class="step-kicker">Paso 4 de 5 · Micro-gratitud situada</div>
      <div class="step-question">Ancla esta práctica en algo pequeño y real de tu día:</div>
      <div class="gratitude-builder">
        <div class="gratitude-prompt">
          "Aunque hoy sentí <span class="highlight-chip">${moodLabel}</span>, agradezco que..."
        </div>
        <textarea id="lessonGratitudeInput" class="text-input-area"
          placeholder="Completa con un detalle concreto de hoy..."
          oninput="updateLessonGratitude(this.value)">${stepData.gratitudeText}</textarea>
        <div style="font-size:0.8rem; font-weight:800; color:var(--text-muted); margin-bottom:8px;">
          Ideas rápidas si hoy cuesta encontrar palabras:
        </div>
        <div class="chips-row">
          ${activeLesson.gratitudeSuggestions.map(s => `
            <button class="suggestion-chip" onclick="applyGratitudeSuggestion('${s}')">+ ${s}</button>
          `).join('')}
        </div>
      </div>
    `;
  } else if (lessonStepIndex === 4) {
    const alreadyDone = state.completedLessons.includes(activeLesson.id);
    const earnedCe = alreadyDone ? 5 : activeLesson.ce;
    nextBtn.textContent = 'Volver al camino';
    nextBtn.disabled = false;

    body.innerHTML = `
      <div style="text-align:center; padding:10px 0;">
        <div style="font-size:3.5rem; margin-bottom:8px;">✨</div>
        <div class="step-kicker">Cápsula ${activeLesson.id} completada</div>
        <h2 style="font-size:1.6rem; font-weight:900; margin-bottom:8px;">+${earnedCe} Puntos de Claridad Emocional</h2>
        <p style="color:var(--text-muted); font-weight:600; max-width:440px; margin:0 auto 18px;">
          Hoy entrenaste tu mirada emocional con honestidad y sin prisa.
        </p>

        <div class="side-card" style="text-align:left; background:var(--u1-light); border-color:#B4DCC1;">
          <div style="font-weight:900; color:var(--u1-dark); margin-bottom:4px;">🌉 Puente hacia tu día real:</div>
          <div style="font-size:0.94rem; font-weight:700;">${activeLesson.bridgeAction}</div>
        </div>
      </div>
    `;
  }
}

function selectLessonMood(moodId) {
  stepData.mood = MOOD_OPTIONS.find(m => m.id === moodId);
  renderLessonStep();
}

function pickMatchSide(side, idx) {
  if (side === 'left') stepData.selectedLeft = idx;
  if (side === 'right') stepData.selectedRight = idx;

  if (stepData.selectedLeft !== null && stepData.selectedRight !== null) {
    if (stepData.selectedLeft === stepData.selectedRight) {
      stepData.matchedPairs.push(stepData.selectedLeft);
      stepData.selectedLeft = null;
      stepData.selectedRight = null;
    } else {
      const lEl = document.getElementById(`left-${stepData.selectedLeft}`);
      const rEl = document.getElementById(`right-${stepData.selectedRight}`);
      if (lEl) lEl.classList.add('wrong-shake');
      if (rEl) rEl.classList.add('wrong-shake');
      setTimeout(() => {
        stepData.selectedLeft = null;
        stepData.selectedRight = null;
        renderLessonStep();
      }, 360);
      return;
    }
  }
  renderLessonStep();
}

function selectScenarioOption(idx) {
  stepData.scenarioChoice = idx;
  renderLessonStep();
}

function updateLessonGratitude(val) {
  stepData.gratitudeText = val;
  document.getElementById('lessonPrimaryBtn').disabled = val.trim().length < 3;
}

function applyGratitudeSuggestion(text) {
  stepData.gratitudeText = text;
  renderLessonStep();
}

function handleLessonNext() {
  if (lessonStepIndex < 3) {
    lessonStepIndex += 1;
    renderLessonStep();
    return;
  }

  if (lessonStepIndex === 3) {
    finalizeLessonPersistence();
    lessonStepIndex = 4;
    renderLessonStep();
    return;
  }

  if (lessonStepIndex === 4) {
    closeLesson();
  }
}

function finalizeLessonPersistence() {
  const alreadyDone = state.completedLessons.includes(activeLesson.id);
  const earnedCe = alreadyDone ? 5 : activeLesson.ce;
  const elapsedSec = Math.max(15, Math.round((Date.now() - lessonStartTime) / 1000));

  if (!alreadyDone) {
    state.completedLessons.push(activeLesson.id);
  }

  state.cePoints += earnedCe;
  const iso = todayISO();
  if (!state.practicedDates.includes(iso)) {
    state.practicedDates.push(iso);
  }

  state.journal.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' }),
    type: `Cápsula ${activeLesson.id}`,
    mood: stepData.mood ? `${stepData.mood.emoji} ${stepData.mood.label}` : 'Registrado',
    gratitude: stepData.gratitudeText.trim(),
    durationSec: elapsedSec
  });

  state.telemetry.lessonsCompletedCount += 1;
  state.telemetry.totalSecondsSpent += elapsedSec;

  const currentUnit = UNITS.find(u => u.id === state.selectedUnitId);
  if (currentUnit && currentUnit.lessons.every(l => state.completedLessons.includes(l.id)) && state.selectedUnitId < UNITS.length) {
    state.selectedUnitId += 1;
  }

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
  selectedQuickMood = MOOD_OPTIONS.find(m => m.id === id);
  renderQuickMoodGrid();
}

function fillQuickGratitude(text) {
  document.getElementById('quickGratitudeInput').value = text;
}

function saveQuickCheckin() {
  const text = document.getElementById('quickGratitudeInput').value.trim();
  if (!selectedQuickMood || text.length < 3) {
    alert('Elige primero cómo te sientes y escribe un detalle breve de gratitud.');
    return;
  }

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

  document.getElementById('telemetryMetricsGrid').innerHTML = `
    <div class="metric-box">
      <div class="metric-val">${state.completedLessons.length} / 15</div>
      <div class="metric-lbl">Cápsulas completadas</div>
    </div>
    <div class="metric-box">
      <div class="metric-val">${mins} min</div>
      <div class="metric-lbl">Tiempo de presencia</div>
    </div>
    <div class="metric-box">
      <div class="metric-val">${t.sessionsStarted}</div>
      <div class="metric-lbl">Sesiones abiertas</div>
    </div>
    <div class="metric-box">
      <div class="metric-val">${t.calmModalOpenedCount}</div>
      <div class="metric-lbl">Usos de Pausa / Calma</div>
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
        Aún no hay entradas registradas. Completa tu primera cápsula en <strong>Aprender</strong> o haz un <strong>Check-in</strong> rápido.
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
