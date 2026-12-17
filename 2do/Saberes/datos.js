const state = {
  pictoScale: 1, // 1 o 2
  activeSlot: null,
  sec1Choice: null,
  sec1WinnerName: ''
};

const COUNTING_THEMES = [
  {
    title: 'Frutas en la canasta',
    items: [
      { emoji: '🍎', name: 'Manzanas' },
      { emoji: '🍌', name: 'Plátanos' },
      { emoji: '🍓', name: 'Fresas' },
      { emoji: '🍊', name: 'Naranjas' }
    ]
  },
  {
    title: 'Animales de la granja',
    items: [
      { emoji: '🐷', name: 'Cerditos' },
      { emoji: '🐮', name: 'Vacas' },
      { emoji: '🐔', name: 'Gallinas' },
      { emoji: '🐑', name: 'Ovejas' }
    ]
  },
  {
    title: 'Útiles escolares',
    items: [
      { emoji: '✏️', name: 'Lápices' },
      { emoji: '✂️', name: 'Tijeras' },
      { emoji: '📘', name: 'Libros' },
      { emoji: '🖍️', name: 'Crayolas' }
    ]
  }
];

const PICTO_THEMES = [
  {
    title: 'Mascotas favoritas del salón',
    icon: '🐾',
    unitName: 'votos',
    categories: ['Perros', 'Gatos', 'Conejos', 'Peces']
  },
  {
    title: 'Libros leídos en el mes',
    icon: '⭐',
    unitName: 'libros',
    categories: ['Sofía', 'Mateo', 'Valentina', 'Diego']
  },
  {
    title: 'Goles anotados en el torneo',
    icon: '⚽',
    unitName: 'goles',
    categories: ['Equipo Rojo', 'Equipo Azul', 'Equipo Verde', 'Equipo Amarillo']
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

function setupOptionGroup(groupId, callback) {
  const group = document.getElementById(groupId);
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    callback(btn.dataset.value);
    generateAllData();
  });
}

setupOptionGroup('scale-selector', (val) => state.pictoScale = Number(val));

document.getElementById('generate-btn').addEventListener('click', generateAllData);
document.getElementById('grade-btn').addEventListener('click', gradeAllData);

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
function generateAllData() {
  document.getElementById('score-banner').classList.remove('show');
  state.activeSlot = null;
  state.sec1Choice = null;

  buildCountingActivity();
  buildPictogramActivity();

  const firstSlot = document.querySelector('.num-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function buildCountingActivity() {
  const theme = COUNTING_THEMES[randInt(0, COUNTING_THEMES.length - 1)];
  document.getElementById('sec1-desc').textContent = `${theme.title}: cuenta cuántos objetos hay de cada tipo y escribe el total en la tabla.`;

  const messyBox = document.getElementById('messy-box');
  const tbody = document.getElementById('count-table-body');
  const qList = document.getElementById('sec1-questions');
  messyBox.innerHTML = '';
  tbody.innerHTML = '';
  qList.innerHTML = '';

  // Generar cantidades distintas para que haya un ganador claro
  const counts = shuffleArray([2, 3, 4, 5, 6, 7]).slice(0, theme.items.length);
  const tokens = [];
  let maxVal = -1;
  let winnerName = '';

  theme.items.forEach((item, idx) => {
    const qty = counts[idx];
    if (qty > maxVal) {
      maxVal = qty;
      winnerName = item.name;
    }
    for (let k = 0; k < qty; k++) tokens.push(item.emoji);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.emoji} ${item.name}</td>
      <td>
        <div class="answer-controls">
          <div class="num-slot" data-expected="${qty}" data-value="" role="button" tabindex="0"></div>
          <span class="correction-hint"></span>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });

  state.sec1WinnerName = winnerName;
  shuffleArray(tokens).forEach(em => {
    const span = document.createElement('span');
    span.className = 'messy-token';
    span.textContent = em;
    messyBox.appendChild(span);
  });

  // Pregunta de comparación rápida
  const btnsHTML = theme.items.map(it =>
    `<button type="button" class="geo-choice-btn" data-choice="${it.name}">${it.emoji} ${it.name}</button>`
  ).join('');

  const qCard = document.createElement('div');
  qCard.className = 'question-card';
  qCard.id = 'sec1-winner-card';
  qCard.innerHTML = `
    <span class="question-label">¿De cuál objeto hay mayor cantidad?</span>
    <div class="geo-choice-group">${btnsHTML}</div>
    <span class="correction-hint"></span>`;

  qCard.querySelectorAll('.geo-choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qCard.querySelectorAll('.geo-choice-btn').forEach(b => b.classList.remove('selected', 'choice-ok', 'choice-bad'));
      btn.classList.add('selected');
      state.sec1Choice = btn.dataset.choice;
    });
  });

  qList.appendChild(qCard);
}

function buildPictogramActivity() {
  const theme = PICTO_THEMES[randInt(0, PICTO_THEMES.length - 1)];
  const scale = state.pictoScale;

  document.getElementById('picto-title').textContent = `📈 Actividad 2: ${theme.title}`;
  document.getElementById('picto-key').textContent = `Clave: Cada ${theme.icon} vale ${scale} ${scale === 1 ? theme.unitName.slice(0, -1) : theme.unitName}`;

  const tbody = document.getElementById('picto-table-body');
  const qList = document.getElementById('sec2-questions');
  tbody.innerHTML = '';
  qList.innerHTML = '';

  const iconCounts = shuffleArray([2, 3, 4, 5, 6]).slice(0, theme.categories.length);
  const rowsData = theme.categories.map((cat, idx) => {
    const icons = iconCounts[idx];
    return { cat, icons, realTotal: icons * scale };
  });

  rowsData.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.cat}</td>
      <td><div class="picto-icons-cell">${Array(r.icons).fill(`<span>${theme.icon}</span>`).join('')}</div></td>`;
    tbody.appendChild(tr);
  });

  // Ordenar para formular 3 preguntas claras (lectura, diferencia, suma)
  const sorted = [...rowsData].sort((a, b) => b.realTotal - a.realTotal);
  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];
  const pickA = rowsData[0];
  const pickB = rowsData[1];

  const questions = [
    { text: `1. ¿Cuántos ${theme.unitName} obtuvo "${pickA.cat}"?`, expected: pickA.realTotal },
    { text: `2. ¿Cuántos ${theme.unitName} más tiene "${highest.cat}" que "${lowest.cat}"?`, expected: highest.realTotal - lowest.realTotal },
    { text: `3. ¿Cuántos ${theme.unitName} juntan "${pickA.cat}" y "${pickB.cat}" en total?`, expected: pickA.realTotal + pickB.realTotal }
  ];

  questions.forEach(q => {
    const qCard = document.createElement('div');
    qCard.className = 'question-card';
    qCard.innerHTML = `
      <span class="question-label">${q.text}</span>
      <div class="answer-controls">
        <div class="num-slot" data-expected="${q.expected}" data-value="" role="button" tabindex="0"></div>
        <span class="correction-hint"></span>
      </div>`;
    qList.appendChild(qCard);
  });

  document.querySelectorAll('.num-slot').forEach(slot => {
    slot.addEventListener('click', () => setActiveSlot(slot));
  });
}

function gradeAllData() {
  let totalChecks = 0;
  let correctChecks = 0;

  // 1. Revisar todas las casillas numéricas (tabla + preguntas pictograma)
  document.querySelectorAll('.num-slot').forEach(slot => {
    totalChecks++;
    slot.classList.remove('slot-ok', 'slot-bad');
    const hint = slot.parentElement.querySelector('.correction-hint');
    if (hint) hint.classList.remove('show');

    const ok = slot.dataset.value !== '' && Number(slot.dataset.value) === Number(slot.dataset.expected);
    slot.classList.add(ok ? 'slot-ok' : 'slot-bad');

    const card = slot.closest('.question-card');
    if (card) {
      card.classList.remove('row-ok', 'row-bad');
      card.classList.add(ok ? 'row-ok' : 'row-bad');
    }

    if (ok) {
      correctChecks++;
    } else if (hint) {
      hint.textContent = `Era: ${slot.dataset.expected}`;
      hint.classList.add('show');
    }
  });

  // 2. Revisar pregunta de opción múltiple de la Actividad 1
  totalChecks++;
  const winCard = document.getElementById('sec1-winner-card');
  const winHint = winCard.querySelector('.correction-hint');
  winCard.classList.remove('row-ok', 'row-bad');
  winHint.classList.remove('show');

  const winOk = state.sec1Choice === state.sec1WinnerName;
  winCard.querySelectorAll('.geo-choice-btn').forEach(btn => {
    btn.classList.remove('choice-ok', 'choice-bad');
    if (btn.dataset.choice === state.sec1Choice) {
      btn.classList.add(winOk ? 'choice-ok' : 'choice-bad');
    }
  });

  if (winOk) {
    correctChecks++;
    winCard.classList.add('row-ok');
  } else {
    winCard.classList.add('row-bad');
    winHint.textContent = `Era: ${state.sec1WinnerName}`;
    winHint.classList.add('show');
  }

  const pct = Math.round((correctChecks / totalChecks) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctChecks} de ${totalChecks} correctas`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Sabes organizar tablas y leer pictogramas.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

initDigitKeypad();
generateAllData();
