const state = {
  count: 5,
  mode: 'all', // 'all' | 'describe' | 'hunt'
  items: []
};

const DESCRIBE_QUESTIONS = [
  { before: 'La 🍓 fresa madura es ', after: '.', answer: 'roja y dulce', options: ['roja y dulce', 'azul y salada', 'cuadrada y dura'] },
  { before: 'El 🐘 elefante es un animal muy ', after: '.', answer: 'grande y pesado', options: ['grande y pesado', 'pequeño y ligero', 'delgado y veloz'] },
  { before: 'La 🐢 tortuga camina de forma ', after: '.', answer: 'lenta y tranquila', options: ['lenta y tranquila', 'rápida y ruidosa', 'alta y brillante'] },
  { before: 'El 🍋 limón amarillo tiene un sabor ', after: '.', answer: 'ácido', options: ['ácido', 'dulce', 'salado'] },
  { before: 'La ❄️ nieve de la montaña está muy ', after: '.', answer: 'fría y blanca', options: ['fría y blanca', 'caliente y negra', 'seca y verde'] },
  { before: 'El 🦁 león de la selva es ', after: '.', answer: 'fuerte y valiente', options: ['fuerte y valiente', 'tímido y pequeño', 'lento y morado'] },
  { before: 'La ☁️ nube del cielo parece ', after: '.', answer: 'suave y esponjosa', options: ['suave y esponjosa', 'dura y filosa', 'pesada y metálica'] },
  { before: 'El 🌵 cactus del desierto tiene espinas ', after: '.', answer: 'picudas', options: ['picudas', 'suaves', 'líquidas'] }  ,
  { before: 'El 🍦 helado de fresa está muy ', after: '.', answer: 'frío y cremoso', options: ['frío y cremoso', 'caliente y duro', 'picante y seco'] },
  { before: 'La 🦒 jirafa del zoológico tiene un cuello ', after: '.', answer: 'largo y alto', options: ['largo y alto', 'corto y redondo', 'ancho y azul'] },
  { before: 'El 🪨 ladrillo de la pared es ', after: '.', answer: 'duro y pesado', options: ['duro y pesado', 'suave y ligero', 'líquido y dulce'] },
  { before: 'El 🐇 conejo blanco tiene orejas ', after: '.', answer: 'largas y suaves', options: ['largas y suaves', 'duras y verdes', 'cuadradas y frías'] },
  { before: 'La 🐝 abeja trabajadora es un insecto ', after: '.', answer: 'pequeño y rayado', options: ['pequeño y rayado', 'enorme y morado', 'pesado y lento'] },
  { before: 'El 🌶️ chile rojo de la salsa es muy ', after: '.', answer: 'picoso', options: ['picoso', 'dulce', 'helado'] },
  { before: 'La 🌙 luna llena en la noche se ve ', after: '.', answer: 'redonda y brillante', options: ['redonda y brillante', 'triangular y oscura', 'cuadrada y seca'] },
  { before: 'El 🐊 cocodrilo del río tiene dientes ', after: '.', answer: 'filosos', options: ['filosos', 'esponjosos', 'blandos'] },
  { before: 'La 🍯 miel de abeja es ', after: '.', answer: 'dulce y pegajosa', options: ['dulce y pegajosa', 'salada y dura', 'amarga y seca'] },
  { before: 'El 🚂 tren antiguo es muy ', after: '.', answer: 'largo y ruidoso', options: ['largo y ruidoso', 'corto y silencioso', 'blando y ligero'] },
  { before: 'La 🪶 pluma del pájaro es ', after: '.', answer: 'ligera y suave', options: ['ligera y suave', 'pesada y filosa', 'dura y fría'] },
  { before: 'El 🍉 trozo de sandía fresca está ', after: '.', answer: 'jugoso y dulce', options: ['jugoso y dulce', 'seco y salado', 'picante y duro'] }
];

const HUNT_ADJ_SENTENCES = [
  {
    words: ['El', 'perro', 'pequeño', 'duerme', 'en', 'su', 'cama', 'suave.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: pequeño (cómo es el perro) y suave (cómo es la cama).'
  },
  {
    words: ['La', 'niña', 'alegre', 'lleva', 'un', 'vestido', 'azul.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: alegre (cómo está la niña) y azul (cómo es el vestido).'
  },
  {
    words: ['Comimos', 'una', 'manzana', 'roja', 'y', 'jugosa', 'en', 'el', 'recreo.'],
    expectedIdx: new Array(3, 5),
    hint: 'Los adjetivos son: roja y jugosa (describen a la manzana).'
  },
  {
    words: ['Un', 'gato', 'negro', 'saltó', 'sobre', 'la', 'barda', 'alta.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: negro (cómo es el gato) y alta (cómo es la barda).'
  },
  {
    words: ['Mi', 'abuelo', 'cariñoso', 'nos', 'contó', 'un', 'cuento', 'divertido.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: cariñoso y divertido.'
  },
  {
    words: ['El', 'sol', 'brillante', 'calienta', 'la', 'arena', 'seca.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: brillante (cómo es el sol) y seca (cómo es la arena).'
  },
  {
    words: ['Vimos', 'un', 'árbol', 'gigante', 'con', 'hojas', 'verdes.'],
    expectedIdx: new Array(3, 6),
    hint: 'Los adjetivos son: gigante (cómo es el árbol) y verdes (cómo son las hojas).'
  },
  {
    words: ['La', 'sopa', 'caliente', 'está', 'en', 'el', 'plato', 'hondo.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: caliente y hondo.'
  }  ,
  {
    words: ['La', 'mariposa', 'amarilla', 'voló', 'hacia', 'la', 'flor', 'bonita.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: amarilla (cómo es la mariposa) y bonita (cómo es la flor).'
  },
  {
    words: ['Mi', 'hermano', 'menor', 'rompió', 'su', 'juguete', 'nuevo.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: menor y nuevo.'
  },
  {
    words: ['Bebimos', 'agua', 'fresca', 'en', 'un', 'vaso', 'limpio.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: fresca (cómo está el agua) y limpio (cómo está el vaso).'
  },
  {
    words: ['El', 'payaso', 'gracioso', 'tiene', 'unos', 'zapatos', 'grandes.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: gracioso y grandes.'
  },
  {
    words: ['La', 'tortuga', 'lenta', 'cruzó', 'el', 'camino', 'largo.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: lenta (cómo es la tortuga) y largo (cómo es el camino).'
  },
  {
    words: ['Guardé', 'mis', 'lápices', 'cortos', 'en', 'la', 'caja', 'roja.'],
    expectedIdx: new Array(3, 7),
    hint: 'Los adjetivos son: cortos y roja.'
  },
  {
    words: ['El', 'pastel', 'dulce', 'tiene', 'un', 'betún', 'blanco.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: dulce (cómo es el pastel) y blanco (cómo es el betún).'
  },
  {
    words: ['Una', 'ardilla', 'traviesa', 'subió', 'por', 'el', 'tronco', 'grueso.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: traviesa y grueso.'
  },
  {
    words: ['El', 'día', 'soleado', 'invita', 'a', 'jugar', 'en', 'el', 'pasto', 'verde.'],
    expectedIdx: new Array(2, 9),
    hint: 'Los adjetivos son: soleado y verde.'
  },
  {
    words: ['Compré', 'una', 'almohada', 'blanda', 'para', 'mi', 'cuarto', 'ordenado.'],
    expectedIdx: new Array(3, 7),
    hint: 'Los adjetivos son: blanda y ordenado.'
  },
  {
    words: ['El', 'caballo', 'veloz', 'saltó', 'la', 'cerca', 'vieja.'],
    expectedIdx: new Array(2, 6),
    hint: 'Los adjetivos son: veloz (cómo es el caballo) y vieja (cómo es la cerca).'
  },
  {
    words: ['La', 'noche', 'oscura', 'se', 'llenó', 'de', 'estrellas', 'pequeñas.'],
    expectedIdx: new Array(2, 7),
    hint: 'Los adjetivos son: oscura y pequeñas.'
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
  const listEl = document.getElementById('adj-list');
  listEl.innerHTML = '';
  state.items = [];

  const descPool = shuffleArray(DESCRIBE_QUESTIONS);
  const huntPool = shuffleArray(HUNT_ADJ_SENTENCES);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.mode === 'describe') type = 'describe';
    else if (state.mode === 'hunt') type = 'hunt';
    else type = i % 2 === 0 ? 'describe' : 'hunt';

    const data = type === 'describe'
      ? descPool[i % descPool.length]
      : huntPool[i % huntPool.length];

    const item = {
      id: i,
      type,
      data,
      selectedOption: null,
      selectedIndices: new Set()
    };

    state.items.push(item);
    renderAdjCard(item, i + 1, listEl);
  }
}

function renderAdjCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  if (item.type === 'describe') {
    const q = item.data;
    const btnsHTML = shuffleArray(q.options).map(opt =>
      `<button type="button" class="syllable-btn" data-opt="${opt}">${opt}</button>`
    ).join('');

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-caps">Ejercicio ${number} · Elige el adjetivo que mejor lo describe</span>
        <span class="correction-hint"></span>
      </div>
      <div class="ortho-sentence">
        <span>${q.before}</span><span class="blank-pill">______</span><span>${q.after}</span>
      </div>
      <div class="syllable-choices">${btnsHTML}</div>`;

    const pill = card.querySelector('.blank-pill');
    card.querySelectorAll('.syllable-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.syllable-btn').forEach(b => b.classList.remove('selected', 'choice-ok', 'choice-bad'));
        pill.classList.remove('pill-ok', 'pill-bad');
        btn.classList.add('selected');
        item.selectedOption = btn.dataset.opt;
        pill.textContent = btn.dataset.opt;
      });
    });
  } else {
    const wordsHTML = item.data.words.map((w, idx) =>
      `<span class="word-chip" data-idx="${idx}" role="button" tabindex="0">${w}</span>`
    ).join('');

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-signs">Ejercicio ${number} · Toca los adjetivos calificativos en la oración</span>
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
  }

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

    if (item.type === 'describe') {
      const expected = item.data.answer;
      const isOk = item.selectedOption === expected;
      const pill = card.querySelector('.blank-pill');
      pill.classList.remove('pill-ok', 'pill-bad');
      pill.classList.add(isOk ? 'pill-ok' : 'pill-bad');

      card.querySelectorAll('.syllable-btn').forEach(btn => {
        btn.classList.remove('choice-ok', 'choice-bad');
        if (btn.dataset.opt === item.selectedOption) {
          btn.classList.add(isOk ? 'choice-ok' : 'choice-bad');
        }
      });

      if (!isOk) {
        allGood = false;
        hint.textContent = `Era: "${expected}"`;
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
    ? '¡Excelente! Sabes identificar muy bien los adjetivos calificativos.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

generateExercises();
