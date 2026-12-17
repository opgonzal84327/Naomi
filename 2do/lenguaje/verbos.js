const state = {
  count: 5,
  mode: 'all', // 'all' | 'identify' | 'conjugate'
  items: []
};

const IDENTIFY_TENSE_QUESTIONS = [
  {
    before: 'Ayer mi perro Max ',
    verb: 'corrió',
    after: ' por todo el jardín.',
    answer: 'Pasado',
    hint: 'La palabra "Ayer" y el verbo "corrió" indican que ya ocurrió (Pasado).'
  },
  {
    before: 'Hoy la maestra Laura ',
    verb: 'lee',
    after: ' un cuento muy divertido.',
    answer: 'Presente',
    hint: 'La palabra "Hoy" y el verbo "lee" indican que ocurre ahora (Presente).'
  },
  {
    before: 'Mañana Sofía y Mateo ',
    verb: 'visitarán',
    after: ' a sus abuelos.',
    answer: 'Futuro',
    hint: 'La palabra "Mañana" y el verbo "visitarán" indican que pasará después (Futuro).'
  },
  {
    before: 'Anoche nosotros ',
    verb: 'cenamos',
    after: ' quesadillas de queso.',
    answer: 'Pasado',
    hint: '"Anoche" y "cenamos" indican una acción terminada en el Pasado.'
  },
  {
    before: 'Ahora mismo los niños ',
    verb: 'juegan',
    after: ' en el patio de la escuela.',
    answer: 'Presente',
    hint: '"Ahora mismo" y "juegan" indican el momento Presente.'
  },
  {
    before: 'El próximo domingo ',
    verb: 'iremos',
    after: ' de paseo al parque.',
    answer: 'Futuro',
    hint: '"El próximo domingo" e "iremos" hablan del Futuro.'
  },
  {
    before: 'La semana pasada Valentina ',
    verb: 'pintó',
    after: ' un paisaje bonito.',
    answer: 'Pasado',
    hint: '"La semana pasada" y "pintó" ocurrieron en el Pasado.'
  },
  {
    before: 'En este momento mi gato ',
    verb: 'duerme',
    after: ' sobre el sillón.',
    answer: 'Presente',
    hint: '"En este momento" y "duerme" ocurren en el Presente.'
  },
  {
    before: 'Más tarde Diego ',
    verb: 'escribirá',
    after: ' una carta para su mamá.',
    answer: 'Futuro',
    hint: '"Más tarde" y "escribirá" indican una acción en el Futuro.'
  }  ,
  {
    before: 'Ayer mi hermano ',
    verb: 'construyó',
    after: ' una torre muy alta con bloques.',
    answer: 'Pasado',
    hint: 'La palabra "Ayer" y el verbo "construyó" indican que ya ocurrió (Pasado).'
  },
  {
    before: 'Hoy la cocinera ',
    verb: 'prepara',
    after: ' una sopa de verduras deliciosa.',
    answer: 'Presente',
    hint: 'La palabra "Hoy" y el verbo "prepara" indican que ocurre ahora (Presente).'
  },
  {
    before: 'Mañana por la tarde nosotros ',
    verb: 'sembraremos',
    after: ' flores en el jardín.',
    answer: 'Futuro',
    hint: '"Mañana por la tarde" y "sembraremos" indican que pasará después (Futuro).'
  },
  {
    before: 'El domingo pasado mi familia ',
    verb: 'comió',
    after: ' en un restaurante cerca de aquí.',
    answer: 'Pasado',
    hint: '"El domingo pasado" y "comió" indican una acción terminada en el Pasado.'
  },
  {
    before: 'En este instante las aves ',
    verb: 'cantan',
    after: ' en las ramas del árbol.',
    answer: 'Presente',
    hint: '"En este instante" y "cantan" indican el momento Presente.'
  },
  {
    before: 'La próxima semana el doctor ',
    verb: 'revisará',
    after: ' los dientes de mi primo.',
    answer: 'Futuro',
    hint: '"La próxima semana" y "revisará" hablan del Futuro.'
  },
  {
    before: 'Hace un rato la lluvia ',
    verb: 'mojó',
    after: ' todas las banquetas de la calle.',
    answer: 'Pasado',
    hint: '"Hace un rato" y "mojó" ocurrieron en el Pasado.'
  },
  {
    before: 'Ahorita mismo yo ',
    verb: 'dibujo',
    after: ' un cohete espacial en mi libreta.',
    answer: 'Presente',
    hint: '"Ahorita mismo" y "dibujo" ocurren en el Presente.'
  },
  {
    before: 'El mes que viene mis primos ',
    verb: 'viajarán',
    after: ' en avión a la playa.',
    answer: 'Futuro',
    hint: '"El mes que viene" y "viajarán" indican una acción en el Futuro.'
  },
  {
    before: 'Ayer en la escuela todos ',
    verb: 'aprendimos',
    after: ' una canción nueva.',
    answer: 'Pasado',
    hint: '"Ayer" y "aprendimos" indican una acción que ya pasó (Pasado).'
  },
  {
    before: 'Hoy el sol ',
    verb: 'brilla',
    after: ' con mucha fuerza en el cielo.',
    answer: 'Presente',
    hint: '"Hoy" y "brilla" describen lo que pasa en el Presente.'
  },
  {
    before: 'Mañana por la mañana tú ',
    verb: 'desayunarás',
    after: ' fruta picada con yogur.',
    answer: 'Futuro',
    hint: '"Mañana por la mañana" y "desayunarás" hablan del Futuro.'
  },
  {
    before: 'Anoche mi gatita Luna ',
    verb: 'persiguió',
    after: ' una pelota de estambre.',
    answer: 'Pasado',
    hint: '"Anoche" y "persiguió" indican una acción en el Pasado.'
  },
  {
    before: 'Ahora los abuelos ',
    verb: 'caminan',
    after: ' despacio por el parque.',
    answer: 'Presente',
    hint: '"Ahora" y "caminan" indican una acción en el Presente.'
  },
  {
    before: 'Más al rato nosotros ',
    verb: 'limpiaremos',
    after: ' nuestra habitación.',
    answer: 'Futuro',
    hint: '"Más al rato" y "limpiaremos" indican una acción en el Futuro.'
  }

];

const CONJUGATE_QUESTIONS = [
  {
    before: 'Mañana mi papá ',
    after: ' un pastel de chocolate.',
    answer: 'horneará',
    options: new Array('horneó', 'hornea', 'horneará')
  },
  {
    before: 'Ayer nosotros ',
    after: ' mucho en la alberca.',
    answer: 'nadamos',
    options: new Array('nadamos', 'nadaremos', 'nadan')
  },
  {
    before: 'Hoy Camila ',
    after: ' su bicicleta nueva en la calle.',
    answer: 'maneja',
    options: new Array('manejó', 'maneja', 'manejará')
  },
  {
    before: 'El próximo año yo ',
    after: ' a tercer grado de primaria.',
    answer: 'pasaré',
    options: new Array('pasé', 'paso', 'pasaré')
  },
  {
    before: 'Ayer la rana verde ',
    after: ' hacia el estanque.',
    answer: 'saltó',
    options: new Array('saltó', 'salta', 'saltará')
  },
  {
    before: 'Ahorita mismo mi hermana ',
    after: ' la guitarra en su cuarto.',
    answer: 'toca',
    options: new Array('tocó', 'toca', 'tocará')
  },
  {
    before: 'Mañana temprano ',
    after: ' las plantas del jardín.',
    answer: 'regaremos',
    options: new Array('regamos', 'regaremos', 'riegan')
  },
  {
    before: 'Anoche la luna ',
    after: ' muy brillante en el cielo.',
    answer: 'salió',
    options: new Array('salió', 'sale', 'saldrá')
  }  ,
  {
    before: 'Ayer mi tía Elena ',
    after: ' un regalo sorpresa para mí.',
    answer: 'compró',
    options: new Array('compró', 'compra', 'comprará')
  },
  {
    before: 'Hoy la panadera ',
    after: ' unos bolillos calientitos.',
    answer: 'saca',
    options: new Array('sacó', 'saca', 'sacará')
  },
  {
    before: 'Mañana nosotros ',
    after: ' una película de dinosaurios.',
    answer: 'veremos',
    options: new Array('vimos', 'vemos', 'veremos')
  },
  {
    before: 'Anoche yo ',
    after: ' mis dientes antes de acostarme.',
    answer: 'cepillé',
    options: new Array('cepillé', 'cepillo', 'cepillaré')
  },
  {
    before: 'En este momento los peces ',
    after: ' felices en la pecera.',
    answer: 'nadan',
    options: new Array('nadaron', 'nadan', 'nadarán')
  },
  {
    before: 'El próximo sábado Mateo ',
    after: ' su fiesta de cumpleaños.',
    answer: 'celebrará',
    options: new Array('celebró', 'celebra', 'celebrará')
  },
  {
    before: 'La semana pasada ellos ',
    after: ' muy rápido en la carrera.',
    answer: 'corrieron',
    options: new Array('corrieron', 'corren', 'correrán')
  },
  {
    before: 'Hoy mi mamá ',
    after: ' agua fresca de limón.',
    answer: 'prepara',
    options: new Array('preparó', 'prepara', 'preparará')
  },
  {
    before: 'Mañana los alumnos ',
    after: ' sus dibujos en el salón.',
    answer: 'pegarán',
    options: new Array('pegaron', 'pegan', 'pegarán')
  },
  {
    before: 'Ayer el viento fuerte ',
    after: ' las hojas secas del patio.',
    answer: 'voló',
    options: new Array('voló', 'vuela', 'volará')
  },
  {
    before: 'Ahorita mismo Sofía ',
    after: ' una manzana roja muy dulce.',
    answer: 'muerde',
    options: new Array('mordió', 'muerde', 'morderá')
  },
  {
    before: 'El próximo lunes tú ',
    after: ' tu mochila nueva a clases.',
    answer: 'llevarás',
    options: new Array('llevaste', 'llevas', 'llevarás')
  },
  {
    before: 'Hace dos días mi perro ',
    after: ' un hueso debajo de la tierra.',
    answer: 'escondió',
    options: new Array('escondió', 'esconde', 'esconderá')
  },
  {
    before: 'Hoy por la tarde nosotros ',
    after: ' juegos de mesa en la sala.',
    answer: 'jugamos',
    options: new Array('jugaremos', 'jugamos', 'jugaban')
  },
  {
    before: 'Mañana por la noche las estrellas ',
    after: ' en el cielo despejado.',
    answer: 'brillarán',
    options: new Array('brillaron', 'brillan', 'brillarán')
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
  const listEl = document.getElementById('verbs-list');
  listEl.innerHTML = '';
  state.items = [];

  const idPool = shuffleArray(IDENTIFY_TENSE_QUESTIONS);
  const conjPool = shuffleArray(CONJUGATE_QUESTIONS);

  for (let i = 0; i < state.count; i++) {
    let type;
    if (state.mode === 'identify') type = 'identify';
    else if (state.mode === 'conjugate') type = 'conjugate';
    else type = i % 2 === 0 ? 'identify' : 'conjugate';

    const data = type === 'identify'
      ? idPool[i % idPool.length]
      : conjPool[i % conjPool.length];

    const item = {
      id: i,
      type,
      data,
      selectedOption: null
    };

    state.items.push(item);
    renderVerbCard(item, i + 1, listEl);
  }
}

function renderVerbCard(item, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';
  card.dataset.id = item.id;

  if (item.type === 'identify') {
    const q = item.data;
    const tenses = new Array('Pasado', 'Presente', 'Futuro');
    const btnsHTML = tenses.map(t =>
      `<button type="button" class="syllable-btn" data-opt="${t}">${t}</button>`
    ).join('');

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-caps">Ejercicio ${number} · ¿En qué tiempo está el verbo resaltado?</span>
        <span class="correction-hint"></span>
      </div>
      <div class="ortho-sentence">
        <span>${q.before}</span><span class="blank-pill">${q.verb}</span><span>${q.after}</span>
      </div>
      <div class="syllable-choices">${btnsHTML}</div>`;

    card.querySelectorAll('.syllable-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.syllable-btn').forEach(b => b.classList.remove('selected', 'choice-ok', 'choice-bad'));
        btn.classList.add('selected');
        item.selectedOption = btn.dataset.opt;
      });
    });
  } else {
    const q = item.data;
    const btnsHTML = shuffleArray(q.options).map(opt =>
      `<button type="button" class="syllable-btn" data-opt="${opt}">${opt}</button>`
    ).join('');

    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge lb-signs">Ejercicio ${number} · Elige el verbo que completa la oración</span>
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

    const expected = item.data.answer;
    const isOk = item.selectedOption === expected;

    if (item.type === 'conjugate') {
      const pill = card.querySelector('.blank-pill');
      pill.classList.remove('pill-ok', 'pill-bad');
      pill.classList.add(isOk ? 'pill-ok' : 'pill-bad');
    }

    card.querySelectorAll('.syllable-btn').forEach(btn => {
      btn.classList.remove('choice-ok', 'choice-bad');
      if (btn.dataset.opt === item.selectedOption) {
        btn.classList.add(isOk ? 'choice-ok' : 'choice-bad');
      }
    });

    if (isOk) {
      correctCount++;
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
      hint.textContent = item.type === 'identify' ? item.data.hint : `Era: "${expected}"`;
      hint.classList.add('show');
    }
  });

  const total = state.count;
  const pct = Math.round((correctCount / total) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Distingues muy bien el pasado, presente y futuro.'
    : 'Revisa los marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

generateExercises();
