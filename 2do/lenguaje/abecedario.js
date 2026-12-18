const ALPHABET = [
  'A','B','C','D','E','F','G','H','I','J','K','L','M',
  'N','Ñ','O','P','Q','R','S','T','U','V','W','X','Y','Z'
];

const WORD_SETS = [
  // 1. Letras iniciales distintas (15 listas)
  { sameLetter: false, words: ['árbol', 'casa', 'gato', 'sol'] },
  { sameLetter: false, words: ['barco', 'elefante', 'luna', 'perro'] },
  { sameLetter: false, words: ['dado', 'flor', 'nube', 'zapato'] },
  { sameLetter: false, words: ['avión', 'iglesia', 'mano', 'ratón'] },
  { sameLetter: false, words: ['conejo', 'jirafa', 'oso', 'tortuga'] },
  { sameLetter: false, words: ['escuela', 'lápiz', 'mochila', 'tijeras'] },
  { sameLetter: false, words: ['fresa', 'mango', 'sandía', 'uva'] },
  { sameLetter: false, words: ['hormiga', 'mariposa', 'ñandú', 'rana'] },
  { sameLetter: false, words: ['cama', 'mesa', 'silla', 'ventana'] },
  { sameLetter: false, words: ['estrella', 'planeta', 'tierra', 'universo'] },
  { sameLetter: false, words: ['abuelo', 'hermana', 'mamá', 'tío'] },
  { sameLetter: false, words: ['invierno', 'otoño', 'primavera', 'verano'] },
  { sameLetter: false, words: ['cepillo', 'jabón', 'peine', 'toalla'] },
  { sameLetter: false, words: ['cuchara', 'plato', 'tenedor', 'vaso'] },
  { sameLetter: false, words: ['ardilla', 'búho', 'koala', 'zorro'] },

  // 2. Misma 1.ª letra - fijarse en la 2.ª letra (15 listas)
  { sameLetter: true, words: ['abeja', 'agua', 'ala', 'árbol'] },
  { sameLetter: true, words: ['ballena', 'barco', 'bicicleta', 'bota'] },
  { sameLetter: true, words: ['caballo', 'casa', 'cielo', 'conejo'] },
  { sameLetter: true, words: ['dado', 'delfín', 'diente', 'dulce'] },
  { sameLetter: true, words: ['elefante', 'enano', 'escalera', 'estrella'] },
  { sameLetter: true, words: ['familia', 'foca', 'fresa', 'fuego'] },
  { sameLetter: true, words: ['gato', 'girasol', 'globo', 'gusano'] },
  { sameLetter: true, words: ['helado', 'hilo', 'hoja', 'huevo'] },
  { sameLetter: true, words: ['lápiz', 'león', 'libro', 'luna'] },
  { sameLetter: true, words: ['manzana', 'mesa', 'miel', 'mono'] },
  { sameLetter: true, words: ['naranja', 'nido', 'noche', 'nube'] },
  { sameLetter: true, words: ['paloma', 'pelota', 'perro', 'plátano'] },
  { sameLetter: true, words: ['rana', 'ratón', 'reloj', 'rosa'] },
  { sameLetter: true, words: ['sandía', 'serpiente', 'silla', 'sol'] },
  { sameLetter: true, words: ['taza', 'tigre', 'tomate', 'tortuga'] },

  // 3. Misma 1.ª y 2.ª letra - fijarse en la 3.ª o 4.ª letra (15 listas)
  { sameLetter: true, words: ['camino', 'camisa', 'campana', 'campo'] },
  { sameLetter: true, words: ['casa', 'casco', 'castillo', 'castor'] },
  { sameLetter: true, words: ['palo', 'paloma', 'pan', 'pantalón'] },
  { sameLetter: true, words: ['pato', 'patín', 'payaso', 'paz'] },
  { sameLetter: true, words: ['mano', 'manta', 'manzana', 'mapa'] },
  { sameLetter: true, words: ['mar', 'mariposa', 'martillo', 'máscara'] },
  { sameLetter: true, words: ['sal', 'sala', 'salchicha', 'salto'] },
  { sameLetter: true, words: ['sol', 'soldado', 'sombra', 'sombrero'] },
  { sameLetter: true, words: ['pelo', 'pelota', 'peluche', 'pelícano'] },
  { sameLetter: true, words: ['pera', 'perico', 'perla', 'perro'] },
  { sameLetter: true, words: ['bola', 'boleto', 'bolsa', 'bombero'] },
  { sameLetter: true, words: ['barba', 'barco', 'bardas', 'barniz'] },
  { sameLetter: true, words: ['tapa', 'tapete', 'tarde', 'tarea'] },
  { sameLetter: true, words: ['luna', 'lunes', 'lupa', 'luz'] },
  { sameLetter: true, words: ['nido', 'nieve', 'niña', 'nivel'] }
];


const state = {
  count: 5,
  activeSlot: null
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setActiveSlot(slotEl) {
  document.querySelectorAll('.target-slot').forEach(s => s.classList.remove('active-slot'));
  state.activeSlot = slotEl;
  if (slotEl) slotEl.classList.add('active-slot');
}

function focusNextEmptySlot(card, currentSlot) {
  const slots = Array.from(card.querySelectorAll('.target-slot'));
  const idx = slots.indexOf(currentSlot);
  for (let i = idx + 1; i < slots.length; i++) {
    if (!slots[i].dataset.value) {
      setActiveSlot(slots[i]);
      return;
    }
  }
  const anyEmpty = slots.find(s => !s.dataset.value);
  setActiveSlot(anyEmpty || null);
}

function syncCardChips(card) {
  const usedValues = Array.from(card.querySelectorAll('.target-slot'))
    .map(s => s.dataset.value)
    .filter(Boolean);

  card.querySelectorAll('.option-chip').forEach(chip => {
    const val = chip.dataset.value;
    const countUsed = usedValues.filter(v => v === val).length;
    chip.classList.toggle('used', countUsed > 0);
  });
}

function generateNeighbors() {
  const listEl = document.getElementById('neighbors-list');
  listEl.innerHTML = '';

  const validIndices = [];
  for (let i = 1; i < ALPHABET.length - 1; i++) validIndices.push(i);
  const chosenIndices = shuffleArray(validIndices).slice(0, state.count);

  chosenIndices.forEach((idx, num) => {
    const prevLetter = ALPHABET[idx - 1];
    const centerLetter = ALPHABET[idx];
    const nextLetter = ALPHABET[idx + 1];

    const distractors = shuffleArray(
      ALPHABET.filter(l => l !== prevLetter && l !== centerLetter && l !== nextLetter)
    ).slice(0, 3);

    const chips = shuffleArray([prevLetter, nextLetter, ...distractors]);

    const card = document.createElement('article');
    card.className = 'lang-card';
    card.innerHTML = `
      <div class="lang-header">
        <span class="lang-badge">Ejercicio ${num + 1} · Vecinos de "${centerLetter}"</span>
        <span class="correction-hint"></span>
      </div>
      <div class="neighbors-row">
        <div class="letter-box letter-slot target-slot" data-expected="${prevLetter}" data-value="" data-placeholder="?">?</div>
        <div class="letter-box letter-given">${centerLetter}</div>
        <div class="letter-box letter-slot target-slot" data-expected="${nextLetter}" data-value="" data-placeholder="?">?</div>
      </div>
      <div class="chip-bank">
        ${chips.map(ch => `<button type="button" class="option-chip" data-value="${ch}">${ch}</button>`).join('')}
      </div>`;

    bindCardEvents(card);
    listEl.appendChild(card);
  });
}
function generateWordOrders() {
  const listEl = document.getElementById('words-list');
  listEl.innerHTML = '';

  const mixed = shuffleArray(WORD_SETS.filter(s => !s.sameLetter));
  const same = shuffleArray(WORD_SETS.filter(s => s.sameLetter));

  const chosen = [];
  for (let i = 0; i < state.count; i++) {
    if (i % 2 === 1 && same.length > 0) {
      chosen.push(same.pop());
    } else if (mixed.length > 0) {
      chosen.push(mixed.pop());
    } else if (same.length > 0) {
      chosen.push(same.pop());
    }
  }

  chosen.forEach((setObj, num) => {
    const sortedWords = [...setObj.words].sort((a, b) => a.localeCompare(b, 'es'));
    const shuffledWords = shuffleArray(sortedWords);

    const badgeClass = setObj.sameLetter ? 'lang-badge same-letter' : 'lang-badge';
    const badgeText = setObj.sameLetter
      ? `Lista ${num + 1} · ¡Fíjate en la 2.ª letra!`
      : `Lista ${num + 1} · Ordena de la A a la Z`;

    const slotsHTML = sortedWords.map((word, idx) => `
      <div class="word-slot target-slot" data-expected="${word}" data-value="" data-placeholder="Toca palabra">
        <span class="slot-num">${idx + 1}</span>
        <span class="slot-label">Toca palabra</span>
      </div>`).join('');

    const chipsHTML = shuffledWords.map(w =>
      `<button type="button" class="option-chip" data-value="${w}">${w}</button>`
    ).join('');

    const card = document.createElement('article');
    card.className = 'lang-card';
    card.innerHTML = `
      <div class="lang-header">
        <span class="${badgeClass}">${badgeText}</span>
        <span class="correction-hint"></span>
      </div>
      <div class="word-slots-grid">${slotsHTML}</div>
      <div class="chip-bank">${chipsHTML}</div>`;

    bindCardEvents(card);
    listEl.appendChild(card);
  });
}

function setSlotDisplay(slot, text, isFilled) {
  const label = slot.querySelector('.slot-label');
  if (label) {
    label.textContent = text;
  } else {
    slot.textContent = text;
  }
  slot.classList.toggle('filled', isFilled);
}

function bindCardEvents(card) {
  card.querySelectorAll('.target-slot').forEach(slot => {
    slot.addEventListener('click', () => {
      if (slot.dataset.value) {
        slot.dataset.value = '';
        setSlotDisplay(slot, slot.dataset.placeholder, false);
        slot.classList.remove('slot-ok', 'slot-bad');
        syncCardChips(card);
        setActiveSlot(slot);
      } else {
        setActiveSlot(slot);
      }
    });
  });

  card.querySelectorAll('.option-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      let target = state.activeSlot;
      if (!target || !card.contains(target) || target.dataset.value) {
        target = Array.from(card.querySelectorAll('.target-slot')).find(s => !s.dataset.value);
      }
      if (!target) return;

      target.dataset.value = chip.dataset.value;
      setSlotDisplay(target, chip.dataset.value, true);
      target.classList.remove('slot-ok', 'slot-bad');
      syncCardChips(card);
      focusNextEmptySlot(card, target);
    });
  });
}

function generateAll() {
  document.getElementById('score-banner').classList.remove('show');
  document.getElementById('abc-review').style.display = 'none';
  generateNeighbors();
  generateWordOrders();

  const firstSlot = document.querySelector('.target-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function gradeAll() {
  let totalSlots = 0;
  let correctSlots = 0;

  document.querySelectorAll('.lang-card').forEach(card => {
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    let cardAllGood = true;

    card.querySelectorAll('.target-slot').forEach(slot => {
      totalSlots++;
      slot.classList.remove('slot-ok', 'slot-bad');
      if (slot.dataset.value === slot.dataset.expected) {
        correctSlots++;
        slot.classList.add('slot-ok');
      } else {
        slot.classList.add('slot-bad');
        cardAllGood = false;
      }
    });

    card.classList.add(cardAllGood ? 'row-ok' : 'row-bad');
    if (!cardAllGood) {
      hint.textContent = 'Revisa los espacios marcados en rojo.';
      hint.classList.add('show');
    }
  });

  const hasErrors = correctSlots < totalSlots;
  const pct = Math.round((correctSlots / totalSlots) * 100);

  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Acertaste ${correctSlots} de ${totalSlots} espacios`;
  document.getElementById('score-sub').textContent = !hasErrors
    ? '¡Excelente! Dominas el abecedario y el orden alfabético.'
    : 'Revisa los cuadros en rojo, apóyate en el abecedario de abajo y corrige.';

  document.getElementById('abc-review').style.display = hasErrors ? 'block' : 'none';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.querySelectorAll('.count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.count = Number(btn.dataset.count);
    generateAll();
  });
});

document.getElementById('btn-regenerate').addEventListener('click', generateAll);
document.getElementById('btn-grade').addEventListener('click', gradeAll);

generateAll();
