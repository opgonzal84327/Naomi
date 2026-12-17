const state = {
  count: 6,
  topic: 'all', // 'all' | 'length' | 'time' | 'units'
  items: [],
  activeSlot: null
};

const RULER_OBJECTS = [
  { name: 'el lápiz', emoji: '✏️', color: '#f59e0b' },
  { name: 'la crayola', emoji: '🖍️', color: '#ef4444' },
  { name: 'la llave', emoji: '🔑', color: '#eab308' },
  { name: 'el pincel', emoji: '🖌️', color: '#3b82f6' },
  { name: 'el clip gigante', emoji: '📎', color: '#64748b' },
  { name: 'la pluma', emoji: '🖊️', color: '#8b5cf6' }
];

const CAPACITY_WEIGHT_PROBLEMS = [
  {
    icon: '🥛 ➔ 🫙',
    text: 'Una jarra se llena con 4 vasos de agua. ¿Cuántos vasos necesitas para llenar 2 jarras iguales?',
    answer: 8
  },
  {
    icon: '⚖️ 🍎 🍉',
    text: 'En una balanza, 1 sandía pesa lo mismo que 5 manzanas. ¿Cuántas manzanas pesan lo mismo que 2 sandías?',
    answer: 10
  },
  {
    icon: '🧃 ➔ 🥤',
    text: 'Con 1 botella de 1 litro de jugo se llenan 5 vasitos. ¿Cuántos vasitos se llenan con 3 botellas?',
    answer: 15
  },
  {
    icon: '⚖️ 🧸 🧱',
    text: 'Un oso de peluche pesa lo mismo que 6 bloques de madera. Si pones 2 osos iguales, ¿cuántos bloques necesitas para equilibrar la balanza?',
    answer: 12
  },
  {
    icon: '👣 🚪',
    text: 'Sofía midió el ancho de su cuarto dando 9 pasos. Si va y regresa una vez, ¿cuántos pasos dio en total?',
    answer: 18
  },
  {
    icon: '🥣 ➔ 🍲',
    text: 'Una olla se llena con 6 tazas de caldo. ¿Cuántas tazas caben en 2 ollas iguales?',
    answer: 12
  }
];

const UNIT_QUESTIONS = [
  {
    icon: '🛒 🥔',
    text: 'Mamá fue al mercado y compró 3 ______ de papas.',
    answer: 'kilogramos',
    options: ['kilogramos', 'litros', 'centímetros']
  },
  {
    icon: '🥛 🧃',
    text: 'Para la fiesta compramos una botella de 2 ______ de leche.',
    answer: 'litros',
    options: ['metros', 'litros', 'kilogramos']
  },
  {
    icon: '📓 📏',
    text: 'Para medir el largo de tu cuaderno con la regla usas ______.',
    answer: 'centímetros',
    options: ['centímetros', 'kilogramos', 'litros']
  },
  {
    icon: '🏫 🚪',
    text: 'Para medir el largo del salón de clases conviene usar el ______.',
    answer: 'metro',
    options: ['litro', 'metro', 'kilogramo']
  },
  {
    icon: '📅 🗓️',
    text: 'Una semana completa tiene 7 ______.',
    answer: 'días',
    options: ['meses', 'horas', 'días']
  },
  {
    icon: '✋ 📏',
    text: 'Medir una mesa usando la cuarta de tu mano es usar una unidad ______.',
    answer: 'arbitraria',
    options: ['arbitraria', 'de peso', 'de tiempo']
  }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRulerSVG(cmLength, barColor) {
  const maxCm = 15;
  const pxPerCm = 30;
  const startX = 20;
  const width = startX * 2 + maxCm * pxPerCm;
  const barWidth = cmLength * pxPerCm;

  let ticks = '';
  for (let i = 0; i <= maxCm; i++) {
    const x = startX + i * pxPerCm;
    ticks += `<line x1="${x}" y1="46" x2="${x}" y2="62" stroke="#334155" stroke-width="2"/>`;
    ticks += `<text x="${x}" y="78" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`;
  }

  return `
    <svg viewBox="0 0 ${width} 88" width="100%" height="88">
      <rect x="${startX}" y="12" width="${barWidth}" height="22" rx="6" fill="${barColor}" opacity="0.88"/>
      <line x1="${startX}" y1="10" x2="${startX}" y2="46" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
      <line x1="${startX + barWidth}" y1="10" x2="${startX + barWidth}" y2="46" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
      <rect x="${startX - 8}" y="46" width="${maxCm * pxPerCm + 16}" height="38" rx="4" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
      ${ticks}
    </svg>`;
}
function buildClockSVG(hour, minutes) {
  const cx = 70;
  const cy = 70;
  const radius = 58;

  let numbersHTML = '';
  for (let h = 1; h <= 12; h++) {
    const angle = (h * 30 - 90) * (Math.PI / 180);
    const nx = cx + Math.cos(angle) * 44;
    const ny = cy + Math.sin(angle) * 44 + 4;
    numbersHTML += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" font-size="11" font-weight="800" text-anchor="middle" fill="#1e293b">${h}</text>`;
  }

  // Ángulos de manecillas (hora + avance proporcional de media hora)
  const hourAngle = ((hour % 12) * 30 + (minutes / 60) * 30 - 90) * (Math.PI / 180);
  const minAngle = (minutes * 6 - 90) * (Math.PI / 180);

  const hx = cx + Math.cos(hourAngle) * 28;
  const hy = cy + Math.sin(hourAngle) * 28;
  const mx = cx + Math.cos(minAngle) * 42;
  const my = cy + Math.sin(minAngle) * 42;

  return `
    <svg viewBox="0 0 140 140" width="136" height="136">
      <circle cx="${cx}" cy="${cy}" r="${radius}" fill="#ffffff" stroke="#4f46e5" stroke-width="4"/>
      ${numbersHTML}
      <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="4.5" fill="#4f46e5"/>
    </svg>`;
}

function generateClockQuestion(usedClocks) {
  let hour, minutes, key;
  let attempts = 0;

  do {
    hour = randInt(1, 12);
    minutes = Math.random() < 0.5 ? 0 : 30;
    key = `${hour}:${minutes}`;
    attempts++;
  } while (usedClocks.has(key) && attempts < 30);

  usedClocks.add(key);

  const padMin = (m) => (m === 0 ? '00' : '30');
  const correctStr = `${hour}:${padMin(minutes)}`;

  // Distractores comunes de 2.º grado (confundir manecilla de hora/minuto)
  const alt1 = `${hour}:${minutes === 0 ? '30' : '00'}`;
  const altHour = minutes === 30 ? 6 : 12;
  const alt2 = altHour !== hour ? `${altHour}:${padMin(hour === 6 ? 30 : 0)}` : `${(hour % 12) + 1}:${padMin(minutes)}`;

  const options = Array.from(new Set([correctStr, alt1, alt2]));
  while (options.length < 3) {
    const extraH = randInt(1, 12);
    const extraStr = `${extraH}:${padMin(minutes)}`;
    if (!options.includes(extraStr)) options.push(extraStr);
  }

  return {
    hour,
    minutes,
    answer: correctStr,
    options: shuffleArray(options),
    svg: buildClockSVG(hour, minutes)
  };
}

function setupOptionGroup(groupId, callback) {
  const group = document.getElementById(groupId);
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    callback(btn.dataset.value);
    generateExercises();
  });
}

setupOptionGroup('count-selector', (val) => state.count = Number(val));
setupOptionGroup('topic-selector', (val) => state.topic = val);

document.getElementById('generate-btn').addEventListener('click', generateExercises);
document.getElementById('grade-btn').addEventListener('click', gradeExercises);

function setActiveSlot(slot) {
  document.querySelectorAll('.num-slot').forEach(s => s.classList.remove('active-slot'));
  state.activeSlot = slot;
  if (slot) slot.classList.add('active-slot');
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
  if (current.length >= 2) return;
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

function generateExercises() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('meas-list');
  listEl.innerHTML = '';
  state.items = [];
  state.activeSlot = null;

  const usedClocks = new Set();
  const rulerPool = shuffleArray(RULER_OBJECTS);
  const capPool = shuffleArray(CAPACITY_WEIGHT_PROBLEMS);
  const unitPool = shuffleArray(UNIT_QUESTIONS);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.topic === 'length') type = 'length';
    else if (state.topic === 'time') type = 'time';
    else if (state.topic === 'units') type = i % 2 === 0 ? 'units' : 'capacity';
    else type = ['length', 'time', 'units', 'capacity'][i % 4];

    let data;
    if (type === 'length') {
      const obj = rulerPool[i % rulerPool.length];
      const cm = randInt(3, 14);
      data = { ...obj, cm, svg: buildRulerSVG(cm, obj.color) };
    } else if (type === 'time') {
      data = generateClockQuestion(usedClocks);
    } else if (type === 'capacity') {
      data = capPool[i % capPool.length];
    } else {
      data = unitPool[i % unitPool.length];
    }

    const item = { id: i, type, data, selectedChoice: null };
    state.items.push(item);
    renderMeasCard(item, i + 1, listEl);
  }

  const firstSlot = listEl.querySelector('.num-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function renderMeasCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'meas-card';
  card.dataset.id = item.id;

  if (item.type === 'length') {
    const d = item.data;
    card.innerHTML = `
      <div class="meas-header">
        <span class="meas-badge mb-length">Ejercicio ${number} · Longitud (Regla en cm)</span>
        <span class="correction-hint"></span>
      </div>
      <p class="geo-title">${d.emoji} Observa la regla. ¿Cuántos centímetros mide ${d.name}?</p>
      <div class="ruler-stage">${d.svg}</div>
      <div class="geo-inputs-row">
        <div class="geo-field">
          <span>Mide:</span>
          <div class="num-slot" data-expected="${d.cm}" data-value="" role="button" tabindex="0"></div>
          <span>cm</span>
        </div>
      </div>`;
  } else if (item.type === 'time') {
    const d = item.data;
    const btnsHTML = d.options.map(opt =>
      `<button type="button" class="geo-choice-btn" data-choice="${opt}">🕒 ${opt}</button>`
    ).join('');

    card.innerHTML = `
      <div class="meas-header">
        <span class="meas-badge mb-time">Ejercicio ${number} · Tiempo (Reloj)</span>
        <span class="correction-hint"></span>
      </div>
      <div class="meas-body-flex">
        <div class="clock-stage">${d.svg}</div>
        <div class="geo-controls">
          <p class="geo-title">¿Qué hora marca el reloj?</p>
          <div class="geo-choice-group">${btnsHTML}</div>
        </div>
      </div>`;
  } else if (item.type === 'capacity') {
    const d = item.data;
    card.innerHTML = `
      <div class="meas-header">
        <span class="meas-badge mb-capacity">Ejercicio ${number} · Capacidad y Peso</span>
        <span class="correction-hint"></span>
      </div>
      <div class="meas-body-flex">
        <div class="meas-visual-emoji">${d.icon}</div>
        <div class="geo-controls">
          <p class="geo-title">${d.text}</p>
          <div class="geo-inputs-row">
            <div class="geo-field">
              <span>Respuesta:</span>
              <div class="num-slot" data-expected="${d.answer}" data-value="" role="button" tabindex="0"></div>
            </div>
          </div>
        </div>
      </div>`;
  } else {
    const d = item.data;
    const btnsHTML = shuffleArray(d.options).map(opt =>
      `<button type="button" class="geo-choice-btn" data-choice="${opt}">${opt}</button>`
    ).join('');

    card.innerHTML = `
      <div class="meas-header">
        <span class="meas-badge mb-units">Ejercicio ${number} · Unidades de medida</span>
        <span class="correction-hint"></span>
      </div>
      <div class="meas-body-flex">
        <div class="meas-visual-emoji">${d.icon}</div>
        <div class="geo-controls">
          <p class="geo-title">${d.text}</p>
          <div class="geo-choice-group">${btnsHTML}</div>
        </div>
      </div>`;
  }

  card.querySelectorAll('.num-slot').forEach(slot => {
    slot.addEventListener('click', () => setActiveSlot(slot));
  });

  card.querySelectorAll('.geo-choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      card.querySelectorAll('.geo-choice-btn').forEach(b => b.classList.remove('selected', 'choice-ok', 'choice-bad'));
      btn.classList.add('selected');
      item.selectedChoice = btn.dataset.choice;
    });
  });

  container.appendChild(card);
}

function gradeExercises() {
  let correctCount = 0;

  state.items.forEach(item => {
    const card = document.querySelector(`.meas-card[data-id="${item.id}"]`);
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    let allGood = true;
    let correctionText = '';

    if (item.type === 'length' || item.type === 'capacity') {
      const slot = card.querySelector('.num-slot');
      slot.classList.remove('slot-ok', 'slot-bad');
      const ok = slot.dataset.value !== '' && Number(slot.dataset.value) === Number(slot.dataset.expected);
      slot.classList.add(ok ? 'slot-ok' : 'slot-bad');
      if (!ok) {
        allGood = false;
        correctionText = `Era: ${slot.dataset.expected}`;
      }
    } else {
      const expected = item.data.answer;
      const choiceOk = item.selectedChoice === expected;
      card.querySelectorAll('.geo-choice-btn').forEach(btn => {
        btn.classList.remove('choice-ok', 'choice-bad');
        if (btn.dataset.choice === item.selectedChoice) {
          btn.classList.add(choiceOk ? 'choice-ok' : 'choice-bad');
        }
      });
      if (!choiceOk) {
        allGood = false;
        correctionText = `Era: ${expected}`;
      }
    }

    if (allGood) {
      correctCount++;
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
      hint.textContent = correctionText;
      hint.classList.add('show');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Dominas reglas, relojes y unidades de medida.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

initDigitKeypad();
generateExercises();
