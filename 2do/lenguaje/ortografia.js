const state = {
  count: 6,
  rule: 'all', // 'all' | 'rmb' | 'gce' | 'split'
  items: []
};

const RMB_QUESTIONS = [
  { before: 'Mi 🐶 pe', after: 'o corre rápido en el parque.', answer: 'rr', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'La 🐸 ', after: 'ana saltó hacia el charco.', answer: 'r', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'El 🚗 ca', after: 'o rojo es de mi tío.', answer: 'rr', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'La 🍐 pe', after: 'a verde está muy dulce.', answer: 'r', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'En la fiesta tocamos el 🥁 ta', after: 'or.', answer: 'mb', options: ['mb', 'nv'], ruleName: 'mb / mp' },
  { before: 'Acampamos en el 🏕️ ca', after: 'o el domingo.', answer: 'mp', options: ['mp', 'np'], ruleName: 'mb / mp' },
  { before: 'Cuando llueve saco mi ☂️ so', after: 'rilla.', answer: 'mb', options: ['mb', 'nb'], ruleName: 'mb / mp' },
  { before: 'El 🎺 tro', after: 'etista toca una canción.', answer: 'mp', options: ['mp', 'np'], ruleName: 'mb / mp' },
  { before: 'Me puse mi 🧥 cha', after: 'arra porque hace frío.', answer: 'm', options: ['m', 'n'], ruleName: 'r / rr' },
  { before: 'El 🦁 león tiene una 👑 co', after: 'ona dorada.', answer: 'r', options: ['r', 'rr'], ruleName: 'r / rr' }  ,
  { before: 'El castillo tiene una 🏰 to', after: 'e muy alta.', answer: 'rr', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'El pájaro se posó en la 🌿 ', after: 'ama del árbol.', answer: 'r', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'Me puse mi 🧢 go', after: 'a azul para el sol.', answer: 'rr', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'Me lavé la 😊 ca', after: 'a con agua y jabón.', answer: 'r', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'Sonó la 🔔 ca', after: 'ana de la escuela.', answer: 'mp', options: ['mp', 'np'], ruleName: 'mb / mp' },
  { before: 'El mago sacó un conejo de su 🎩 so', after: 'rero.', answer: 'mb', options: ['mb', 'nv'], ruleName: 'mb / mp' },
  { before: 'Encendimos la 💡 lá', after: 'ara de la sala.', answer: 'mp', options: ['mp', 'np'], ruleName: 'mb / mp' },
  { before: 'Escribí mi ✏️ no', after: 're en la libreta.', answer: 'mb', options: ['mb', 'nb'], ruleName: 'mb / mp' },
  { before: 'El 🚂 fe', after: 'ocarril viaja por las vías.', answer: 'rr', options: ['r', 'rr'], ruleName: 'r / rr' },
  { before: 'El 🚑 bo', after: 'ero apagó el fuego rápido.', answer: 'mb', options: ['mb', 'nv'], ruleName: 'mb / mp' }
];

const GCE_QUESTIONS = [
  { before: 'El 🐧 pin', after: 'no nada en el agua helada.', answer: 'güi', options: ['gui', 'güi', 'ge'], ruleName: 'gue / gui / güe / güi' },
  { before: 'Mi 🎸 ', after: 'tarra tiene seis cuerdas.', answer: 'gui', options: ['gui', 'güi', 'gi'], ruleName: 'gue / gui / güe / güi' },
  { before: 'La 🦅 á', after: 'la vuela muy alto.', answer: 'gui', options: ['gui', 'güi', 'gi'], ruleName: 'gue / gui / güe / güi' },
  { before: 'La 🦢 ci', after: 'ña tiene el cuello largo.', answer: 'güe', options: ['gue', 'güe', 'ge'], ruleName: 'gue / gui / güe / güi' },
  { before: 'Jugamos con la 🪅 man', after: 'ra en el jardín.', answer: 'gue', options: ['gue', 'güe', 'ge'], ruleName: 'gue / gui / güe / güi' },
  { before: 'El 🐭 ratón come un trozo de 🧀 ', after: 'so.', answer: 'que', options: ['que', 'ce', 'ke'], ruleName: 'ce / ci / que / qui' },
  { before: 'En la fiesta apagamos las 🎂 ', after: 'nce velas.', answer: 'qui', options: ['qui', 'ci', 'ki'], ruleName: 'ce / ci / que / qui' },
  { before: 'La 🦓 ', after: 'bra tiene rayas blancas y negras.', answer: 'ce', options: ['ce', 'que', 'se'], ruleName: 'ce / ci / que / qui' },
  { before: 'Fuimos al 🎬 ', after: 'ne a ver una película.', answer: 'ci', options: ['ci', 'qui', 'si'], ruleName: 'ce / ci / que / qui' },
  { before: 'El ☀️ sol brilla en el ', after: 'elo azul.', answer: 'ci', options: ['ci', 'qui', 'si'], ruleName: 'ce / ci / que / qui' }  ,
  { before: 'Guardamos el paraguas en el ☂️ para', after: 'ro.', answer: 'güe', options: ['gue', 'güe', 'ge'], ruleName: 'gue / gui / güe / güi' },
  { before: 'Mi 🧸 ju', after: 'te favorito es un robot.', answer: 'gue', options: ['gue', 'güe', 'ge'], ruleName: 'gue / gui / güe / güi' },
  { before: 'Las 🐜 hormigas viven en el hormi', after: 'ro.', answer: 'gue', options: ['gue', 'güe', 'ge'], ruleName: 'gue / gui / güe / güi' },
  { before: 'El perrito 🐕 len', after: 'ta saca su lengua al correr.', answer: 'güi', options: ['gui', 'güi', 'gi'], ruleName: 'gue / gui / güe / güi' },
  { before: 'El 🧙‍♂️ mago prepara una pó', after: 'ma mágica.', answer: 'ci', options: ['ci', 'qui', 'si'], ruleName: 'ce / ci / que / qui' },
  { before: 'Llegó un 📦 pa', after: 'te grande por correo.', answer: 'que', options: ['que', 'ce', 'ke'], ruleName: 'ce / ci / que / qui' },
  { before: 'Caminamos entre los árboles del 🌲 bos', after: '.', answer: 'que', options: ['que', 'ce', 'ke'], ruleName: 'ce / ci / que / qui' },
  { before: 'Me cepillo los dientes con mi 🪥 ', after: 'pillo.', answer: 'ce', options: ['ce', 'que', 'se'], ruleName: 'ce / ci / que / qui' },
  { before: 'Mi abuela prepara la comida en la 🍳 co', after: 'na.', answer: 'ci', options: ['ci', 'qui', 'si'], ruleName: 'ce / ci / que / qui' },
  { before: 'Fuimos a ver a los payasos al 🎪 ', after: 'rco.', answer: 'ci', options: ['ci', 'qui', 'si'], ruleName: 'ce / ci / que / qui' }
];

const SPLIT_SENTENCES = [
  { words: ['El', 'gato', 'subió', 'al', 'árbol.'] },
  { words: ['Mi', 'mamá', 'horneó', 'un', 'pastel.'] },
  { words: ['La', 'tortuga', 'camina', 'muy', 'despacio.'] },
  { words: ['Los', 'niños', 'juegan', 'en', 'el', 'patio.'] },
  { words: ['Hoy', 'comimos', 'sopa', 'de', 'verduras.'] },
  { words: ['El', 'perro', 'duerme', 'en', 'su', 'cama.'] },
  { words: ['Una', 'mariposa', 'voló', 'sobre', 'la', 'flor.'] },
  { words: ['Mañana', 'iremos', 'de', 'paseo', 'al', 'parque.'] }  ,
  { words: new Array('El', 'conejo', 'come', 'una', 'zanahoria', 'fresca.') },
  { words: new Array('Mis', 'amigos', 'saltan', 'la', 'cuerda', 'juntos.') },
  { words: new Array('La', 'luna', 'brilla', 'en', 'la', 'noche.') },
  { words: new Array('Compré', 'un', 'helado', 'de', 'fresa', 'dulce.') },
  { words: new Array('El', 'pájaro', 'azul', 'construyó', 'su', 'nido.') },
  { words: new Array('Hoy', 'leímos', 'un', 'libro', 'de', 'animales.') },
  { words: new Array('La', 'abeja', 'amarilla', 'vuela', 'entre', 'flores.') },
  { words: new Array('Mi', 'hermana', 'dibuja', 'con', 'colores', 'nuevos.') },
  { words: new Array('El', 'barco', 'navega', 'por', 'el', 'mar.') },
  { words: new Array('Todos', 'lavamos', 'las', 'manos', 'antes', 'de', 'comer.') }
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
setupOptionGroup('rule-selector', (val) => state.rule = val);

document.getElementById('generate-btn').addEventListener('click', generateExercises);
document.getElementById('grade-btn').addEventListener('click', gradeExercises);
function generateExercises() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('ortho-list');
  listEl.innerHTML = '';
  state.items = [];

  const rmbPool = shuffleArray(RMB_QUESTIONS);
  const gcePool = shuffleArray(GCE_QUESTIONS);
  const splitPool = shuffleArray(SPLIT_SENTENCES);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.rule === 'rmb') type = 'rmb';
    else if (state.rule === 'gce') type = 'gce';
    else if (state.rule === 'split') type = 'split';
    else type = ['rmb', 'gce', 'split'][i % 3];

    let data;
    if (type === 'rmb') data = rmbPool[i % rmbPool.length];
    else if (type === 'gce') data = gcePool[i % gcePool.length];
    else data = splitPool[i % splitPool.length];

    const item = {
      id: i,
      type,
      data,
      selectedOption: null,
      userCuts: new Set()
    };

    state.items.push(item);
    renderOrthoCard(item, i + 1, listEl);
  }
}

function renderOrthoCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  if (item.type === 'rmb' || item.type === 'gce') {
    const q = item.data;
    const badgeCls = item.type === 'rmb' ? 'lb-caps' : 'lb-signs';
    const btnsHTML = shuffleArray(q.options).map(opt =>
      `<button type="button" class="syllable-btn" data-opt="${opt}">${opt}</button>`
    ).join('');

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge ${badgeCls}">Ejercicio ${number} · Regla: ${q.ruleName}</span>
        <span class="correction-hint"></span>
      </div>
      <div class="ortho-sentence">
        <span>${q.before}</span><span class="blank-pill">___</span><span>${q.after}</span>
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
    const words = item.data.words;
    const joinedText = words.join('');
    const expectedCuts = new Set();

    let accIndex = 0;
    for (let w = 0; w < words.length - 1; w++) {
      accIndex += words[w].length;
      expectedCuts.add(accIndex - 1);
    }
    item.expectedCuts = expectedCuts;

    let charsHTML = '';
    for (let c = 0; c < joinedText.length; c++) {
      charsHTML += `<span class="letter-char">${joinedText[c]}</span>`;
      if (c < joinedText.length - 1) {
        charsHTML += `<span class="cut-gap" data-gap="${c}" role="button" tabindex="0" aria-label="Separar aquí"></span>`;
      }
    }

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-comma">Ejercicio ${number} · Tijeras de palabras (toca donde se separan)</span>
        <span class="correction-hint"></span>
      </div>
      <div class="scissors-stage">${charsHTML}</div>`;

    card.querySelectorAll('.cut-gap').forEach(gap => {
      gap.addEventListener('click', () => {
        const idx = Number(gap.dataset.gap);
        gap.classList.remove('gap-ok', 'gap-bad');
        if (item.userCuts.has(idx)) {
          item.userCuts.delete(idx);
          gap.classList.remove('cut-active');
        } else {
          item.userCuts.add(idx);
          gap.classList.add('cut-active');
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

    if (item.type === 'rmb' || item.type === 'gce') {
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
      card.querySelectorAll('.cut-gap').forEach(gap => {
        gap.classList.remove('gap-ok', 'gap-bad');
        const idx = Number(gap.dataset.gap);
        const userHas = item.userCuts.has(idx);
        const shouldHave = item.expectedCuts.has(idx);

        if (userHas && shouldHave) {
          gap.classList.add('gap-ok');
        } else if (userHas !== shouldHave) {
          gap.classList.add('gap-bad');
          allGood = false;
        }
      });

      if (!allGood) {
        hint.textContent = `Así se separa: "${item.data.words.join(' ')}"`;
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
    ? '¡Excelente! Dominas las reglas de ortografía y separación.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

generateExercises();
