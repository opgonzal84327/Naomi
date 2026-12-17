const state = {
  count: 5,
  level: 'easy', // 'easy' (2..4 grupos) | 'hard' (2..6 grupos)
  problems: [],
  activeSlot: null
};

const SCENARIOS = [
  { emoji: '🍪', itemPlural: 'galletas', containerSing: 'plato', containerPlural: 'platos', icon: '🍽️' },
  { emoji: '🍓', itemPlural: 'fresas', containerSing: 'canasta', containerPlural: 'canastas', icon: '🧺' },
  { emoji: '🐟', itemPlural: 'peces', containerSing: 'pecera', containerPlural: 'peceras', icon: '🐠' },
  { emoji: '🌸', itemPlural: 'flores', containerSing: 'florero', containerPlural: 'floreros', icon: '🏺' },
  { emoji: '🖍️', itemPlural: 'crayolas', containerSing: 'caja', containerPlural: 'cajas', icon: '📦' },
  { emoji: '🥕', itemPlural: 'zanahorias', containerSing: 'conejo', containerPlural: 'conejos', icon: '🐰' },
  { emoji: '🍎', itemPlural: 'manzanas', containerSing: 'bolsa', containerPlural: 'bolsas', icon: '🛍️' },
  { emoji: '⭐', itemPlural: 'estrellas', containerSing: 'frasco', containerPlural: 'frascos', icon: '🫙' }
];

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

function setupOptionGroup(groupId, callback) {
  const group = document.getElementById(groupId);
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    callback(btn.dataset.value);
    generateProblems();
  });
}

setupOptionGroup('count-selector', (val) => state.count = Number(val));
setupOptionGroup('level-selector', (val) => state.level = val);

document.getElementById('generate-btn').addEventListener('click', generateProblems);
document.getElementById('grade-btn').addEventListener('click', gradeProblems);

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
function generateProblems() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('problems-list');
  listEl.innerHTML = '';
  state.problems = [];
  state.activeSlot = null;

  const usedCombos = new Set();
  const maxGroups = state.level === 'easy' ? 4 : 6;
  const maxPerGroup = state.level === 'easy' ? 5 : 6;

  for (let i = 0; i < state.count; i++) {
    let groups, perGroup, total, comboKey;
    let attempts = 0;

    do {
      groups = randInt(2, maxGroups);
      perGroup = randInt(2, maxPerGroup);
      total = groups * perGroup;
      comboKey = `${groups}x${perGroup}`;
      attempts++;
    } while (usedCombos.has(comboKey) && attempts < 30);

    usedCombos.add(comboKey);

    const scenario = SCENARIOS[i % SCENARIOS.length];
    const problem = {
      id: i,
      groups,
      perGroup,
      total,
      scenario,
      trayRemaining: total,
      baskets: Array(groups).fill(0)
    };

    state.problems.push(problem);
    renderProblemCard(problem, i + 1, listEl);
  }

  const firstSlot = listEl.querySelector('.num-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function updateCardVisuals(card, problem) {
  const trayEl = card.querySelector('.tray-items');
  const trayCountEl = card.querySelector('.tray-count');
  trayCountEl.textContent = `Quedan ${problem.trayRemaining} en la bandeja`;
  trayEl.innerHTML = Array(problem.trayRemaining)
    .fill(`<span class="emoji-token">${problem.scenario.emoji}</span>`)
    .join('');

  card.querySelectorAll('.basket-card').forEach((bCard, idx) => {
    const qty = problem.baskets[idx];
    bCard.querySelector('.basket-items').innerHTML = Array(qty)
      .fill(`<span class="emoji-token">${problem.scenario.emoji}</span>`)
      .join('');
    bCard.querySelector('.basket-count').textContent = `${qty} ${qty === 1 ? 'objeto' : 'objetos'}`;
  });
}

function renderProblemCard(problem, number, container) {
  const { groups, perGroup, total, scenario } = problem;
  const spokenText = `Reparte ${total} ${scenario.itemPlural} en partes iguales entre ${groups} ${scenario.containerPlural}. ¿Cuántas le tocan a cada ${scenario.containerSing}?`;

  const card = document.createElement('article');
  card.className = 'share-card';
  card.dataset.id = problem.id;

  const basketsHTML = problem.baskets.map((_, idx) => `
    <div class="basket-card" data-basket-idx="${idx}" role="button" tabindex="0">
      <span class="basket-title">${scenario.icon} ${scenario.containerSing} ${idx + 1}</span>
      <div class="basket-items"></div>
      <span class="basket-count">0 objetos</span>
    </div>
  `).join('');

  card.innerHTML = `
    <div class="share-problem-header">
      <span class="item-num">${number}</span>
      <p class="problem-text">
        Reparte <strong>${total} ${scenario.itemPlural}</strong> en partes iguales entre
        <strong>${groups} ${scenario.containerPlural}</strong>.
      </p>
    </div>

    <div class="tray-box">
      <div class="tray-header">
        <span class="tray-count">Quedan ${total} en la bandeja</span>
        <button type="button" class="reset-tray-btn">↺ Reiniciar reparto</button>
      </div>
      <div class="tray-items"></div>
    </div>

    <div class="baskets-grid">${basketsHTML}</div>

    <div class="share-answer-bar">
      <span class="question-label">¿Cuántas le tocan a cada ${scenario.containerSing}?</span>
      <div class="answer-controls">
        <div class="num-slot" data-expected="${perGroup}" data-value="" role="button" tabindex="0"></div>
        <span class="correction-hint"></span>
      </div>
    </div>
  `;



  card.querySelector('.reset-tray-btn').addEventListener('click', () => {
    problem.trayRemaining = problem.total;
    problem.baskets.fill(0);
    updateCardVisuals(card, problem);
  });

  card.querySelectorAll('.basket-card').forEach(bCard => {
    const idx = Number(bCard.dataset.basketIdx);
    bCard.addEventListener('click', (e) => {
      if (e.target.classList.contains('emoji-token') && problem.baskets[idx] > 0) {
        problem.baskets[idx]--;
        problem.trayRemaining++;
      } else if (problem.trayRemaining > 0) {
        problem.trayRemaining--;
        problem.baskets[idx]++;
      }
      updateCardVisuals(card, problem);
    });
  });

  const slot = card.querySelector('.num-slot');
  slot.addEventListener('click', () => setActiveSlot(slot));

  updateCardVisuals(card, problem);
  container.appendChild(card);
}

function gradeProblems() {
  let correctCount = 0;

  state.problems.forEach(problem => {
    const card = document.querySelector(`.share-card[data-id="${problem.id}"]`);
    const slot = card.querySelector('.num-slot');
    const hint = card.querySelector('.correction-hint');

    card.classList.remove('row-ok', 'row-bad');
    slot.classList.remove('slot-ok', 'slot-bad');
    hint.classList.remove('show');

    const userAns = slot.dataset.value !== '' ? Number(slot.dataset.value) : null;
    const basketsEqual = problem.trayRemaining === 0 && problem.baskets.every(q => q === problem.perGroup);
    const numberOk = userAns === problem.perGroup;

    if (numberOk && basketsEqual) {
      correctCount++;
      card.classList.add('row-ok');
      slot.classList.add('slot-ok');
    } else {
      card.classList.add('row-bad');
      slot.classList.add(numberOk ? 'slot-ok' : 'slot-bad');
      hint.textContent = !basketsEqual
        ? `Reparte todas en partes iguales (${problem.perGroup} en cada ${problem.scenario.containerSing})`
        : `Eran ${problem.perGroup} por ${problem.scenario.containerSing}`;
      hint.classList.add('show');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  let stars = '⭐⭐⭐';
  let sub = '¡Excelente! Repartiste todo en partes iguales.';

  if (pct < 60) {
    stars = '⭐';
    sub = 'Asegúrate de vaciar la bandeja y que todos tengan la misma cantidad.';
  } else if (pct < 100) {
    stars = '⭐⭐';
    sub = '¡Muy bien! Revisa los marcados en rojo.';
  }

  document.getElementById('score-stars').textContent = stars;
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = sub;

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

initDigitKeypad();
generateProblems();
