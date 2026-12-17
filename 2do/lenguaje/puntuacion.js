const state = {
  count: 5,
  mode: 'all', // 'all' | 'caps' | 'signs' | 'comma'
  items: [],
  activeSlot: null
};

const CAPS_SENTENCES = [
  { words: ['el', 'domingo', 'mi', 'amiga', 'sofía', 'viajó', 'a', 'querétaro', 'con', 'su', 'perro', 'max.'], capsIdx: [0, 4, 7, 11] },
  { words: ['ayer', 'mateo', 'y', 'valentina', 'visitaron', 'el', 'museo', 'en', 'guadalajara.'], capsIdx: [0, 1, 3, 8] },
  { words: ['mi', 'gato', 'bigotes', 'duerme', 'en', 'la', 'casa', 'de', 'la', 'abuela', 'elena.'], capsIdx: [0, 2, 10] },
  { words: ['en', 'septiembre', 'diego', 'y', 'camila', 'fueron', 'de', 'paseo', 'a', 'oaxaca.'], capsIdx: [0, 2, 4, 9] },
  { words: ['la', 'maestra', 'laura', 'nos', 'leyó', 'un', 'cuento', 'sobre', 'méxico.'], capsIdx: [0, 2, 8] },
  { words: ['mi', 'primo', 'santiago', 'tiene', 'una', 'tortuga', 'llamada', 'lula.'], capsIdx: [0, 2, 7] },
  { words: ['el', 'sábado', 'fuimos', 'al', 'parque', 'con', 'renata', 'y', 'sebastián.'], capsIdx: [0, 6, 8] },
  { words: ['mi', 'tío', 'carlos', 'vive', 'cerca', 'de', 'monterrey', 'con', 'su', 'perra', 'nala.'], capsIdx: [0, 2, 6, 10] }  ,
  { words: new Array('hoy', 'andrés', 'y', 'valeria', 'fueron', 'a', 'nadar', 'a', 'cancún.'), capsIdx: new Array(0, 1, 3, 8) },
  { words: new Array('mi', 'perrita', 'canela', 'juega', 'con', 'emilio', 'en', 'puebla.'), capsIdx: new Array(0, 2, 5, 7) },
  { words: new Array('el', 'martes', 'la', 'doctora', 'mariana', 'revisó', 'a', 'tomás.'), capsIdx: new Array(0, 4, 7) },
  { words: new Array('en', 'diciembre', 'lucía', 'viajará', 'a', 'veracruz', 'con', 'gael.'), capsIdx: new Array(0, 2, 5, 7) },
  { words: new Array('mi', 'gatito', 'pelusa', 'persigue', 'a', 'la', 'perra', 'chispa.'), capsIdx: new Array(0, 2, 7) },
  { words: new Array('el', 'viernes', 'joaquín', 'visitó', 'el', 'zoológico', 'de', 'toluca.'), capsIdx: new Array(0, 2, 7) },
  { words: new Array('mi', 'abuelo', 'pedro', 'vive', 'en', 'mérida', 'con', 'su', 'loro', 'paco.'), capsIdx: new Array(0, 2, 5, 9) },
  { words: new Array('ayer', 'paula', 'y', 'rodrigo', 'comieron', 'tacos', 'en', 'zibatá.'), capsIdx: new Array(0, 1, 3, 7) }
];

const SIGNS_SENTENCES = [
  { open: '¿', text: 'Cómo se llama tu mejor amiga', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Qué alegría verte de nuevo', close: '!', hint: 'Expresa emoción: lleva ¡ al inicio y ! al final.' },
  { open: '¿', text: 'Cuántos años vas a cumplir', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Cuidado con el escalón', close: '!', hint: 'Es una advertencia o exclamación: lleva ¡ y !.' },
  { open: '¿', text: 'Dónde dejaste tu cuaderno azul', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Ganamos el partido de futbol', close: '!', hint: 'Expresa entusiasmo: lleva ¡ al inicio y ! al final.' },
  { open: '¿', text: 'A qué hora empieza la película', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Qué pastel tan delicioso', close: '!', hint: 'Expresa sorpresa o gusto: lleva ¡ y !.' }  ,
  { open: '¿', text: 'Cuál es tu color favorito', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Qué bonito te quedó ese dibujo', close: '!', hint: 'Expresa admiración: lleva ¡ al inicio y ! al final.' },
  { open: '¿', text: 'Quieres jugar a las escondidas', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Feliz cumpleaños amiga', close: '!', hint: 'Expresa alegría: lleva ¡ al inicio y ! al final.' },
  { open: '¿', text: 'Quién se comió la última galleta', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Qué rápido corre ese caballo', close: '!', hint: 'Expresa asombro: lleva ¡ al inicio y ! al final.' },
  { open: '¿', text: 'A dónde iremos de vacaciones', close: '?', hint: 'Es una pregunta: lleva ¿ al inicio y ? al final.' },
  { open: '¡', text: 'Por fin llegamos a la playa', close: '!', hint: 'Expresa emoción: lleva ¡ al inicio y ! al final.' }
];

const COMMA_SENTENCES = [
  {
    parts: ['En mi mochila guardé lápiz', 'goma', 'sacapuntas y colores'],
    expected: [',', ',', '.'],
    hint: 'Separa los elementos de la lista con comas (,) y cierra con punto (.).'
  },
  {
    parts: ['En la frutería compramos manzanas', 'plátanos', 'fresas y uvas'],
    expected: [',', ',', '.'],
    hint: 'Usa coma (,) entre cada fruta y punto (.) al final de la oración.'
  },
  {
    parts: ['Mis animales favoritos son el perro', 'el gato', 'el conejo y el delfín'],
    expected: [',', ',', '.'],
    hint: 'Coloca coma (,) después de perro y gato, y punto (.) al terminar.'
  },
  {
    parts: ['Para hacer el pastel necesitamos harina', 'huevos', 'leche y azúcar'],
    expected: [',', ',', '.'],
    hint: 'Separa los ingredientes con comas (,) y termina con punto (.).'
  },
  {
    parts: ['En el parque vi palomas', 'ardillas', 'mariposas y patos'],
    expected: [',', ',', '.'],
    hint: 'Pon coma (,) entre los animales de la lista y punto (.) al final.'
  },
  {
    parts: ['Hoy jugamos escondidas', 'atrapadas', 'cuerda y pelota'],
    expected: [',', ',', '.'],
    hint: 'Separa los juegos con comas (,) y cierra la oración con punto (.).'
  }  ,
  {
    parts: new Array('En el zoológico vimos leones', 'jirafas', 'elefantes y monos'),
    expected: new Array(',', ',', '.'),
    hint: 'Separa los animales con comas (,) y cierra con punto (.).'
  },
  {
    parts: new Array('Mis colores favoritos son rojo', 'azul', 'verde y amarillo'),
    expected: new Array(',', ',', '.'),
    hint: 'Usa coma (,) entre cada color y punto (.) al final.'
  },
  {
    parts: new Array('En mi cuarto tengo cama', 'escritorio', 'silla y librero'),
    expected: new Array(',', ',', '.'),
    hint: 'Coloca coma (,) después de cama y escritorio, y punto (.) al terminar.'
  },
  {
    parts: new Array('Para ir a la playa llevo traje', 'toalla', 'gorra y bloqueador'),
    expected: new Array(',', ',', '.'),
    hint: 'Separa los objetos de la lista con comas (,) y cierra con punto (.).'
  },
  {
    parts: new Array('En el jardín nacieron rosas', 'girasoles', 'tulipanes y margaritas'),
    expected: new Array(',', ',', '.'),
    hint: 'Pon coma (,) entre las flores y punto (.) al final de la oración.'
  },
  {
    parts: new Array('Desayunamos jugo de naranja', 'fruta', 'pan tostado y leche'),
    expected: new Array(',', ',', '.'),
    hint: 'Separa los alimentos con comas (,) y cierra con punto (.).'
  },
  {
    parts: new Array('Mis amigos del salón son Sofía', 'Mateo', 'Camila y Diego'),
    expected: new Array(',', ',', '.'),
    hint: 'Separa los nombres con comas (,) y termina con punto (.).'
  },
  {
    parts: new Array('En la caja guardé carritos', 'muñecos', 'pelotas y bloques'),
    expected: new Array(',', ',', '.'),
    hint: 'Usa coma (,) entre los juguetes y punto (.) al terminar.'
  }
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function capitalizeFirst(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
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
  document.querySelectorAll('.punct-slot').forEach(s => s.classList.remove('active-slot'));
  state.activeSlot = slot;
  if (slot) slot.classList.add('active-slot');
}

function focusNextEmptySlot(currentSlot) {
  const allSlots = Array.from(document.querySelectorAll('.punct-slot'));
  const idx = allSlots.indexOf(currentSlot);
  for (let i = idx + 1; i < allSlots.length; i++) {
    if (allSlots[i].dataset.value === '') {
      setActiveSlot(allSlots[i]);
      return;
    }
  }
}
function initPunctKeypad() {
  const rowEl = document.getElementById('punct-keys-row');
  rowEl.innerHTML = '';

  const signs = ['¿', '?', '¡', '!', ',', '.'];
  signs.forEach(sign => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'punct-key';
    btn.textContent = sign;
    btn.addEventListener('click', () => handleSignInput(sign));
    rowEl.appendChild(btn);
  });

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'punct-key clear-key';
  clearBtn.textContent = '⌫';
  clearBtn.setAttribute('aria-label', 'Borrar signo');
  clearBtn.addEventListener('click', handleClearSign);
  rowEl.appendChild(clearBtn);
}

function handleSignInput(sign) {
  if (!state.activeSlot) return;
  state.activeSlot.dataset.value = sign;
  state.activeSlot.textContent = sign;
  state.activeSlot.classList.add('filled');
  state.activeSlot.classList.remove('slot-ok', 'slot-bad');
  focusNextEmptySlot(state.activeSlot);
}

function handleClearSign() {
  if (!state.activeSlot) return;
  state.activeSlot.dataset.value = '';
  state.activeSlot.textContent = '';
  state.activeSlot.classList.remove('filled', 'slot-ok', 'slot-bad');
}

function generateExercises() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('lang-list');
  listEl.innerHTML = '';
  state.items = [];
  state.activeSlot = null;

  const capsPool = shuffleArray(CAPS_SENTENCES);
  const signsPool = shuffleArray(SIGNS_SENTENCES);
  const commaPool = shuffleArray(COMMA_SENTENCES);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.mode === 'caps') type = 'caps';
    else if (state.mode === 'signs') type = 'signs';
    else if (state.mode === 'comma') type = 'comma';
    else type = ['caps', 'signs', 'comma'][i % 3];

    let data;
    if (type === 'caps') data = capsPool[i % capsPool.length];
    else if (type === 'signs') data = signsPool[i % signsPool.length];
    else data = commaPool[i % commaPool.length];

    const item = { id: i, type, data, selectedWords: new Set() };
    state.items.push(item);
    renderLangCard(item, i + 1, listEl);
  }

  const firstSlot = listEl.querySelector('.punct-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function renderLangCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  if (item.type === 'caps') {
    const wordsHTML = item.data.words.map((w, idx) =>
      `<span class="word-chip" data-idx="${idx}" data-raw="${w}" role="button" tabindex="0">${w}</span>`
    ).join('');

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-caps">Ejercicio ${number} · Mayúsculas (toca las palabras)</span>
        <span class="correction-hint"></span>
      </div>
      <div class="sentence-stage">${wordsHTML}</div>`;

    card.querySelectorAll('.word-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const idx = Number(chip.dataset.idx);
        const raw = chip.dataset.raw;
        chip.classList.remove('chip-ok', 'chip-bad');

        if (item.selectedWords.has(idx)) {
          item.selectedWords.delete(idx);
          chip.classList.remove('capitalized');
          chip.textContent = raw;
        } else {
          item.selectedWords.add(idx);
          chip.classList.add('capitalized');
          chip.textContent = capitalizeFirst(raw);
        }
      });
    });
  } else if (item.type === 'signs') {
    const s = item.data;
    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-signs">Ejercicio ${number} · Signos de pregunta o exclamación</span>
        <span class="correction-hint"></span>
      </div>
      <div class="sentence-stage">
        <span class="punct-slot" data-expected="${s.open}" data-value="" role="button" tabindex="0"></span>
        <span>${s.text}</span>
        <span class="punct-slot" data-expected="${s.close}" data-value="" role="button" tabindex="0"></span>
      </div>`;
  } else {
    const c = item.data;
    let bodyHTML = '';
    c.parts.forEach((part, idx) => {
      bodyHTML += `<span>${part}</span>`;
      if (idx < c.expected.length) {
        bodyHTML += `<span class="punct-slot" data-expected="${c.expected[idx]}" data-value="" role="button" tabindex="0"></span>`;
      }
    });

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-comma">Ejercicio ${number} · Comas en listas y punto final</span>
        <span class="correction-hint"></span>
      </div>
      <div class="sentence-stage">${bodyHTML}</div>`;
  }

  card.querySelectorAll('.punct-slot').forEach(slot => {
    slot.addEventListener('click', () => setActiveSlot(slot));
  });

  container.appendChild(card);
}

function gradeExercises() {
  let correctCount = 0;

  state.items.forEach(item => {
    const card = document.querySelector(`.lang-card[data-id="${item.id}"]`);
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    let allGood = true;

    if (item.type === 'caps') {
      const expectedSet = new Set(item.data.capsIdx);
      card.querySelectorAll('.word-chip').forEach(chip => {
        chip.classList.remove('chip-ok', 'chip-bad');
        const idx = Number(chip.dataset.idx);
        const isSelected = item.selectedWords.has(idx);
        const shouldBeCap = expectedSet.has(idx);

        if (isSelected && shouldBeCap) {
          chip.classList.add('chip-ok');
        } else if (isSelected !== shouldBeCap) {
          chip.classList.add('chip-bad');
          allGood = false;
        }
      });

      if (!allGood) {
        const expectedWords = item.data.capsIdx.map(i => capitalizeFirst(item.data.words[i])).join(', ');
        hint.textContent = `Van con mayúscula: ${expectedWords}`;
        hint.classList.add('show');
      }
    } else {
      card.querySelectorAll('.punct-slot').forEach(slot => {
        slot.classList.remove('slot-ok', 'slot-bad');
        const ok = slot.dataset.value === slot.dataset.expected;
        slot.classList.add(ok ? 'slot-ok' : 'slot-bad');
        if (!ok) allGood = false;
      });

      if (!allGood) {
        hint.textContent = item.data.hint;
        hint.classList.add('show');
      }
    }

    if (allGood) {
      correctCount++;
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Usas muy bien las mayúsculas y los signos.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

initPunctKeypad();
generateExercises();
