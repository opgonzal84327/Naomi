const state = {
  count: 5,
  mode: 'all', // 'all' | 'sort' | 'hunt'
  items: []
};

const COMMON_NOUNS = [
  'perro', 'gato', 'niña', 'escuela', 'pelota', 'árbol',
  'mesa', 'libro', 'ciudad', 'abuela', 'tortuga', 'parque',
  'lápiz', 'zapato', 'maestra', 'casa', 'flor', 'río',
  'montaña', 'playa', 'hermano', 'doctor', 'bicicleta', 'cuaderno',
  'ventana', 'puerta', 'nube', 'estrella', 'caballo', 'mariposa',
  'pastel', 'juguete', 'tienda', 'camión', 'reloj', 'silla'
];

const PROPER_NOUNS = [
  'Sofía', 'Mateo', 'Querétaro', 'Max', 'México', 'Valentina',
  'Bigotes', 'Guadalajara', 'Diego', 'Luna', 'Monterrey', 'Camila',
  'Oaxaca', 'Nala', 'Santiago', 'Elena', 'Lula', 'Carlos',
  'Zibatá', 'Puebla', 'Renata', 'Sebastián', 'Mérida', 'Pelusa',
  'Toby', 'Cancún', 'Andrés', 'Valeria', 'Toluca', 'Canela',
  'Veracruz', 'Manchas', 'Emilio', 'Mariana', 'Chispa', 'Joaquín'
];

const HUNT_SENTENCES = [
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['Mi', 'amiga', 'Sofía', 'viajó', 'a', 'Querétaro', 'con', 'su', 'perro', 'Max.'],
    expectedIdx:[2, 5, 9],
    hint: 'Los sustantivos propios son: Sofía, Querétaro y Max.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['El', 'gato', 'duerme', 'sobre', 'la', 'mesa', 'de', 'la', 'casa.'],
    expectedIdx:[1, 5, 8],
    hint: 'Los sustantivos comunes son: gato, mesa y casa.'
  },
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['Ayer', 'Mateo', 'y', 'Valentina', 'visitaron', 'el', 'museo', 'en', 'Oaxaca.'],
    expectedIdx:[1, 3, 8],
    hint: 'Los sustantivos propios son: Mateo, Valentina y Oaxaca.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['La', 'maestra', 'guardó', 'el', 'libro', 'y', 'el', 'lápiz', 'en', 'la', 'mochila.'],
    expectedIdx:[1, 4, 7, 10],
    hint: 'Los sustantivos comunes son: maestra, libro, lápiz y mochila.'
  },
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['La', 'abuela', 'Elena', 'cuida', 'a', 'la', 'tortuga', 'Lula', 'en', 'Guadalajara.'],
    expectedIdx:[2, 7, 9],
    hint: 'Los sustantivos propios son: Elena, Lula y Guadalajara.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['Un', 'pájaro', 'cantó', 'en', 'el', 'árbol', 'del', 'parque.'],
    expectedIdx:[1, 5, 7],
    hint: 'Los sustantivos comunes son: pájaro, árbol y parque.'
  },
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['Mi', 'primo', 'Diego', 'adoptó', 'un', 'gatito', 'llamado', 'Bigotes.'],
    expectedIdx:[2, 7],
    hint: 'Los sustantivos propios son: Diego y Bigotes.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['Los', 'niños', 'juegan', 'con', 'la', 'pelota', 'en', 'la', 'escuela.'],
    expectedIdx:[1, 5, 8],
    hint: 'Los sustantivos comunes son: niños, pelota y escuela.'
  }  ,
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['El', 'sábado', 'Renata', 'y', 'Sebastián', 'fueron', 'al', 'parque', 'en', 'Puebla.'],
    expectedIdx: new Array(2, 4, 9),
    hint: 'Los sustantivos propios son: Renata, Sebastián y Puebla.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['El', 'doctor', 'revisó', 'la', 'garganta', 'del', 'niño', 'en', 'el', 'hospital.'],
    expectedIdx: new Array(1, 4, 6, 9),
    hint: 'Los sustantivos comunes son: doctor, garganta, niño y hospital.'
  },
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['Mi', 'perrita', 'Canela', 'juega', 'con', 'el', 'gatito', 'Pelusa', 'en', 'Mérida.'],
    expectedIdx: new Array(2, 7, 9),
    hint: 'Los sustantivos propios son: Canela, Pelusa y Mérida.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['La', 'mariposa', 'voló', 'cerca', 'de', 'la', 'ventana', 'de', 'mi', 'cuarto.'],
    expectedIdx: new Array(1, 6, 9),
    hint: 'Los sustantivos comunes son: mariposa, ventana y cuarto.'
  },
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['Hoy', 'Andrés', 'y', 'Valeria', 'compraron', 'dulces', 'en', 'Veracruz.'],
    expectedIdx: new Array(1, 3, 7),
    hint: 'Los sustantivos propios son: Andrés, Valeria y Veracruz.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['Mi', 'hermano', 'guardó', 'su', 'bicicleta', 'junto', 'a', 'la', 'puerta.'],
    expectedIdx: new Array(1, 4, 8),
    hint: 'Los sustantivos comunes son: hermano, bicicleta y puerta.'
  },
  {
    targetType: 'propios',
    prompt: 'Toca los sustantivos PROPIOS en la oración:',
    words: ['La', 'maestra', 'Mariana', 'felicitó', 'a', 'Emilio', 'por', 'su', 'dibujo.'],
    expectedIdx: new Array(2, 5),
    hint: 'Los sustantivos propios son: Mariana y Emilio.'
  },
  {
    targetType: 'comunes',
    prompt: 'Toca los sustantivos COMUNES en la oración:',
    words: ['En', 'la', 'playa', 'vimos', 'cangrejos', 'en', 'la', 'arena', 'y', 'barcos', 'en', 'el', 'mar.'],
    expectedIdx: new Array(2, 4, 7, 9, 12),
    hint: 'Los sustantivos comunes son: playa, cangrejos, arena, barcos y mar.'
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
function generateExercises() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('nouns-list');
  listEl.innerHTML = '';
  state.items = [];

  const huntPool = shuffleArray(HUNT_SENTENCES);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.mode === 'sort') type = 'sort';
    else if (state.mode === 'hunt') type = 'hunt';
    else type = i % 2 === 0 ? 'sort' : 'hunt';

    if (type === 'sort') {
      const commonPick = shuffleArray(COMMON_NOUNS).slice(0, 3).map(w => ({ word: w, kind: 'common' }));
      const properPick = shuffleArray(PROPER_NOUNS).slice(0, 3).map(w => ({ word: w, kind: 'proper' }));
      const words = shuffleArray([...commonPick, ...properPick]);

      const item = {
        id: i,
        type: 'sort',
        words,
        selectedWordIdx: null,
        placements: Array(words.length).fill(null) // 'common' | 'proper' | null
      };
      state.items.push(item);
      renderSortCard(item, i + 1, listEl);
    } else {
      const data = huntPool[i % huntPool.length];
      const item = {
        id: i,
        type: 'hunt',
        data,
        selectedIndices: new Set()
      };
      state.items.push(item);
      renderHuntCard(item, i + 1, listEl);
    }
  }
}

function renderSortCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  const bankHTML = item.words.map((obj, idx) =>
    `<button type="button" class="noun-token" data-idx="${idx}">${obj.word}</button>`
  ).join('');

  card.innerHTML = `
    <div class="lang-header">
      <span class="lang-badge lb-caps">Ejercicio ${number} · Clasifica en las cajas (toca palabra + caja)</span>
      <span class="correction-hint"></span>
    </div>
    <div class="noun-bank">${bankHTML}</div>
    <div class="noun-buckets">
      <div class="noun-bucket bucket-common" data-bucket="common">
        <div class="bucket-header">📦 Sustantivos Comunes</div>
        <div class="bucket-items"></div>
      </div>
      <div class="noun-bucket bucket-proper" data-bucket="proper">
        <div class="bucket-header">⭐ Sustantivos Propios</div>
        <div class="bucket-items"></div>
      </div>
    </div>`;

  const updateSortUI = () => {
    card.querySelectorAll('.noun-token').forEach(btn => {
      const idx = Number(btn.dataset.idx);
      btn.classList.toggle('selected-token', item.selectedWordIdx === idx);
      btn.classList.toggle('placed-hidden', item.placements[idx] !== null);
    });

    ['common', 'proper'].forEach(kind => {
      const box = card.querySelector(`.noun-bucket[data-bucket="${kind}"] .bucket-items`);
      box.innerHTML = '';
      item.placements.forEach((placedKind, idx) => {
        if (placedKind === kind) {
          const chip = document.createElement('span');
          chip.className = 'bucket-chip';
          chip.dataset.idx = idx;
          chip.textContent = `${item.words[idx].word} ✕`;
          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            item.placements[idx] = null;
            updateSortUI();
          });
          box.appendChild(chip);
        }
      });
    });
  };

  card.querySelectorAll('.noun-token').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      item.selectedWordIdx = item.selectedWordIdx === idx ? null : idx;
      updateSortUI();
    });
  });

  card.querySelectorAll('.noun-bucket').forEach(bucket => {
    bucket.addEventListener('click', () => {
      if (item.selectedWordIdx === null) return;
      item.placements[item.selectedWordIdx] = bucket.dataset.bucket;
      item.selectedWordIdx = null;
      updateSortUI();
    });
  });

  container.appendChild(card);
}

function renderHuntCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  const badgeCls = item.data.targetType === 'propios' ? 'lb-signs' : 'lb-comma';
  const wordsHTML = item.data.words.map((w, idx) =>
    `<span class="word-chip" data-idx="${idx}" role="button" tabindex="0">${w}</span>`
  ).join('');

  card.innerHTML = `
    <div class="lang-header">
      <span class="lang-badge ${badgeCls}">Ejercicio ${number} · ${item.data.prompt}</span>
      <span class="correction-hint"></span>
    </div>
    <div class="sentence-stage">${wordsHTML}</div>`;

  card.querySelectorAll('.word-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const idx = Number(chip.dataset.idx);
      chip.classList.remove('chip-ok', 'chip-bad');
      if (item.selectedIndices.has(idx)) {
        item.selectedIndices.delete(idx);
        chip.classList.remove('capitalized');
      } else {
        item.selectedIndices.add(idx);
        chip.classList.add('capitalized');
      }
    });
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

    if (item.type === 'sort') {
      const allPlaced = item.placements.every(p => p !== null);
      if (!allPlaced) allGood = false;

      card.querySelectorAll('.bucket-chip').forEach(chip => {
        const idx = Number(chip.dataset.idx);
        const ok = item.placements[idx] === item.words[idx].kind;
        chip.classList.remove('chip-ok', 'chip-bad');
        chip.classList.add(ok ? 'chip-ok' : 'chip-bad');
        if (!ok) allGood = false;
      });

      if (!allGood) {
        hint.textContent = 'Coloca todas las palabras en su caja correcta (Comunes en minúscula, Propios con mayúscula).';
        hint.classList.add('show');
      }
    } else {
      const expectedSet = new Set(item.data.expectedIdx);
      card.querySelectorAll('.word-chip').forEach(chip => {
        chip.classList.remove('chip-ok', 'chip-bad');
        const idx = Number(chip.dataset.idx);
        const isSel = item.selectedIndices.has(idx);
        const isExp = expectedSet.has(idx);

        if (isSel && isExp) chip.classList.add('chip-ok');
        else if (isSel !== isExp) {
          chip.classList.add('chip-bad');
          allGood = false;
        }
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
    ? '¡Excelente! Distingues muy bien los sustantivos comunes y propios.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

generateExercises();
