const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ñ'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

const GUIDE_KEYS = ['A', 'S', 'D', 'F', 'J', 'K', 'L', 'Ñ'];

const ALL_LETTERS = [
  'A','B','C','D','E','F','G','H','I','J','K','L','M',
  'N','Ñ','O','P','Q','R','S','T','U','V','W','X','Y','Z'
];

const SPANISH_WORDS = [
  { word: 'sol', emoji: '☀️' },
  { word: 'gato', emoji: '🐱' },
  { word: 'perro', emoji: '🐶' },
  { word: 'luna', emoji: '🌙' },
  { word: 'casa', emoji: '🏠' },
  { word: 'flor', emoji: '🌸' },
  { word: 'mesa', emoji: '🪑' },
  { word: 'nube', emoji: '☁️' },
  { word: 'oso', emoji: '🐻' },
  { word: 'pato', emoji: '🦆' },
  { word: 'rana', emoji: '🐸' },
  { word: 'tren', emoji: '🚂' },
  { word: 'mano', emoji: '✋' },
  { word: 'bota', emoji: '👢' },
  { word: 'piña', emoji: '🍍' },
  { word: 'niña', emoji: '👧' },
  { word: 'fresa', emoji: '🍓' },
  { word: 'libro', emoji: '📘' },
  { word: 'tigre', emoji: '🐯' },
  { word: 'pez', emoji: '🐟' }
];

const ENGLISH_WORDS = [
  { word: 'cat', emoji: '🐱' },
  { word: 'dog', emoji: '🐶' },
  { word: 'sun', emoji: '☀️' },
  { word: 'star', emoji: '⭐' },
  { word: 'book', emoji: '📘' },
  { word: 'fish', emoji: '🐟' },
  { word: 'bird', emoji: '🐦' },
  { word: 'tree', emoji: '🌳' },
  { word: 'apple', emoji: '🍎' },
  { word: 'milk', emoji: '🥛' },
  { word: 'moon', emoji: '🌙' },
  { word: 'frog', emoji: '🐸' },
  { word: 'duck', emoji: '🦆' },
  { word: 'bear', emoji: '🐻' },
  { word: 'hand', emoji: '✋' },
  { word: 'blue', emoji: '🔵' },
  { word: 'red', emoji: '🔴' },
  { word: 'ball', emoji: '⚽' },
  { word: 'cake', emoji: '🎂' },
  { word: 'hat', emoji: '🎩' }
];

const FINGER_MAP = {
  Q: 'finger-pinky', A: 'finger-pinky', Z: 'finger-pinky',
  P: 'finger-pinky', Ñ: 'finger-pinky',
  W: 'finger-ring', S: 'finger-ring', X: 'finger-ring',
  O: 'finger-ring', L: 'finger-ring',
  E: 'finger-middle', D: 'finger-middle', C: 'finger-middle',
  I: 'finger-middle', K: 'finger-middle',
  R: 'finger-index-l', T: 'finger-index-l', F: 'finger-index-l',
  G: 'finger-index-l', V: 'finger-index-l', B: 'finger-index-l',
  Y: 'finger-index-r', U: 'finger-index-r', H: 'finger-index-r',
  J: 'finger-index-r', N: 'finger-index-r', M: 'finger-index-r'
};

const ROUND_SIZE = 15;

const state = {
  mode: 'guide',
  queue: [],
  itemIndex: 0,
  charIndex: 0,
  hits: 0,
  errors: 0,
  showGuide: true,
  finished: false
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderVisualKeyboard() {
  const kbEl = document.getElementById('visual-keyboard');
  kbEl.innerHTML = KEYBOARD_ROWS.map(row => `
    <div class="kb-row">
      ${row.map(letter => {
        const homeClass = (letter === 'F' || letter === 'J') ? 'home-key' : '';
        const fingerClass = FINGER_MAP[letter] || '';
        return `<div class="kb-key ${fingerClass} ${homeClass}" data-key="${letter}">${letter}</div>`;
      }).join('')}
    </div>`).join('');
}

function updateKeyboardHighlight(targetChar) {
  document.querySelectorAll('.kb-key').forEach(k => k.classList.remove('target-key'));
  if (!state.showGuide || !targetChar || state.finished) return;

  const upper = targetChar.toUpperCase();
  const keyEl = document.querySelector(`.kb-key[data-key="${upper}"]`);
  if (keyEl) keyEl.classList.add('target-key');
}
function buildQueue(mode) {
  let source = [];
  if (mode === 'guide') {
    source = GUIDE_KEYS.map(ch => ({ word: ch, emoji: '👆' }));
  } else if (mode === 'letters') {
    source = ALL_LETTERS.map(ch => ({ word: ch, emoji: '🔤' }));
  } else if (mode === 'spanish') {
    source = SPANISH_WORDS;
  } else {
    source = ENGLISH_WORDS;
  }

  const list = [];
  while (list.length < ROUND_SIZE) {
    list.push(...shuffle(source));
  }
  return list.slice(0, ROUND_SIZE);
}

function updateStats() {
  document.getElementById('stat-progress').textContent = `${state.itemIndex} / ${ROUND_SIZE}`;
  document.getElementById('stat-hits').textContent = state.hits;
  document.getElementById('stat-errors').textContent = state.errors;
}

function renderCurrentItem() {
  updateStats();
  const displayEl = document.getElementById('word-display');
  const emojiEl = document.getElementById('prompt-emoji');
  const msgEl = document.getElementById('feedback-msg');

  if (state.itemIndex >= ROUND_SIZE) {
    finishRound();
    return;
  }

  const currentObj = state.queue[state.itemIndex];
  const letters = Array.from(currentObj.word);
  emojiEl.textContent = currentObj.emoji;

  displayEl.innerHTML = letters.map((ch, idx) => {
    let cls = 'char-box';
    if (idx < state.charIndex) cls += ' done';
    else if (idx === state.charIndex) cls += ' current';
    return `<div class="${cls}">${ch}</div>`;
  }).join('');

  const nextChar = letters[state.charIndex];
  msgEl.textContent = `Presiona la tecla "${nextChar.toUpperCase()}"`;
  updateKeyboardHighlight(nextChar);
}

function finishRound() {
  state.finished = true;
  updateKeyboardHighlight(null);
  document.getElementById('stage-card').style.display = 'none';

  const totalTyped = state.hits + state.errors;
  const accuracy = totalTyped > 0 ? Math.round((state.hits / totalTyped) * 100) : 100;

  document.getElementById('score-stars').textContent = accuracy >= 90 ? '⭐⭐⭐' : accuracy >= 70 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `¡Ronda completada con ${accuracy}% de precisión!`;
  document.getElementById('score-sub').textContent = `Teclas correctas: ${state.hits} · Errores: ${state.errors}`;
  document.getElementById('score-banner').classList.add('show');
}

function startRound() {
  state.queue = buildQueue(state.mode);
  state.itemIndex = 0;
  state.charIndex = 0;
  state.hits = 0;
  state.errors = 0;
  state.finished = false;

  document.getElementById('stage-card').style.display = 'block';
  document.getElementById('score-banner').classList.remove('show');
  renderCurrentItem();
}

function handleKeyPress(e) {
  if (state.finished || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key.length !== 1) return;

  const currentObj = state.queue[state.itemIndex];
  const expected = currentObj.word[state.charIndex].toLowerCase();
  const pressed = e.key.toLowerCase();

  const stageEl = document.getElementById('stage-card');
  const msgEl = document.getElementById('feedback-msg');

  if (pressed === expected) {
    state.hits++;
    state.charIndex++;
    stageEl.classList.remove('shake-error');

    if (state.charIndex >= currentObj.word.length) {
      state.itemIndex++;
      state.charIndex = 0;
    }
    renderCurrentItem();
  } else {
    state.errors++;
    updateStats();
    stageEl.classList.add('shake-error');
    msgEl.textContent = `Presionaste "${e.key.toUpperCase()}", busca la "${expected.toUpperCase()}"`;
    setTimeout(() => stageEl.classList.remove('shake-error'), 350);
  }
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.mode = btn.dataset.mode;
    btn.blur();
    startRound();
  });
});

document.getElementById('toggle-keyboard-guide').addEventListener('change', (e) => {
  state.showGuide = e.target.checked;
  e.target.blur();
  if (!state.finished) {
    const currentObj = state.queue[state.itemIndex];
    updateKeyboardHighlight(currentObj.word[state.charIndex]);
  }
});

document.getElementById('btn-restart').addEventListener('click', (e) => {
  e.target.blur();
  startRound();
});

document.getElementById('btn-play-again').addEventListener('click', startRound);
window.addEventListener('keydown', handleKeyPress);

renderVisualKeyboard();
startRound();
