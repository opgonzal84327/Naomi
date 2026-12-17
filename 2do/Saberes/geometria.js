const state = {
  count: 6,
  mode: 'all', // 'all' | '2d' | '3d'
  items: [],
  activeSlot: null
};

const SHAPES_2D = [
  {
    name: 'Triángulo',
    sides: 3,
    vertices: 3,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="60,16 104,98 16,98" fill="#dbeafe" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="60" cy="16" r="5" fill="#dc2626"/><circle cx="104" cy="98" r="5" fill="#dc2626"/><circle cx="16" cy="98" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Cuadrado',
    sides: 4,
    vertices: 4,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <rect x="24" y="24" width="72" height="72" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>
            <circle cx="24" cy="24" r="5" fill="#dc2626"/><circle cx="96" cy="24" r="5" fill="#dc2626"/>
            <circle cx="96" cy="96" r="5" fill="#dc2626"/><circle cx="24" cy="96" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Rectángulo',
    sides: 4,
    vertices: 4,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <rect x="14" y="34" width="92" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
            <circle cx="14" cy="34" r="5" fill="#dc2626"/><circle cx="106" cy="34" r="5" fill="#dc2626"/>
            <circle cx="106" cy="86" r="5" fill="#dc2626"/><circle cx="14" cy="86" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Rombo',
    sides: 4,
    vertices: 4,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="60,14 102,60 60,106 18,60" fill="#fce7f3" stroke="#db2777" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="60" cy="14" r="5" fill="#dc2626"/><circle cx="102" cy="60" r="5" fill="#dc2626"/>
            <circle cx="60" cy="106" r="5" fill="#dc2626"/><circle cx="18" cy="60" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Trapecio',
    sides: 4,
    vertices: 4,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="36,30 84,30 106,90 14,90" fill="#ede9fe" stroke="#7c3aed" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="36" cy="30" r="5" fill="#dc2626"/><circle cx="84" cy="30" r="5" fill="#dc2626"/>
            <circle cx="106" cy="90" r="5" fill="#dc2626"/><circle cx="14" cy="90" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Pentágono',
    sides: 5,
    vertices: 5,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="60,14 106,48 88,102 32,102 14,48" fill="#e0e7ff" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="60" cy="14" r="5" fill="#dc2626"/><circle cx="106" cy="48" r="5" fill="#dc2626"/>
            <circle cx="88" cy="102" r="5" fill="#dc2626"/><circle cx="32" cy="102" r="5" fill="#dc2626"/><circle cx="14" cy="48" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Hexágono',
    sides: 6,
    vertices: 6,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="60,12 102,36 102,84 60,108 18,84 18,36" fill="#ccfbf1" stroke="#0d9488" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="60" cy="12" r="5" fill="#dc2626"/><circle cx="102" cy="36" r="5" fill="#dc2626"/><circle cx="102" cy="84" r="5" fill="#dc2626"/>
            <circle cx="60" cy="108" r="5" fill="#dc2626"/><circle cx="18" cy="84" r="5" fill="#dc2626"/><circle cx="18" cy="36" r="5" fill="#dc2626"/>
          </svg>`
  },
  {
    name: 'Círculo',
    sides: 0,
    vertices: 0,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <circle cx="60" cy="60" r="44" fill="#fee2e2" stroke="#dc2626" stroke-width="4"/>
          </svg>`
  }
];
const SOLIDS_3D = [
  {
    name: 'Cubo',
    surfaceType: 'planas',
    flatFaces: 6,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="24,42 74,42 74,92 24,92" fill="#dbeafe" stroke="#2563eb" stroke-width="3.5" stroke-linejoin="round"/>
            <polygon points="24,42 46,22 96,22 74,42" fill="#93c5fd" stroke="#2563eb" stroke-width="3.5" stroke-linejoin="round"/>
            <polygon points="74,42 96,22 96,72 74,92" fill="#60a5fa" stroke="#2563eb" stroke-width="3.5" stroke-linejoin="round"/>
          </svg>`
  },
  {
    name: 'Prisma rectangular',
    surfaceType: 'planas',
    flatFaces: 6,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="16,48 80,48 80,92 16,92" fill="#dcfce7" stroke="#16a34a" stroke-width="3.5" stroke-linejoin="round"/>
            <polygon points="16,48 38,28 102,28 80,48" fill="#86efac" stroke="#16a34a" stroke-width="3.5" stroke-linejoin="round"/>
            <polygon points="80,48 102,28 102,72 80,92" fill="#4ade80" stroke="#16a34a" stroke-width="3.5" stroke-linejoin="round"/>
          </svg>`
  },
  {
    name: 'Pirámide cuadrangular',
    surfaceType: 'planas',
    flatFaces: 5,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="60,16 18,86 76,96" fill="#fef3c7" stroke="#d97706" stroke-width="3.5" stroke-linejoin="round"/>
            <polygon points="60,16 76,96 102,76" fill="#fcd34d" stroke="#d97706" stroke-width="3.5" stroke-linejoin="round"/>
          </svg>`
  },
  {
    name: 'Cilindro',
    surfaceType: 'ambas',
    flatFaces: 2,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <path d="M30,32 L30,88 A30,12 0 0,0 90,88 L90,32 Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>
            <ellipse cx="60" cy="32" rx="30" ry="12" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3.5"/>
          </svg>`
  },
  {
    name: 'Cono',
    surfaceType: 'ambas',
    flatFaces: 1,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <path d="M60,16 L26,88 A34,12 0 0,0 94,88 Z" fill="#fce7f3" stroke="#db2777" stroke-width="3.5" stroke-linejoin="round"/>
            <ellipse cx="60" cy="88" rx="34" ry="12" fill="#fbcfe8" stroke="#db2777" stroke-width="3" stroke-dasharray="4 3"/>
          </svg>`
  },
  {
    name: 'Esfera',
    surfaceType: 'curva',
    flatFaces: 0,
    svg: `<svg viewBox="0 0 120 120" width="120" height="120">
            <circle cx="60" cy="60" r="42" fill="#fee2e2" stroke="#dc2626" stroke-width="3.5"/>
            <ellipse cx="60" cy="60" rx="42" ry="14" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 4"/>
          </svg>`
  }
];

const RIDDLES = [
  { text: 'Tengo 3 lados rectos y 3 vértices. ¿Quién soy?', answer: 'Triángulo', options: ['Triángulo', 'Cuadrado', 'Círculo'] },
  { text: 'Tengo 5 lados y 5 vértices como una casita. ¿Quién soy?', answer: 'Pentágono', options: ['Hexágono', 'Pentágono', 'Trapecio'] },
  { text: 'No tengo lados rectos ni vértices y soy totalmente redondo. ¿Quién soy?', answer: 'Círculo', options: ['Rombo', 'Círculo', 'Óvalo'] },
  { text: 'Soy un cuerpo redondo que rueda y no tengo ninguna cara plana. ¿Quién soy?', answer: 'Esfera', options: ['Cilindro', 'Esfera', 'Cono'] },
  { text: 'Tengo 2 caras planas circulares (arriba y abajo) y una cara curva que rueda. ¿Quién soy?', answer: 'Cilindro', options: ['Cubo', 'Pirámide', 'Cilindro'] },
  { text: 'Tengo 6 caras planas iguales con forma de cuadrado, como un dado. ¿Quién soy?', answer: 'Cubo', options: ['Cubo', 'Cono', 'Esfera'] },
  { text: 'Tengo 6 lados y 6 vértices como las celdas de un panal. ¿Quién soy?', answer: 'Hexágono', options: ['Pentágono', 'Hexágono', 'Rectángulo'] },
  { text: 'Tengo 1 sola cara plana circular y termino en una punta arriba. ¿Quién soy?', answer: 'Cono', options: ['Cono', 'Esfera', 'Cubo'] }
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
    generateExercises();
  });
}

setupOptionGroup('count-selector', (val) => state.count = Number(val));
setupOptionGroup('mode-selector', (val) => state.mode = val);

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
  const nextVal = digitStr;
  state.activeSlot.dataset.value = nextVal;
  state.activeSlot.textContent = nextVal;
  state.activeSlot.classList.add('filled');
  state.activeSlot.classList.remove('slot-ok', 'slot-bad');
  focusNextEmptySlot(state.activeSlot);
}

function handleBackspace() {
  if (!state.activeSlot) return;
  state.activeSlot.dataset.value = '';
  state.activeSlot.textContent = '';
  state.activeSlot.classList.remove('filled', 'slot-ok', 'slot-bad');
}

function generateExercises() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('geo-list');
  listEl.innerHTML = '';
  state.items = [];
  state.activeSlot = null;

  const pool2D = shuffleArray(SHAPES_2D);
  const pool3D = shuffleArray(SOLIDS_3D);
  const poolRiddles = shuffleArray(RIDDLES);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.mode === '2d') type = '2d';
    else if (state.mode === '3d') type = '3d';
    else type = ['2d', '3d', 'riddle'][i % 3];

    let data;
    if (type === '2d') data = pool2D[i % pool2D.length];
    else if (type === '3d') data = pool3D[i % pool3D.length];
    else data = poolRiddles[i % poolRiddles.length];

    const item = { id: i, type, data, selectedChoice: null };
    state.items.push(item);
    renderGeoCard(item, i + 1, listEl);
  }

  const firstSlot = listEl.querySelector('.num-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function renderGeoCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'geo-card';
  card.dataset.id = item.id;

  if (item.type === '2d') {
    const s = item.data;
    card.innerHTML = `
      <div class="geo-header">
        <span class="geo-badge gb-2d">Ejercicio ${number} · Figura plana (2D)</span>
        <span class="correction-hint"></span>
      </div>
      <div class="geo-body">
        <div class="svg-stage">${s.svg}</div>
        <div class="geo-controls">
          <p class="geo-title">Figura: ${s.name}</p>
          <div class="geo-inputs-row">
            <div class="geo-field">
              <span>Lados rectos:</span>
              <div class="num-slot" data-field="sides" data-expected="${s.sides}" data-value="" role="button" tabindex="0"></div>
            </div>
            <div class="geo-field">
              <span>Vértices (esquinas):</span>
              <div class="num-slot" data-field="vertices" data-expected="${s.vertices}" data-value="" role="button" tabindex="0"></div>
            </div>
          </div>
        </div>
      </div>`;
  } else if (item.type === '3d') {
    const s = item.data;
    card.innerHTML = `
      <div class="geo-header">
        <span class="geo-badge gb-3d">Ejercicio ${number} · Cuerpo geométrico (3D)</span>
        <span class="correction-hint"></span>
      </div>
      <div class="geo-body">
        <div class="svg-stage">${s.svg}</div>
        <div class="geo-controls">
          <p class="geo-title">Cuerpo: ${s.name}</p>
          <div class="geo-choice-group" role="group" aria-label="Tipo de caras">
            <button type="button" class="geo-choice-btn" data-choice="planas">Solo caras planas</button>
            <button type="button" class="geo-choice-btn" data-choice="curva">Solo cara curva</button>
            <button type="button" class="geo-choice-btn" data-choice="ambas">Planas y curvas</button>
          </div>
          <div class="geo-inputs-row">
            <div class="geo-field">
              <span>¿Cuántas caras planas tiene?</span>
              <div class="num-slot" data-field="flatFaces" data-expected="${s.flatFaces}" data-value="" role="button" tabindex="0"></div>
            </div>
          </div>
        </div>
      </div>`;
  } else {
    const r = item.data;
    const btnsHTML = shuffleArray(r.options).map(opt =>
      `<button type="button" class="geo-choice-btn" data-choice="${opt}">${opt}</button>`
    ).join('');

    card.innerHTML = `
      <div class="geo-header">
        <span class="geo-badge gb-riddle">Ejercicio ${number} · Adivinanza geométrica</span>
        <span class="correction-hint"></span>
      </div>
      <div class="geo-controls">
        <p class="geo-title">🤔 "${r.text}"</p>
        <div class="geo-choice-group">${btnsHTML}</div>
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
    const card = document.querySelector(`.geo-card[data-id="${item.id}"]`);
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    let allGood = true;
    const notes = [];

    card.querySelectorAll('.num-slot').forEach(slot => {
      slot.classList.remove('slot-ok', 'slot-bad');
      const ok = slot.dataset.value !== '' && Number(slot.dataset.value) === Number(slot.dataset.expected);
      slot.classList.add(ok ? 'slot-ok' : 'slot-bad');
      if (!ok) {
        allGood = false;
        notes.push(`era ${slot.dataset.expected}`);
      }
    });

    if (item.type === '3d' || item.type === 'riddle') {
      const expectedChoice = item.type === '3d' ? item.data.surfaceType : item.data.answer;
      const choiceOk = item.selectedChoice === expectedChoice;

      card.querySelectorAll('.geo-choice-btn').forEach(btn => {
        btn.classList.remove('choice-ok', 'choice-bad');
        if (btn.dataset.choice === item.selectedChoice) {
          btn.classList.add(choiceOk ? 'choice-ok' : 'choice-bad');
        }
      });

      if (!choiceOk) {
        allGood = false;
        notes.unshift(`respuesta: ${expectedChoice}`);
      }
    }

    if (allGood) {
      correctCount++;
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
      hint.textContent = `Revisa (${notes.join(', ')})`;
      hint.classList.add('show');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Dominas las figuras y los cuerpos geométricos.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

initDigitKeypad();
generateExercises();
