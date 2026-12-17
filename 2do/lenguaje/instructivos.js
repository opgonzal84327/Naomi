const state = {
  count: 3,
  category: 'all', // 'all' | 'receta' | 'manualidad'
  items: []
};

const INSTRUCTIVOS_DATA = [
  {
    category: 'receta',
    title: '🥪 Cómo preparar un sándwich de jamón',
    materials: 'Ingredientes: 2 rebanadas de pan, mayonesa, 1 rebanada de jamón y queso.',
    steps: new Array(
      'Primero, unta un poco de mayonesa en las dos rebanadas de pan.',
      'Después, coloca la rebanada de jamón y el queso encima de un pan.',
      'Luego, tapa el sándwich con la otra rebanada de pan.',
      'Finalmente, pártelo por la mitad con cuidado y disfruta.'
    )
  },
  {
    category: 'receta',
    title: '🍋 Cómo hacer agua fresca de limón',
    materials: 'Ingredientes: 1 jarra con agua, 4 limones, azúcar y una cuchara.',
    steps: new Array(
      'Primero, parte los limones por la mitad con ayuda de un adulto.',
      'Después, exprime el jugo de los limones dentro de la jarra con agua.',
      'Luego, agrega dos cucharadas de azúcar y mezcla muy bien.',
      'Finalmente, sirve el agua fresca en un vaso con hielo.'
    )
  },
  {
    category: 'receta',
    title: '🥣 Cómo servir cereal con leche y plátano',
    materials: 'Ingredientes: 1 tazón, cereal, leche fría y 1 plátano.',
    steps: new Array(
      'Primero, vacía tu cereal favorito dentro del tazón limpio.',
      'Después, agrega la leche fría hasta cubrir el cereal.',
      'Luego, corta el plátano en rodajas y ponlas encima.',
      'Finalmente, toma una cuchara y desayuna.'
    )
  },
  {
    category: 'receta',
    title: '🍓 Cómo preparar brochetas de frutas',
    materials: 'Ingredientes: palitos de madera, fresas, uvas y trozos de melón.',
    steps: new Array(
      'Primero, lava muy bien todas las frutas con agua limpia.',
      'Después, corta el melón en cuadritos pequeños.',
      'Luego, inserta en el palito una fresa, una uva y un cuadrito de melón.',
      'Finalmente, acomoda las brochetas en un plato para compartir.'
    )
  },
  {
    category: 'manualidad',
    title: '🌱 Cómo plantar una semilla en un vaso',
    materials: 'Materiales: 1 vaso de plástico, tierra húmeda, 2 semillas de frijol y agua.',
    steps: new Array(
      'Primero, llena el vaso con tierra húmeda hasta la mitad.',
      'Después, haz un hoyito con tu dedo y coloca las semillas de frijol.',
      'Luego, cubre las semillas suavemente con un poco más de tierra.',
      'Finalmente, pon el vaso cerca de una ventana y riégalo con poquita agua.'
    )
  },
  {
    category: 'manualidad',
    title: '🦷 Cómo cepillarse bien los dientes',
    materials: 'Materiales: cepillo dental, pasta de dientes y un vaso con agua.',
    steps: new Array(
      'Primero, pon una gotita de pasta dental sobre tu cepillo.',
      'Después, cepilla los dientes de arriba hacia abajo y en círculos.',
      'Luego, enjuaga tu boca con agua limpia y escupe en el lavabo.',
      'Finalmente, lava tu cepillo y guárdalo en su lugar.'
    )
  },
  {
    category: 'manualidad',
    title: '✈️ Cómo hacer un avión de papel',
    materials: 'Materiales: 1 hoja de papel rectangular.',
    steps: new Array(
      'Primero, dobla la hoja a lo largo por la mitad y vuelve a abrirla.',
      'Después, dobla las dos esquinas superiores hacia la línea del centro.',
      'Luego, dobla los bordes inclinados otra vez hacia el centro para formar la punta.',
      'Finalmente, dobla las alas hacia afuera y lánzalo a volar.'
    )
  },
  {
    category: 'manualidad',
    title: '🧼 Cómo lavarse correctamente las manos',
    materials: 'Materiales: agua limpia, jabón y una toalla seca.',
    steps: new Array(
      'Primero, moja tus manos con agua limpia y ponte jabón.',
      'Después, talla tus palmas, entre los dedos y las uñas durante 20 segundos.',
      'Luego, enjuaga tus manos con agua hasta quitar toda la espuma.',
      'Finalmente, seca tus manos con una toalla limpia.'
    )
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
setupOptionGroup('category-selector', (val) => state.category = val);

document.getElementById('generate-btn').addEventListener('click', generateExercises);
document.getElementById('grade-btn').addEventListener('click', gradeExercises);
function generateExercises() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('inst-list');
  listEl.innerHTML = '';
  state.items = [];

  const filtered = state.category === 'all'
    ? INSTRUCTIVOS_DATA
    : INSTRUCTIVOS_DATA.filter(item => item.category === state.category);

  const pool = shuffleArray(filtered);

  for (let i = 0; i < state.count; i++) {
    const data = pool[i % pool.length];
    const indexedSteps = data.steps.map((text, correctIdx) => ({ text, correctIdx }));

    // Asegurar que no salgan ya ordenados por casualidad
    let shuffledSteps = shuffleArray(indexedSteps);
    if (shuffledSteps.every((s, idx) => s.correctIdx === idx)) {
      shuffledSteps.reverse();
    }

    const item = {
      id: i,
      data,
      shuffledSteps,
      orderedIndices: new Array() // Guarda índices dentro de shuffledSteps en el orden elegido
    };

    state.items.push(item);
    renderInstCard(item, i + 1, listEl);
  }
}

function renderInstCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  card.innerHTML = `
    <div class="lang-header">
      <span class="lang-badge lb-caps">Instructivo ${number} · ${item.data.title}</span>
      <span class="correction-hint"></span>
    </div>
    <div class="inst-materials">${item.data.materials}</div>
    <div class="ordered-zone">
      <span class="zone-label">✅ Tus pasos ordenados (toca un paso arriba para regresarlo):</span>
      <div class="ordered-list" style="display:flex; flex-direction:column; gap:8px;"></div>
    </div>
    <div class="pool-zone">
      <span class="zone-label">🔀 Pasos desordenados (toca el siguiente paso correcto):</span>
      <div class="pool-list" style="display:flex; flex-direction:column; gap:8px;"></div>
    </div>`;

  const orderedListEl = card.querySelector('.ordered-list');
  const poolListEl = card.querySelector('.pool-list');

  const updateCardUI = () => {
    orderedListEl.innerHTML = '';
    poolListEl.innerHTML = '';

    // Dibujar pasos ya elegidos arriba
    item.orderedIndices.forEach((shufIdx, orderPos) => {
      const stepObj = item.shuffledSteps[shufIdx];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-card placed';
      btn.dataset.shufIdx = shufIdx;
      btn.innerHTML = `<span class="step-num-badge">${orderPos + 1}</span><span>${stepObj.text}</span>`;

      btn.addEventListener('click', () => {
        item.orderedIndices.splice(orderPos, 1);
        updateCardUI();
      });

      orderedListEl.appendChild(btn);
    });

    // Dibujar pasos pendientes abajo
    const usedSet = new Set(item.orderedIndices);
    item.shuffledSteps.forEach((stepObj, shufIdx) => {
      if (usedSet.has(shufIdx)) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-card';
      btn.innerHTML = `<span>⬜</span><span>${stepObj.text}</span>`;

      btn.addEventListener('click', () => {
        item.orderedIndices.push(shufIdx);
        updateCardUI();
      });

      poolListEl.appendChild(btn);
    });
  };

  updateCardUI();
  container.appendChild(card);
}

function gradeExercises() {
  let correctCount = 0;

  state.items.forEach(item => {
    const card = document.querySelector(`.lang-card[data-id="${item.id}"]`);
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    const totalSteps = item.data.steps.length;
    let allGood = item.orderedIndices.length === totalSteps;

    card.querySelectorAll('.ordered-list .step-card').forEach((btn, orderPos) => {
      btn.classList.remove('step-ok', 'step-bad');
      const shufIdx = Number(btn.dataset.shufIdx);
      const expectedPos = item.shuffledSteps[shufIdx].correctIdx;

      if (orderPos === expectedPos) {
        btn.classList.add('step-ok');
      } else {
        btn.classList.add('step-bad');
        allGood = false;
      }
    });

    if (allGood) {
      correctCount++;
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
      hint.textContent = item.orderedIndices.length < totalSteps
        ? 'Faltan pasos por ordenar.'
        : 'Revisa los pasos marcados en rojo (fíjate en Primero, Después, Luego, Finalmente).';
      hint.classList.add('show');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} instructivos correctos`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Ordenaste todos los instructivos a la perfección.'
    : 'Revisa los pasos en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

generateExercises();
