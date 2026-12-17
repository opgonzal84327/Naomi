const state = {
  count: 5,
  maxNum: 999,
  items: [],
  activeSlot: null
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
    if (rest < 10) parts.push(UNIDADES[rest]);
    else if (rest < 20) parts.push(ESPECIALES[rest - 10]);
    else if (rest < 30) parts.push(VEINTIS[rest - 20]);
    else {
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

// Genera números mezclando casos normales con cambios de decena y centena
function generateTrainNumber(maxNum, usedSet) {
  let num;
  let attempts = 0;

  do {
    const mode = randInt(1, 4);
    if (mode === 1) {
      // Cambio de centena (ej. 300, 499, 700, 999)
      const c = randInt(2, Math.floor(maxNum / 100));
      num = Math.random() < 0.5 ? c * 100 : c * 100 - 1;
    } else if (mode === 2) {
      // Cambio de decena (ej. 240, 359, 480)
      const base = randInt(11, Math.floor((maxNum - 1) / 10)) * 10;
      num = Math.random() < 0.5 ? base : base - 1;
    } else {
      // Número normal de 3 cifras
      num = randInt(101, maxNum);
    }
    attempts++;
  } while ((usedSet.has(num) || num < 100 || num > maxNum) && attempts < 50);

  usedSet.add(num);
  return num;
}

function setupOptionGroup(groupId, callback) {
  const group = document.getElementById(groupId);
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    callback(btn.dataset.value);
    generateTrains();
  });
}

setupOptionGroup('count-selector', (val) => state.count = Number(val));
setupOptionGroup('max-selector', (val) => state.maxNum = Number(val));

document.getElementById('generate-btn').addEventListener('click', generateTrains);
document.getElementById('grade-btn').addEventListener('click', gradeTrains);

function setActiveSlot(slot) {
  document.querySelectorAll('.num-slot').forEach(s => s.classList.remove('active-slot'));
  state.activeSlot = slot;
  if (slot) {
    slot.classList.add('active-slot');
  }
}

function focusNextEmptySlot(currentSlot) {
  const allSlots = Array.from(document.querySelectorAll('.num-slot'));
  const idx = allSlots.indexOf(currentSlot);
  for (let i = idx + 1; i < allSlots.length; i++) {
    if (allSlots[i].dataset.value === '') {
      setActiveSlot(allSlots[i]);
      return;
    }
  }
}
function initDigitKeypad() {
  const rowEl = document.getElementById('digit-keys-row');
  rowEl.innerHTML = '';

  for (let d = 0; d <= 9; d++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'digit-key';
    btn.textContent = String(d);
    btn.addEventListener('click', () => handleDigitInput(String(d)));
    rowEl.appendChild(btn);
  }

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'digit-key backspace-key';
  backBtn.textContent = '⌫';
  backBtn.setAttribute('aria-label', 'Borrar último dígito');
  backBtn.addEventListener('click', handleBackspace);
  rowEl.appendChild(backBtn);
}

function handleDigitInput(digitStr) {
  if (!state.activeSlot) return;
  let current = state.activeSlot.dataset.value || '';
  if (current.length >= 4) return;
  if (current === '0') current = '';

  const nextVal = current + digitStr;
  state.activeSlot.dataset.value = nextVal;
  state.activeSlot.textContent = nextVal;
  state.activeSlot.classList.add('filled');
  state.activeSlot.classList.remove('slot-ok', 'slot-bad');

  const expectedLen = state.activeSlot.dataset.expected.length;
  if (nextVal.length >= expectedLen) {
    focusNextEmptySlot(state.activeSlot);
  }
}

function handleBackspace() {
  if (!state.activeSlot) return;
  const current = state.activeSlot.dataset.value || '';
  if (!current) return;

  const nextVal = current.slice(0, -1);
  state.activeSlot.dataset.value = nextVal;
  state.activeSlot.textContent = nextVal;
  state.activeSlot.classList.toggle('filled', nextVal.length > 0);
  state.activeSlot.classList.remove('slot-ok', 'slot-bad');
}

function generateTrains() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('trains-list');
  listEl.innerHTML = '';
  state.items = [];
  state.activeSlot = null;

  const used = new Set();

  for (let i = 0; i < state.count; i++) {
    const center = generateTrainNumber(state.maxNum, used);
    const prev = center - 1;
    const next = center + 1;
    state.items.push({ center, prev, next });

    const row = document.createElement('div');
    row.className = 'train-row';

    row.innerHTML = `
      <div class="clue-side">
        <span class="item-num">${i + 1}</span>
        <span class="word-clue">${numberToSpanish(center)}</span>
      </div>
      <div class="answer-side">
        <div class="train-cars">
          <div class="car-box">
            <span class="car-label">Antecesor (-1)</span>
            <div class="num-slot" data-expected="${prev}" data-value="" role="button" tabindex="0"></div>
          </div>
          <span class="car-arrow">◀</span>
          <div class="car-box">
            <span class="car-label">Número</span>
            <div class="center-car">${center}</div>
          </div>
          <span class="car-arrow">▶</span>
          <div class="car-box">
            <span class="car-label">Sucesor (+1)</span>
            <div class="num-slot" data-expected="${next}" data-value="" role="button" tabindex="0"></div>
          </div>
        </div>
        <span class="correction-hint"></span>
      </div>
    `;


    row.querySelectorAll('.num-slot').forEach(slot => {
      slot.addEventListener('click', () => setActiveSlot(slot));
    });

    listEl.appendChild(row);
  }

  const firstSlot = listEl.querySelector('.num-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function gradeTrains() {
  let correctCount = 0;

  document.querySelectorAll('#trains-list .train-row').forEach(row => {
    const slots = row.querySelectorAll('.num-slot');
    const hint = row.querySelector('.correction-hint');
    row.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    let rowOk = true;
    const expectedPair = [];

    slots.forEach(slot => {
      slot.classList.remove('slot-ok', 'slot-bad');
      const val = slot.dataset.value;
      const exp = slot.dataset.expected;
      expectedPair.push(exp);

      if (val !== '' && Number(val) === Number(exp)) {
        slot.classList.add('slot-ok');
      } else {
        slot.classList.add('slot-bad');
        rowOk = false;
      }
    });

    if (rowOk) {
      correctCount++;
      row.classList.add('row-ok');
    } else {
      row.classList.add('row-bad');
      hint.textContent = `Era: ${expectedPair[0]} y ${expectedPair[1]}`;
      hint.classList.add('show');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  let stars = '⭐⭐⭐';
  let sub = '¡Excelente! Dominas el antecesor y sucesor.';

  if (pct < 60) {
    stars = '⭐';
    sub = 'Pon atención cuando cambian las decenas o centenas.';
  } else if (pct < 100) {
    stars = '⭐⭐';
    sub = '¡Muy bien! Revisa los vagones marcados en rojo.';
  }

  document.getElementById('score-stars').textContent = stars;
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = sub;

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

initDigitKeypad();
generateTrains();
