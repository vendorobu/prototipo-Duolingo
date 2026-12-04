/* ==========================================================================
   YO VIVO EN GRATITUD — PERSISTENCIA LOCAL, CÁPSULAS DORADAS Y SERVICIO DE USO
   ========================================================================== */

const STORAGE_KEY = 'yo_vivo_en_gratitud_v2';

const defaultState = {
  welcomed: false,
  selectedPathId: 1,
  completedLessons: [], // ej. ['1.1.1', '1.1.2', ...]
  goldCapsules: [],     // ej. ['cap-1-1'] cuando se completan las 5 lecciones de la cápsula
  cePoints: 0,
  soundEnabled: true,
  practicedDates: [],
  restDates: [],
  journal: [],
  telemetry: {
    firstOpenedAt: new Date().toISOString(),
    sessionsStarted: 0,
    lessonsCompletedCount: 0,
    reviewsCompletedCount: 0,
    totalSecondsSpent: 0,
    calmModalOpenedCount: 0,
    quickCheckinsCount: 0,
    validationFeedback: null
  }
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      telemetry: { ...structuredClone(defaultState.telemetry), ...(parsed.telemetry || {}) }
    };
  } catch (e) {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function getLast7DaysPracticeCount() {
  const now = new Date();
  let count = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    if (state.practicedDates.includes(iso) || state.restDates.includes(iso)) count++;
  }
  return count;
}

function logConsciousRest() {
  const iso = todayISO();
  if (!state.restDates.includes(iso)) {
    state.restDates.push(iso);
    saveState();
    renderAll();
  }
  if (typeof playSound === 'function') playSound('chime');
  alert('🌙 Día de descanso consciente registrado. Cuidar tu energía sin culpa también es parte del proceso.');
}

function saveValidationFeedback() {
  state.telemetry.validationFeedback = {
    submittedAt: new Date().toISOString(),
    q1: document.getElementById('valQ1').value,
    q2: document.getElementById('valQ2').value.trim(),
    q3: document.getElementById('valQ3').value
  };
  saveState();
  if (typeof playSound === 'function') playSound('success');
  alert('✅ Feedback guardado en el reporte de uso. Puedes exportarlo en JSON o CSV.');
}

function exportTelemetry(format) {
  const totalCapsules = PATH_DEFINITIONS.reduce((acc, p) => acc + p.capsules.length, 0);
  const totalLessons = PATH_DEFINITIONS.reduce(
    (acc, p) => acc + p.capsules.reduce((a2, c) => a2 + c.lessons.length, 0),
    0
  );

  const payload = {
    app: 'Yo Vivo en Gratitud (El Poder de la Gratitud)',
    exportedAt: new Date().toISOString(),
    progress: {
      completedLessonsCount: state.completedLessons.length,
      totalLessonsAvailable: totalLessons,
      goldCapsulesCount: state.goldCapsules.length,
      totalCapsulesAvailable: totalCapsules,
      cePoints: state.cePoints,
      practicedDaysCount: state.practicedDates.length,
      consciousRestDaysCount: state.restDates.length
    },
    usageService: state.telemetry,
    journalEntriesCount: state.journal.length
  };

  let content = '';
  let mime = 'application/json';
  let filename = `yo-vivo-en-gratitud-${todayISO()}.json`;

  if (format === 'json') {
    content = JSON.stringify(payload, null, 2);
  } else {
    mime = 'text/csv;charset=utf-8;';
    filename = `yo-vivo-en-gratitud-${todayISO()}.csv`;
    const rows = [
      ['metrica', 'valor'],
      ['exportado_en', payload.exportedAt],
      ['lecciones_completadas', state.completedLessons.length],
      ['total_lecciones', totalLessons],
      ['capsulas_doradas', state.goldCapsules.length],
      ['total_capsulas', totalCapsules],
      ['puntos_claridad_emocional', state.cePoints],
      ['dias_practicados', state.practicedDates.length],
      ['dias_descanso_consciente', state.restDates.length],
      ['sesiones_iniciadas', state.telemetry.sessionsStarted],
      ['repasos_completados', state.telemetry.reviewsCompletedCount],
      ['segundos_totales_uso', state.telemetry.totalSecondsSpent],
      ['usos_boton_pausa', state.telemetry.calmModalOpenedCount],
      ['checkins_rapidos', state.telemetry.quickCheckinsCount],
      ['feedback_culpa_o_presion', state.telemetry.validationFeedback?.q1 || 'sin_respuesta'],
      ['feedback_taller_clave', (state.telemetry.validationFeedback?.q2 || 'sin_respuesta').replace(/,/g, ';')],
      ['feedback_transferencia_real', state.telemetry.validationFeedback?.q3 || 'sin_respuesta']
    ];
    content = rows.map(r => r.join(',')).join('\n');
  }

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
