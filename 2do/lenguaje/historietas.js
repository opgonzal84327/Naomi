const state = {
  count: 2,
  items: new Array(),
  activeSlot: null
};

const COMICS_DATA = [
  {
    title: 'El charco sorpresa',
    panels: new Array(
      { scene: '👧☀️👟', speech: '¡Qué lindo día para estrenar mis tenis blancos!', speechBlank: false, sound: '', soundBlank: false },
      { scene: '🌧️☁️💧', speech: '¿De dónde salieron tantas nubes grises?', speechBlank: true, sound: '¡PLIP, PLOP!', soundBlank: false },
      { scene: '👧💦👟', speech: '¡Ay no, pisé un charco enorme!', speechBlank: false, sound: '¡SPLASH!', soundBlank: true },
      { scene: '🐶👅👟', speech: '¡Gracias por ayudarme a limpiarlos, Max!', speechBlank: true, sound: '¡GUAU, GUAU!', soundBlank: false }
    ),
    distractors: new Array('¡Zzz, zzz!', '¿A qué hora es la cena?')
  },
  {
    title: 'El pastel de cumpleaños',
    panels: new Array(
      { scene: '👦🥚🥣', speech: '¡Voy a hornear un pastel sorpresa para mamá!', speechBlank: false, sound: '¡CLAC!', soundBlank: false },
      { scene: '⏲️🔥🍰', speech: '¿Ya estará listo el pan en el horno?', speechBlank: true, sound: '¡TING!', soundBlank: true },
      { scene: '🎂🕯️✨', speech: '¡Felicidades mamá, pide un deseo!', speechBlank: true, sound: '', soundBlank: false },
      { scene: '👩❤️😋', speech: '¡Mmm, es el pastel más rico del mundo!', speechBlank: false, sound: '¡ÑAM, ÑAM!', soundBlank: false }
    ),
    distractors: new Array('¡BUM!', '¿Dónde dejé mi mochila?')
  },
  {
    title: 'El gatito en el árbol',
    panels: new Array(
      { scene: '🐱🦋🌳', speech: '¡Mira esa mariposa, la voy a atrapar!', speechBlank: false, sound: '', soundBlank: false },
      { scene: '🌳🐱😰', speech: '¿Cómo voy a bajar ahora de esta rama?', speechBlank: true, sound: '¡MIAU, MIAU!', soundBlank: true },
      { scene: '👧🪜🌳', speech: '¡No te muevas Bigotes, ya voy por ti!', speechBlank: false, sound: '', soundBlank: false },
      { scene: '👧🤗🐱', speech: '¡Qué alivio tenerte a salvo otra vez!', speechBlank: true, sound: '¡PURRR!', soundBlank: false }
    ),
    distractors: new Array('¡CRASH!', '¿Quieres jugar futbol?')
  },
  {
    title: 'La torre de bloques',
    panels: new Array(
      { scene: '🧒🧱🧱', speech: '¡Haré la torre más alta del salón!', speechBlank: false, sound: '¡TOC, TOC!', soundBlank: false },
      { scene: '🗼😲🤏', speech: '¿Cabrá este último bloque rojo hasta arriba?', speechBlank: true, sound: '', soundBlank: false },
      { scene: '💥🧱🧱', speech: '¡Se cayó toda la torre al suelo!', speechBlank: false, sound: '¡CRASH!', soundBlank: true },
      { scene: '🧒👧😄', speech: '¡No importa, la volvemos a armar juntos!', speechBlank: true, sound: '¡JA, JA, JA!', soundBlank: false }
    ),
    distractors: new Array('¡CUAC, CUAC!', '¿Dónde está el parque?')
  },
  {
    title: 'El despertador dormilón',
    panels: new Array(
      { scene: '🛏️😴🌙', speech: '¡Qué sueño tan rico tengo!', speechBlank: false, sound: '¡ZZZ, ZZZ!', soundBlank: false },
      { scene: '⏰🔊😲', speech: '¿Ya es hora de levantarse para ir a la escuela?', speechBlank: true, sound: '¡RIING, RIING!', soundBlank: true },
      { scene: '🚿🪥👕', speech: '¡Debo apurarme para llegar temprano!', speechBlank: true, sound: '', soundBlank: false },
      { scene: '🎒🚌🏫', speech: '¡Listo, alcancé el camión escolar!', speechBlank: false, sound: '¡BIP, BIP!', soundBlank: false }
    ),
    distractors: new Array('¡SPLASH!', '¿Cuántos dulces tienes?')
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

function setupCountSelector() {
  const group = document.getElementById('count-selector');
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.count = Number(btn.dataset.value);
    generateComics();
  });
}

setupCountSelector();
document.getElementById('generate-btn').addEventListener('click', generateComics);
document.getElementById('grade-btn').addEventListener('click', gradeComics);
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
  setActiveSlot(null);
}

function generateComics() {
  document.getElementById('score-banner').classList.remove('show');
  const listEl = document.getElementById('comics-list');
  listEl.innerHTML = '';
  state.items = new Array();
  state.activeSlot = null;

  const pool = shuffleArray(COMICS_DATA);

  for (let i = 0; i < state.count; i++) {
    const comic = pool[i % pool.length];
    state.items.push(comic);
    renderComicCard(comic, i + 1, listEl);
  }

  const firstSlot = listEl.querySelector('.target-slot');
  if (firstSlot) setActiveSlot(firstSlot);
}

function renderComicCard(comic, number, container) {
  const card = document.createElement('article');
  card.className = 'lang-card';

  const neededOptions = new Array();

  const panelsHTML = comic.panels.map((p, idx) => {
    let speechHTML = '';
    if (p.speechBlank) {
      neededOptions.push(p.speech);
      speechHTML = `<div class="speech-bubble target-slot" data-expected="${p.speech}" data-value="" data-placeholder="💬 Toca para completar diálogo" role="button" tabindex="0">💬 Toca para completar diálogo</div>`;
    } else {
      speechHTML = `<div class="speech-bubble">${p.speech}</div>`;
    }

    let soundHTML = '';
    if (p.soundBlank) {
      neededOptions.push(p.sound);
      soundHTML = `<div class="onomatopoeia-tag target-slot" data-expected="${p.sound}" data-value="" data-placeholder="🔊 Sonido" role="button" tabindex="0">🔊 Sonido</div>`;
    } else if (p.sound) {
      soundHTML = `<div class="onomatopoeia-tag">${p.sound}</div>`;
    }

    return `
      <div class="comic-panel">
        <span class="panel-num">${idx + 1}</span>
        ${speechHTML}
        <div class="panel-scene">${p.scene}</div>
        ${soundHTML}
      </div>`;
  }).join('');

  const allChips = shuffleArray([...neededOptions, ...comic.distractors]);
  const chipsHTML = allChips.map(text =>
    `<button type="button" class="comic-chip" data-text="${text}">${text}</button>`
  ).join('');

  card.innerHTML = `
    <div class="lang-header">
      <span class="lang-badge lb-caps">Historieta ${number} · "${comic.title}"</span>
      <span class="correction-hint"></span>
    </div>
    <div class="comic-strip">${panelsHTML}</div>
    <div class="comic-bank">${chipsHTML}</div>`;

  card.querySelectorAll('.target-slot').forEach(slot => {
    slot.addEventListener('click', () => {
      if (slot.dataset.value && state.activeSlot === slot) {
        slot.dataset.value = '';
        slot.textContent = slot.dataset.placeholder;
        slot.classList.remove('slot-ok', 'slot-bad');
      } else {
        setActiveSlot(slot);
      }
    });
  });

  card.querySelectorAll('.comic-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      let target = state.activeSlot;
      if (!target || !card.contains(target)) {
        target = Array.from(card.querySelectorAll('.target-slot')).find(s => !s.dataset.value)
          || card.querySelector('.target-slot');
      }
      if (!target) return;

      target.dataset.value = chip.dataset.text;
      target.textContent = chip.dataset.text;
      target.classList.remove('slot-ok', 'slot-bad');
      focusNextEmptySlot(card, target);
    });
  });

  container.appendChild(card);
}

function gradeComics() {
  let totalSlots = 0;
  let correctSlots = 0;

  document.querySelectorAll('#comics-list .lang-card').forEach(card => {
    const hint = card.querySelector('.correction-hint');
    card.classList.remove('row-ok', 'row-bad');
    hint.classList.remove('show');

    let cardAllGood = true;

    card.querySelectorAll('.target-slot').forEach(slot => {
      totalSlots++;
      slot.classList.remove('slot-ok', 'slot-bad');
      const isOk = slot.dataset.value === slot.dataset.expected;

      if (isOk) {
        correctSlots++;
        slot.classList.add('slot-ok');
      } else {
        slot.classList.add('slot-bad');
        cardAllGood = false;
      }
    });

    if (cardAllGood) {
      card.classList.add('row-ok');
    } else {
      card.classList.add('row-bad');
      hint.textContent = 'Revisa los globos o sonidos marcados en rojo.';
      hint.classList.add('show');
    }
  });

  const pct = Math.round((correctSlots / totalSlots) * 100);
  document.getElementById('score-stars').textContent = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  document.getElementById('score-text').textContent = `Acertaste ${correctSlots} de ${totalSlots} espacios`;
  document.getElementById('score-sub').textContent = pct === 100
    ? '¡Excelente! Completaste todas las historietas y onomatopeyas.'
    : 'Revisa los cuadros marcados en rojo y vuelve a intentarlo.';

  const banner = document.getElementById('score-banner');
  banner.classList.add('show');
  banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

generateComics();
