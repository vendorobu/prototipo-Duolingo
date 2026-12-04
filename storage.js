/* ==========================================================================
   PERSISTENCIA LOCAL, BITÁCORA PRIVADA Y SERVICIO DE USO (TELEMETRÍA)
   ========================================================================== */

const STORAGE_KEY = 'calma_viva_mvp_v1';

const defaultState = {
  welcomed: false,
  selectedUnitId: 1,
  completedLessons: [], // ej. ['1.1', '1.2']
  cePoints: 0,
  practicedDates: [],   // ['2026-12-04']
  restDates: [],        // días de descanso consciente
  journal: [],          // entradas privadas
  telemetry: {
    firstOpenedAt: new Date().toISOString(),
    sessionsStarted: 0,
    lessonsCompletedCount: 0,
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
  alert('✅ Feedback guardado en el reporte de uso. Puedes exportarlo en JSON o CSV.');
}

function exportTelemetry(format) {
  const payload = {
    app: 'Calma Viva MVP',
    exportedAt: new Date().toISOString(),
    progress: {
      completedLessons: state.completedLessons,
      cePoints: state.cePoints,
      practicedDaysCount: state.practicedDates.length,
      consciousRestDaysCount: state.restDates.length
    },
    usageService: state.telemetry,
    journalEntriesCount: state.journal.length
  };

  let content = '';
  let mime = 'application/json';
  let filename = `calma-viva-uso-${todayISO()}.json`;

  if (format === 'json') {
    content = JSON.stringify(payload, null, 2);
  } else {
    mime = 'text/csv;charset=utf-8;';
    filename = `calma-viva-uso-${todayISO()}.csv`;
    const rows = [
      ['metrica', 'valor'],
      ['exportado_en', payload.exportedAt],
      ['capsulas_completadas', state.completedLessons.length],
      ['puntos_claridad_emocional', state.cePoints],
      ['dias_practicados', state.practicedDates.length],
      ['dias_descanso_consciente', state.restDates.length],
      ['sesiones_iniciadas', state.telemetry.sessionsStarted],
      ['segundos_totales_uso', state.telemetry.totalSecondsSpent],
      ['usos_boton_pausa', state.telemetry.calmModalOpenedCount],
      ['checkins_rapidos', state.telemetry.quickCheckinsCount],
      ['feedback_culpa_o_presion', state.telemetry.validationFeedback?.q1 || 'sin_respuesta'],
      ['feedback_ejercicio_clave', (state.telemetry.validationFeedback?.q2 || 'sin_respuesta').replace(/,/g, ';')],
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
