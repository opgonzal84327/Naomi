const state = {
  totalCount: 7,
  maxNum: 1000,
  sec1Items: [],
  sec2Items: [],
  selectedDigit: null, // '0'..'9'
  selectedWordTileId: null
};

const UNIDADES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
const ESPECIALES = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
const VEINTIS = ['veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DECENAS = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const CENTENAS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

function numberToSpanish(n) {
  if (n === 0) return 'cero';
  if (n === 100) return 'cien';
  if (n === 1000) return 'mil';

  const parts = [];
  const c = Math.floor(n / 100);
  const rest = n % 100;

  if (c > 0) parts.push(CENTENAS[c]);

  if (rest > 0) {
    if (rest < 10) {
      parts.push(UNIDADES[rest]);
    } else if (rest < 20) {
      parts.push(ESPECIALES[rest - 10]);
    } else if (rest < 30) {
      parts.push(VEINTIS[rest - 20]);
    } else {
      const d = Math.floor(rest / 10);
      const u = rest % 10;
      parts.push(u === 0 ? DECENAS[d] : `${DECENAS[d]} y ${UNIDADES[u]}`);
    }
  }

  return parts.join(' ');
}

function speakSpanish(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-MX';
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateSmartNumber(maxNum, usedSet) {
  let num;
  let attempts = 0;
  do {
    const mode = randInt(1, 4);
    if (mode === 1) {
      const c = randInt(1, Math.floor((maxNum - 1) / 100));
      const u = randInt(1, 9);
      num = c * 100 + u;
    } else if (mode === 2) {
      if (maxNum === 1000 && Math.random() < 0.18) {
        num = 1000;
      } else {
        const c = randInt(1, Math.floor((maxNum - 1) / 100));
        const d = randInt(0, 9);
        num = c * 100 + d * 10;
      }
    } else if (mode === 3) {
      const c = randInt(1, Math.floor((maxNum - 1) / 100));
      const rest = randInt(11, 29);
      num = c * 100 + rest;
    } else {
      num = randInt(101, maxNum);
    }
    attempts++;
  } while (usedSet.has(num) && attempts < 50);

  usedSet.add(num);
  return num;
}

function generateDistractors(correctNumbers, maxNum, count = 3) {
  const forbidden = new Set(correctNumbers);
  const distractors = [];

  for (const base of shuffleArray([...correctNumbers])) {
    if (distractors.length >= count) break;
    if (base >= 100 && base < 1000) {
      const c = Math.floor(base / 100);
      const d = Math.floor((base % 100) / 10);
      const u = base % 10;

      const candidates = [
        c * 100 + u * 10 + d,
        u * 100 + d * 10 + c,
        d * 100 + c * 10 + u
      ].filter(n => n >= 100 && n <= maxNum && !forbidden.has(n));

      if (candidates.length > 0) {
        const chosen = candidates[0];
        forbidden.add(chosen);
        distractors.push(chosen);
      }
    }
  }

  while (distractors.length < count) {
    const extra = generateSmartNumber(maxNum, forbidden);
    distractors.push(extra);
  }

  return distractors;
}

function setupOptionGroup(groupId, callback) {
  const group = document.getElementById(groupId);
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    callback(btn.dataset.value);
    generateAll();
  });
}

setupOptionGroup('count-selector', (val) => state.totalCount = Number(val));
setupOptionGroup('max-selector', (val) => state.maxNum = Number(val));

document.getElementById('generate-btn').addEventListener('click', generateAll);
document.getElementById('grade-btn').addEventListener('click', gradeAll);

// Teclado fijo 0-9 (Sección 1)
function initDigitDock() {
  const rowEl = document.getElementById('digit-keys-row');
  rowEl.innerHTML = '';

  for (let d = 0; d <= 9; d++) {
    const digitStr = String(d);
    const keyEl = document.createElement('div');
    keyEl.className = 'digit-key';
    keyEl.dataset.digit = digitStr;
    keyEl.textContent = digitStr;
    setupDigitKeyInteraction(keyEl);
    rowEl.appendChild(keyEl);
  }
}

function selectDigitKey(digitStr) {
  document.querySelectorAll('.digit-key').forEach(k => k.classList.remove('selected-tile'));
  if (state.selectedDigit === digitStr || !digitStr) {
    state.selectedDigit = null;
    return;
  }
  state.selectedDigit = digitStr;
  const keyEl = document.querySelector(`.digit-key[data-digit="${digitStr}"]`);
  if (keyEl) keyEl.classList.add('selected-tile');
}

function placeDigitInSlot(digitStr, slot) {
  slot.dataset.value = digitStr;
  slot.textContent = digitStr;
  slot.classList.add('filled');
  slot.classList.remove('slot-ok', 'slot-bad');
  selectDigitKey(null);
}

function clearDigitSlot(slot) {
  slot.dataset.value = '';
  slot.textContent = '';
  slot.classList.remove('filled', 'slot-ok', 'slot-bad');
}

function setupDigitKeyInteraction(keyEl) {
  let startX = 0;
  let startY = 0;
  let isDragging = false;
  let clone = null;
  let hoverSlot = null;

  keyEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    startX = e.clientX;
    startY = e.clientY;
    isDragging = false;

    const onMove = (ev) => {
      const dx = Math.abs(ev.clientX - startX);
      const dy = Math.abs(ev.clientY - startY);

      if (!isDragging && (dx > 8 || dy > 8)) {
        isDragging = true;
        selectDigitKey(null);
        clone = document.createElement('div');
        clone.className = 'floating-clone';
        clone.textContent = keyEl.dataset.digit;
        document.body.appendChild(clone);
      }

      if (isDragging && clone) {
        clone.style.left = `${ev.clientX}px`;
        clone.style.top = `${ev.clientY}px`;

        const below = document.elementFromPoint(ev.clientX, ev.clientY);
        const slot = below && below.closest('.digit-slot');

        if (hoverSlot && hoverSlot !== slot) hoverSlot.classList.remove('drag-over');
        hoverSlot = slot;
        if (hoverSlot) hoverSlot.classList.add('drag-over');
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);

      if (clone) {
        clone.remove();
        clone = null;
      }

      if (hoverSlot) {
        hoverSlot.classList.remove('drag-over');
        placeDigitInSlot(keyEl.dataset.digit, hoverSlot);
        hoverSlot = null;
      } else if (!isDragging) {
        selectDigitKey(keyEl.dataset.digit);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });
}

// Mostrar teclado 0-9 solo mientras Sección 1 esté visible
function setupDockVisibility() {
  const sec1Box = document.getElementById('sec1-box');
  const dock = document.getElementById('digit-dock');

  const updateDock = () => {
    const rect = sec1Box.getBoundingClientRect();
    const isVisible = rect.bottom > 120 && rect.top < window.innerHeight - 80;
    dock.classList.toggle('hidden-dock', !isVisible);
  };

  window.addEventListener('scroll', updateDock, { passive: true });
  window.addEventListener('resize', updateDock);
  updateDock();
}
// Lógica de tarjetas de texto (Sección 2)
function updateSec2Remaining() {
  const remEl = document.getElementById('sec2-remaining');
  const totalSlots = document.querySelectorAll('#sec2-list .word-slot').length;
  const filledSlots = document.querySelectorAll('#sec2-list .word-slot.filled').length;
  const pending = totalSlots - filledSlots;
  remEl.textContent = pending > 0 ? `Faltan ${pending} por colocar` : '¡Sección completa!';
}

function selectWordTile(tileId) {
  document.querySelectorAll('.word-tile').forEach(t => t.classList.remove('selected-tile'));
  if (state.selectedWordTileId === tileId || !tileId) {
    state.selectedWordTileId = null;
    return;
  }
  const tileEl = document.querySelector(`#sec2-bank .word-tile[data-tile-id="${tileId}"]`);
  if (tileEl && !tileEl.classList.contains('used')) {
    state.selectedWordTileId = tileId;
    tileEl.classList.add('selected-tile');
  } else {
    state.selectedWordTileId = null;
  }
}

function releaseWordSlot(slot) {
  const oldTileId = slot.dataset.tileId;
  if (oldTileId) {
    const oldTile = document.querySelector(`#sec2-bank .word-tile[data-tile-id="${oldTileId}"]`);
    if (oldTile) oldTile.classList.remove('used', 'selected-tile');
  }
  slot.dataset.tileId = '';
  slot.dataset.value = '';
  slot.textContent = '';
  slot.classList.remove('filled', 'slot-ok', 'slot-bad');
}

function placeWordTileInSlot(tileId, slot) {
  const tileEl = document.querySelector(`#sec2-bank .word-tile[data-tile-id="${tileId}"]`);
  if (!tileEl || tileEl.classList.contains('used')) return;

  if (slot.dataset.tileId) {
    releaseWordSlot(slot);
  }

  slot.dataset.tileId = tileId;
  slot.dataset.value = tileEl.dataset.value;
  slot.textContent = tileEl.dataset.label;
  slot.classList.add('filled');
  slot.classList.remove('slot-ok', 'slot-bad');

  tileEl.classList.add('used');
  tileEl.classList.remove('selected-tile');
  state.selectedWordTileId = null;
  updateSec2Remaining();
}

function setupWordTileInteraction(tileEl) {
  let startX = 0;
  let startY = 0;
  let isDragging = false;
  let clone = null;
  let hoverSlot = null;

  tileEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    startX = e.clientX;
    startY = e.clientY;
    isDragging = false;

    const onMove = (ev) => {
      const dx = Math.abs(ev.clientX - startX);
      const dy = Math.abs(ev.clientY - startY);

      if (!isDragging && (dx > 8 || dy > 8)) {
        isDragging = true;
        selectWordTile(null);
        clone = document.createElement('div');
        clone.className = 'floating-clone';
        clone.textContent = tileEl.dataset.label;
        document.body.appendChild(clone);
      }

      if (isDragging && clone) {
        clone.style.left = `${ev.clientX}px`;
        clone.style.top = `${ev.clientY}px`;

        const below = document.elementFromPoint(ev.clientX, ev.clientY);
        const slot = below && below.closest('.word-slot');

        if (hoverSlot && hoverSlot !== slot) hoverSlot.classList.remove('drag-over');
        hoverSlot = slot;
        if (hoverSlot) hoverSlot.classList.add('drag-over');
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);

      if (clone) {
        clone.remove();
        clone = null;
      }

      if (hoverSlot) {
        hoverSlot.classList.remove('drag-over');
        placeWordTileInSlot(tileEl.dataset.tileId, hoverSlot);
        hoverSlot = null;
      } else if (!isDragging) {
        selectWordTile(tileEl.dataset.tileId);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });
}

// Generación y renderizado de ambas secciones
function generateAll() {
  document.getElementById('score-banner').classList.remove('show');
  state.selectedDigit = null;
  state.selectedWordTileId = null;

  const sec1Count = Math.ceil(state.totalCount / 2);
  const sec2Count = Math.floor(state.totalCount / 2);
  const usedAll = new Set();

  state.sec1Items = [];
  for (let i = 0; i < sec1Count; i++) {
    const num = generateSmartNumber(state.maxNum, usedAll);
    state.sec1Items.push({ num, words: numberToSpanish(num) });
  }

  state.sec2Items = [];
  for (let i = 0; i < sec2Count; i++) {
    const num = generateSmartNumber(state.maxNum, usedAll);
    state.sec2Items.push({ num, words: numberToSpanish(num) });
  }

  renderSection1();
  renderSection2();
}

function renderSection1() {
  const listEl = document.getElementById('sec1-list');
  listEl.innerHTML = '';

  const showUM = state.maxNum === 1000;
  const colsConfig = showUM
    ? [
        { key: 'um', label: 'UM', cls: 'ph-um' },
        { key: 'c',  label: 'C',  cls: 'ph-c'  },
        { key: 'd',  label: 'D',  cls: 'ph-d'  },
        { key: 'u',  label: 'U',  cls: 'ph-u'  }
      ]
    : [
        { key: 'c',  label: 'C',  cls: 'ph-c'  },
        { key: 'd',  label: 'D',  cls: 'ph-d'  },
        { key: 'u',  label: 'U',  cls: 'ph-u'  }
      ];

  state.sec1Items.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'exercise-row';
    row.dataset.expected = item.num;

    const colsHTML = colsConfig.map(col => `
      <div class="place-col">
        <span class="place-header ${col.cls}">${col.label}</span>
        <div class="digit-slot" data-pos="${col.key}" data-value="" role="button" tabindex="0"></div>
      </div>
    `).join('');

    row.innerHTML = `
      <div class="clue-side">
        <span class="item-num">${idx + 1}</span>
        <span class="word-clue">${item.words}</span>
      </div>
      <div class="answer-side">
        <div class="place-grid">${colsHTML}</div>
        <span class="correction-hint"></span>
      </div>
    `;


    row.querySelectorAll('.digit-slot').forEach(slot => {
      slot.addEventListener('click', () => {
        if (state.selectedDigit !== null) {
          placeDigitInSlot(state.selectedDigit, slot);
        } else if (slot.dataset.value !== '') {
          clearDigitSlot(slot);
        }
      });
    });

    listEl.appendChild(row);
  });
}

function renderSection2() {
  const listEl = document.getElementById('sec2-list');
  const bankEl = document.getElementById('sec2-bank');
  listEl.innerHTML = '';
  bankEl.innerHTML = '';

  const offset = state.sec1Items.length;

  state.sec2Items.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'exercise-row';
    row.dataset.expected = item.num;
    row.dataset.expectedWords = item.words;

    row.innerHTML = `
      <div class="clue-side">
        <span class="item-num">${offset + idx + 1}</span>
        <span class="number-clue">${item.num}</span>
      </div>
      <div class="answer-side">
        <div class="word-slot" data-value="" data-tile-id="" role="button" tabindex="0"></div>
        <span class="correction-hint"></span>
      </div>
    `;

    const slot = row.querySelector('.word-slot');
    slot.addEventListener('click', () => {
      if (state.selectedWordTileId) {
        placeWordTileInSlot(state.selectedWordTileId, slot);
      } else if (slot.dataset.tileId) {
        releaseWordSlot(slot);
        updateSec2Remaining();
      }
    });

    listEl.appendChild(row);
  });

  const correctNums = state.sec2Items.map(x => x.num);
  const distractors = generateDistractors(correctNums, state.maxNum, 3);
  const pool = shuffleArray([...correctNums, ...distractors]);

  pool.forEach((num, idx) => {
    const words = numberToSpanish(num);
    const tile = document.createElement('div');
    tile.className = 'word-tile';
    tile.dataset.tileId = `s2-${idx}`;
    tile.dataset.value = num;
    tile.dataset.label = words;
    tile.textContent = words;
    setupWordTileInteraction(tile);
    bankEl.appendChild(tile);
  });

  updateSec2Remaining();
}

// Calificación de ambas secciones
function gradeAll() {
  let correctCount = 0;

  // Calificar Sección 1 (UM - C - D - U)
  document.querySelectorAll('#sec1-list .exercise-row').forEach(row => {
    const expectedNum = Number(row.dataset.expected);
    const hint = row.querySelector('.correction-hint');

    row.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    const expUM = Math.floor(expectedNum / 1000);
    const expC  = Math.floor((expectedNum % 1000) / 100);
    const expD  = Math.floor((expectedNum % 100) / 10);
    const expU  = expectedNum % 10;

    let rowOk = true;

    row.querySelectorAll('.digit-slot').forEach(slot => {
      slot.classList.remove('slot-ok', 'slot-bad');
      const pos = slot.dataset.pos;
      const rawVal = slot.dataset.value;

      let slotOk = false;
      if (pos === 'um') {
        if (expUM === 0) {
          slotOk = (rawVal === '' || rawVal === '0');
        } else {
          slotOk = (rawVal === String(expUM));
        }
      } else if (pos === 'c') {
        slotOk = (rawVal !== '' && Number(rawVal) === expC);
      } else if (pos === 'd') {
        slotOk = (rawVal !== '' && Number(rawVal) === expD);
      } else if (pos === 'u') {
        slotOk = (rawVal !== '' && Number(rawVal) === expU);
      }

      slot.classList.add(slotOk ? 'slot-ok' : 'slot-bad');
      if (!slotOk) rowOk = false;
    });

    if (rowOk) {
      correctCount++;
      row.classList.add('row-ok');
    } else {
      row.classList.add('row-bad');
      hint.textContent = `Era: ${expectedNum}`;
      hint.classList.add('show');
    }
  });

  // Calificar Sección 2
  document.querySelectorAll('#sec2-list .exercise-row').forEach(row => {
    const expected = row.dataset.expected;
    const expectedWords = row.dataset.expectedWords;
    const slot = row.querySelector('.word-slot');
    const hint = row.querySelector('.correction-hint');

    row.classList.remove('row-ok', 'row-bad');
    slot.classList.remove('slot-ok', 'slot-bad');
    hint.classList.remove('show');

    if (slot.dataset.value !== '' && slot.dataset.value === expected) {
      correctCount++;
      row.classList.add('row-ok');
      slot.classList.add('slot-ok');
    } else {
      row.classList.add('row-bad');
      slot.classList.add('slot-bad');
      hint.textContent = `Era: ${expectedWords}`;
      hint.classList.add('show');
    }
  });

  const total = state.totalCount;
  const pct = Math.round((correctCount / total) * 100);
  let stars = '⭐⭐⭐';
  let sub = '¡Excelente dominio de unidades, decenas, centenas y escritura!';

  if (pct < 60) {
    stars = '⭐';
    sub = 'Revisa las casillas marcadas en rojo y vuelve a intentarlo.';
  } else if (pct < 100) {
    stars = '⭐⭐';
    sub = '¡Muy bien! Revisa los detalles marcados en rojo.';
  }

  document.getElementById('score-stars').textContent = stars;
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = sub;

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Inicializar aplicación
initDigitDock();
setupDockVisibility();
generateAll();
