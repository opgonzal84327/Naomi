const state = {
  genre: 'all', // 'all' | 'cuento' | 'fabula'
  currentStory: null,
  lastIndex: -1,
  userAnswers: new Array()
};

const STORIES_DATA = [
  {
    genre: 'fabula',
    badge: '🦊 Fábula',
    title: 'La cigarra y la hormiga trabajadora',
    inicio: 'Durante todo el verano cálido, una pequeña hormiga recolectaba granos de trigo y semillas con mucho esfuerzo, mientras la cigarra solo cantaba bajo la sombra de un árbol.',
    desarrollo: 'La cigarra se burlaba de la hormiga porque no descansaba. Sin embargo, cuando llegó el invierno helado, la tierra se cubrió de nieve y la cigarra tuvo hambre, pues no había guardado ninguna <span class="story-highlight">provisión</span>.',
    desenlace: 'Entonces fue a pedir ayuda a la hormiga, quien compartió un poco de su comida con ella y le enseñó que siempre es importante trabajar y prepararse antes de descansar.',
    questions: new Array(
      {
        q: '1. ¿Qué ocurrió en el INICIO de la fábula?',
        options: new Array(
          'La hormiga juntaba comida en verano mientras la cigarra cantaba.',
          'La nieve cubrió todo el bosque en invierno.',
          'La cigarra compartió sus semillas con la hormiga.'
        ),
        answer: 'La hormiga juntaba comida en verano mientras la cigarra cantaba.'
      },
      {
        q: '2. En la historia, ¿qué significa la palabra resaltada "provisión"?',
        options: new Array(
          'Comida y cosas guardadas para usar después.',
          'Una canción muy alegre de verano.',
          'Un abrigo grueso para la nieve.'
        ),
        answer: 'Comida y cosas guardadas para usar después.'
      },
      {
        q: '3. ¿Cuál de estos hechos de la lectura es IMAGINARIO (fantasía)?',
        options: new Array(
          'Que los insectos hablen y se burlen como personas.',
          'Que caiga nieve durante el invierno.',
          'Que las hormigas carguen semillas.'
        ),
        answer: 'Que los insectos hablen y se burlen como personas.'
      },
      {
        q: '4. ¿Cuál es la enseñanza principal de esta fábula?',
        options: new Array(
          'Es importante ser responsables y prepararnos con tiempo.',
          'Nunca debemos cantar en el verano.',
          'Las hormigas no saben compartir.'
        ),
        answer: 'Es importante ser responsables y prepararnos con tiempo.'
      }
    )
  },
  {
    genre: 'cuento',
    badge: '🚀 Cuento corto',
    title: 'El telescopio de cartón de Mateo',
    inicio: 'A Mateo le encantaba mirar las estrellas desde la ventana de su cuarto en Zibatá, pero no tenía un telescopio de verdad para verlas de cerca.',
    desarrollo: 'Una tarde lluviosa, buscó un tubo largo de cartón, papel celofán azul y cinta adhesiva. Con mucha paciencia construyó su propio aparato y lo decoró con estrellas doradas. Al caer la noche despejada, subió a la azotea con su papá y apuntó hacia el <span class="story-highlight">firmamento</span>.',
    desenlace: 'Aunque el tubo no aumentaba el tamaño de los astros, Mateo imaginó que viajaba en un cohete espacial y descubrió la constelación de Orión brillante en el cielo.',
    questions: new Array(
      {
        q: '1. ¿Cómo se resolvió la historia en el DESENLACE?',
        options: new Array(
          'Mateo subió a la azotea con su papá y observó las estrellas usando su imaginación.',
          'Mateo compró un telescopio gigante en la tienda.',
          'Empezó a llover muy fuerte y se fue a dormir.'
        ),
        answer: 'Mateo subió a la azotea con su papá y observó las estrellas usando su imaginación.'
      },
      {
        q: '2. Según el cuento, ¿qué significa la palabra "firmamento"?',
        options: new Array(
          'El cielo donde se ven las estrellas y los astros.',
          'El techo de madera de la casa.',
          'Una caja llena de juguetes viejos.'
        ),
        answer: 'El cielo donde se ven las estrellas y los astros.'
      },
      {
        q: '3. ¿Qué hecho de esta historia es REAL (puede pasar de verdad)?',
        options: new Array(
          'Construir un telescopio de juguete con un tubo de cartón.',
          'Volar en un cohete de cartón hasta la luna.',
          'Que las estrellas bajen a platicar a la azotea.'
        ),
        answer: 'Construir un telescopio de juguete con un tubo de cartón.'
      },
      {
        q: '4. ¿Qué material usó Mateo en el DESARROLLO del cuento?',
        options: new Array(
          'Un tubo de cartón, papel celofán azul y cinta adhesiva.',
          'Ladrillos rojos y cemento.',
          'Hojas secas de los árboles.'
        ),
        answer: 'Un tubo de cartón, papel celofán azul y cinta adhesiva.'
      }
    )
  }
];
STORIES_DATA.push(
  {
    genre: 'fabula',
    badge: '🦁 Fábula',
    title: 'El león y el ratón agradecido',
    inicio: 'Dormía tranquilamente un enorme león a la sombra de un árbol, cuando un pequeño ratón pasó corriendo por accidente sobre su nariz y lo despertó.',
    desarrollo: 'El león atrapó al ratón con su enorme garra, pero el ratoncito le pidió perdón y le prometió que algún día le devolvería el favor. El león sintió <span class="story-highlight">compasión</span> y lo dejó ir libre. Días después, el león cayó en una red puesta por cazadores y rugió muy fuerte.',
    desenlace: 'El ratón escuchó los rugidos, corrió hasta el lugar y royó con sus filosos dientes las cuerdas de la red hasta liberar al león, demostrando que hasta el más pequeño puede ayudar al más grande.',
    questions: new Array(
      {
        q: '1. ¿Cuál fue el problema principal en el DESARROLLO de la fábula?',
        options: new Array(
          'El león quedó atrapado en una red de cazadores.',
          'El ratón se perdió en la ciudad.',
          'El león no podía dormir por el ruido de la lluvia.'
        ),
        answer: 'El león quedó atrapado en una red de cazadores.'
      },
      {
        q: '2. En la lectura, ¿qué significa que el león sintió "compasión"?',
        options: new Array(
          'Sintió lástima y bondad, por eso decidió perdonarlo.',
          'Sintió mucha hambre y se fue a cazar.',
          'Sintió miedo del ratón pequeño.'
        ),
        answer: 'Sintió lástima y bondad, por eso decidió perdonarlo.'
      },
      {
        q: '3. ¿Cómo liberó el ratón al león en el DESENLACE?',
        options: new Array(
          'Mordiendo las cuerdas de la red con sus dientes.',
          'Cortando la red con unas tijeras grandes.',
          'Llamando a otros leones del bosque.'
        ),
        answer: 'Mordiendo las cuerdas de la red con sus dientes.'
      },
      {
        q: '4. ¿Qué nos enseña esta fábula?',
        options: new Array(
          'Nadie es tan pequeño que no pueda ayudar a los demás.',
          'Los ratones son más fuertes que los leones.',
          'No debemos dormir debajo de los árboles.'
        ),
        answer: 'Nadie es tan pequeño que no pueda ayudar a los demás.'
      }
    )
  },
  {
    genre: 'cuento',
    badge: '🌱 Cuento corto',
    title: 'El huerto escolar de segundo grado',
    inicio: 'La maestra Sofía llevó a su grupo de segundo grado al patio trasero de la escuela para crear un pequeño huerto con botellas recicladas.',
    desarrollo: 'Cada alumno sembró semillas de rábano y cilantro en tierra húmeda. Durante tres semanas, Sofía y sus compañeros regaron las plantas con cuidado y quitaron la maleza para que crecieran <span class="story-highlight">vigorosas</span> bajo el sol.',
    desenlace: 'Al terminar el mes, cosecharon los rábanos rojos y frescos para preparar una ensalada saludable que compartieron felices en el salón.',
    questions: new Array(
      {
        q: '1. ¿Qué hicieron los niños en el INICIO del cuento?',
        options: new Array(
          'Fueron al patio con la maestra Sofía para crear un huerto con botellas.',
          'Prepararon una ensalada de rábanos en el salón.',
          'Compraron verduras en el mercado.'
        ),
        answer: 'Fueron al patio con la maestra Sofía para crear un huerto con botellas.'
      },
      {
        q: '2. En el cuento, ¿qué significa que las plantas crecieran "vigorosas"?',
        options: new Array(
          'Fuertes, sanas y llenas de vida.',
          'Secas y sin hojas.',
          'Muy pequeñas y escondidas.'
        ),
        answer: 'Fuertes, sanas y llenas de vida.'
      },
      {
        q: '3. ¿Qué tipo de historia es "El huerto escolar de segundo grado"?',
        options: new Array(
          'Un cuento realista, porque todo lo que pasa puede ocurrir de verdad.',
          'Una fábula donde las verduras hablan.',
          'Un instructivo para armar juguetes.'
        ),
        answer: 'Un cuento realista, porque todo lo que pasa puede ocurrir de verdad.'
      },
      {
        q: '4. ¿Qué ocurrió en el DESENLACE?',
        options: new Array(
          'Cosecharon los rábanos y compartieron una ensalada en el salón.',
          'Se olvidaron de regar las semillas.',
          'Guardaron las botellas sin tierra.'
        ),
        answer: 'Cosecharon los rábanos y compartieron una ensalada en el salón.'
      }
    )
  }
);

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setupGenreSelector() {
  const group = document.getElementById('genre-selector');
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.genre = btn.dataset.value;
    loadRandomStory();
  });
}

setupGenreSelector();
document.getElementById('generate-btn').addEventListener('click', loadRandomStory);
document.getElementById('grade-btn').addEventListener('click', gradeStory);

function loadRandomStory() {
  document.getElementById('score-banner').classList.remove('show');
  const pool = state.genre === 'all'
    ? STORIES_DATA
    : STORIES_DATA.filter(s => s.genre === state.genre);

  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && pool[idx] === state.currentStory) {
    idx = (idx + 1) % pool.length;
  }

  const story = pool[idx];
  state.currentStory = story;
  state.userAnswers = Array(story.questions.length).fill(null);

  const storyBox = document.getElementById('story-container');
  storyBox.innerHTML = `
    <div class="story-meta">
      <span class="lang-badge lb-caps">${story.badge}</span>
    </div>
    <h3 class="story-title">${story.title}</h3>
    <p class="story-paragraph"><strong>Inicio:</strong> ${story.inicio}</p>
    <p class="story-paragraph"><strong>Desarrollo:</strong> ${story.desarrollo}</p>
    <p class="story-paragraph"><strong>Desenlace:</strong> ${story.desenlace}</p>`;

  const qList = document.getElementById('questions-list');
  qList.innerHTML = '';

  story.questions.forEach((qObj, qIdx) => {
    const card = document.createElement('article');
    card.className = 'comp-question-card';
    card.dataset.qIdx = qIdx;

    const optsHTML = shuffleArray(qObj.options).map(opt =>
      `<button type="button" class="comp-opt-btn" data-opt="${opt}">${opt}</button>`
    ).join('');

    card.innerHTML = `
      <p class="comp-q-text">${qObj.q}</p>
      <div class="comp-options-col">${optsHTML}</div>
      <span class="correction-hint"></span>`;

    card.querySelectorAll('.comp-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.comp-opt-btn').forEach(b => b.classList.remove('selected', 'choice-ok', 'choice-bad'));
        btn.classList.add('selected');
        state.userAnswers[qIdx] = btn.dataset.opt;
      });
    });

    qList.appendChild(card);
  });
}

function gradeStory() {
  if (!state.currentStory) return;
  let correctCount = 0;
  const total = state.currentStory.questions.length;

  state.currentStory.questions.forEach((qObj, qIdx) => {
    const card = document.querySelector(`.comp-question-card[data-q-idx="${qIdx}"]`);
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    const chosen = state.userAnswers[qIdx];
    const isOk = chosen === qObj.answer;

    card.querySelectorAll('.comp-opt-btn').forEach(btn => {
      btn.classList.remove('choice-ok', 'choice-bad');
      if (btn.dataset.opt === chosen) {
        btn.classList.add(isOk ? 'choice-ok' : 'choice-bad');
      }
    });

    if (isOk) {
      correctCount++;
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
      hint.textContent = `Respuesta correcta: ${qObj.answer}`;
      hint.classList.add('show');
    }
  });

  const pct = Math.round((correctCount / total) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 50 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Obtuviste ${correctCount} de ${total} correctas`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente comprensión lectora!'
    : 'Vuelve a leer las partes marcadas arriba para revisar tus respuestas.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

loadRandomStory();

