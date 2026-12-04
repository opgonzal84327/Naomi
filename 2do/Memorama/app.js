// =========================================================
// 1. CONFIGURACIÓN DE FIREBASE (PEGA AQUÍ TUS CREDENCIALES)
// =========================================================
const firebaseConfig = {
  apiKey: "AIzaSyDp7DahOOlfCd6SeUwu_4FW-h1VPV7jEGA",
  authDomain: "memorama-magico.firebaseapp.com",
  databaseURL: "https://memorama-magico-default-rtdb.firebaseio.com",
  projectId: "memorama-magico",
  storageBucket: "memorama-magico.firebasestorage.app",
  messagingSenderId: "771240987889",
  appId: "1:771240987889:web:9e031210a5f9f7d0686d50"
};

let db = null;
if (typeof firebase !== "undefined") {
  firebase.initializeApp(firebaseConfig);
  db = firebase.database();
} else {
  console.warn("Firebase no cargó (revisa tu conexión a internet). Modo local disponible.");
}


// =========================================================
// 2. ESTADO GLOBAL DEL JUEGO
// =========================================================
const state = {
  myId: "p_" + Math.random().toString(36).substring(2, 9),
  myName: "",
  myAvatar: "🦄",
  mode: "online", // 'online' | 'local'
  roomCode: null,
  isHost: false,
  roomRef: null,
  roomData: null,
  customDecks: {},
  deckOverrides: {},
  visualHintEnabled: true, // <-- Agrega esta línea
  localLock: false
};

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

// =========================================================
// 3. INICIALIZACIÓN Y LIMPIEZA DE SALAS INACTIVAS (24H)
// =========================================================
window.addEventListener("DOMContentLoaded", () => {
  setupAvatarPicker();
  populateDeckSelect();
  cleanupInactiveRooms();
  listenCustomDecks();
  listenDeckOverrides();
});

function setupAvatarPicker() {
  const buttons = document.querySelectorAll(".avatar-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      state.myAvatar = btn.dataset.avatar;
    });
  });
}

// Borra automáticamente salas con más de 24 horas sin actividad
function cleanupInactiveRooms() {
  if (!db) return;
  const cutoff = Date.now() - TWENTY_FOUR_HOURS_MS;
  db.ref("rooms").orderByChild("lastActivity").endAt(cutoff).once("value", snap => {
    if (!snap.exists()) return;
    const updates = {};
    snap.forEach(child => {
      updates[child.key] = null;
    });
    db.ref("rooms").update(updates);
  });
}

// Escucha mazos personalizados guardados en Firebase
function listenCustomDecks() {
  if (!db) return;
  db.ref("customDecks").on("value", snap => {
    state.customDecks = snap.val() || {};
    populateDeckSelect();
    renderSavedCustomDecks();
  });
}

// Escucha actualizaciones de imágenes hechas desde imagenes.html
function listenDeckOverrides() {
  if (!db) return;
  db.ref("deckOverrides").on("value", snap => {
    state.deckOverrides = snap.val() || {};
    populateDeckSelect();
  });
}

function getAllDecks() {
  const baseWithOverrides = DEFAULT_DECKS.map(deck => {
    const overrides = (state.deckOverrides && state.deckOverrides[deck.id]) || null;
    if (!overrides) return deck;
    const updatedPairs = deck.pairs.map((pair, idx) => {
      if (overrides[idx]) {
        return {
          ...pair,
          b: { type: "image", value: overrides[idx], fallbackEmoji: pair.b.value }
        };
      }
      return pair;
    });
    return { ...deck, pairs: updatedPairs };
  });

  const customList = Object.values(state.customDecks || {});
  return [...baseWithOverrides, ...customList];
}

function getAllDecks() {
  const loteriaAsMemoryDecks = (typeof LOTERIA_DECKS !== "undefined" ? LOTERIA_DECKS : []).map(ld => ({
    id: ld.id,
    title: ld.title,
    lang: ld.lang || "en-US",
    pairs: ld.cards.map(c => ({
      a: { type: "text", value: c.word, speak: c.speak || c.word },
      b: {
        type: c.boardType === "math" ? "text" : c.boardType,
        value: c.boardVal,
        speak: c.boardVal
      }
    }))
  }));

  const combinedStatic = [...DEFAULT_DECKS, ...loteriaAsMemoryDecks];

  const baseWithOverrides = combinedStatic.map(deck => {
    const overrides = (state.deckOverrides && state.deckOverrides[deck.id]) || null;
    if (!overrides) return deck;
    const updatedPairs = deck.pairs.map((pair, idx) => {
      if (overrides[idx]) {
        return {
          ...pair,
          b: { type: "image", value: overrides[idx], fallbackEmoji: pair.b.value }
        };
      }
      return pair;
    });
    return { ...deck, pairs: updatedPairs };
  });

  const customList = Object.values(state.customDecks || {});
  return [...baseWithOverrides, ...customList];
}


// =========================================================
// 4. NAVEGACIÓN ENTRE PANTALLAS Y AUDIO (VOZ + EFECTOS)
// =========================================================

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function goHome() {
  detachRoomListener();
  document.getElementById("victory-modal").classList.add("hidden");
  showScreen("screen-home");
}

function getPlayerProfile() {
  const inputName = document.getElementById("player-name").value.trim();
  state.myName = inputName || "Explorador";
  return { id: state.myId, name: state.myName, avatar: state.myAvatar };
}

function speakWord(text, lang = "en-US") {
  if (!text || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  const speedEl = document.getElementById("voice-speed");
  utter.rate = speedEl ? parseFloat(speedEl.value) : 0.95;
  window.speechSynthesis.speak(utter);
}

// Sonidos alegres generados por navegador sin archivos externos
function playTone(freq, type = "sine", duration = 0.18) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function playMatchSound() {
  playTone(523.25, "triangle", 0.15);
  setTimeout(() => playTone(659.25, "triangle", 0.15), 110);
  setTimeout(() => playTone(783.99, "triangle", 0.25), 220);
}

function playWinSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    setTimeout(() => playTone(n, "triangle", 0.25), i * 130);
  });
}


// =========================================================
// 5. CONFIGURACIÓN DE PARTIDA (ONLINE Y LOCAL)
// =========================================================
function showCreateOnline() {
  getPlayerProfile();
  state.mode = "online";
  document.getElementById("setup-title").textContent = "🌐 Crear Sala en Línea";
  document.getElementById("local-players-setup").classList.add("hidden");
  populateDeckSelect();
  showScreen("screen-setup");
}

function showCreateLocal() {
  const me = getPlayerProfile();
  state.mode = "local";
  document.getElementById("setup-title").textContent = "📱 Partida en este Dispositivo";
  document.getElementById("local-players-setup").classList.remove("hidden");

  const firstInput = document.querySelector(".local-name");
  const firstAvatar = document.querySelector(".local-avatar");
  if (firstInput) firstInput.value = me.name;
  if (firstAvatar) firstAvatar.value = me.avatar;

  populateDeckSelect();
  showScreen("screen-setup");
}

function addLocalPlayerInput() {
  const list = document.getElementById("local-players-list");
  const count = list.querySelectorAll(".local-player-row").length;
  if (count >= 4) return alert("El máximo es de 4 jugadores por partida.");

  const row = document.createElement("div");
  row.className = "local-player-row";
  row.innerHTML = `
    <span>Jugador ${count + 1}:</span>
    <input type="text" class="local-name" value="Jugador ${count + 1}" maxlength="15" />
    <select class="local-avatar">
      <option value="🧚‍♀️">🧚‍♀️</option><option value="🦊">🦊</option>
      <option value="🐼">🐼</option><option value="🚀">🚀</option>
      <option value="🦄">🦄</option><option value="🐱">🐱</option>
    </select>
  `;
  list.appendChild(row);
}

function generateRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  return code;
}

function buildCardsFromDeck(deckId, pairsOption) {
  const deck = getAllDecks().find(d => d.id === deckId) || DEFAULT_DECKS[0];
  let pool = [...deck.pairs].sort(() => Math.random() - 0.5);
  const count = pairsOption === "all" ? pool.length : Math.min(parseInt(pairsOption, 10), pool.length);
  const selectedPairs = pool.slice(0, count);

  const cards = [];
  selectedPairs.forEach((pair, idx) => {
    cards.push({
      uid: `c_${idx}_a`,
      pairId: idx,
      side: "a",
      lang: deck.lang || "en-US",
      content: pair.a,
      flipped: false,
      matched: false
    });
    cards.push({
      uid: `c_${idx}_b`,
      pairId: idx,
      side: "b",
      lang: deck.lang || "en-US",
      content: pair.b,
      flipped: false,
      matched: false
    });
  });


  return cards.sort(() => Math.random() - 0.5);
}
// =========================================================
// 6. CREAR Y UNIRSE A SALAS (ONLINE Y LOCAL)
// =========================================================
function confirmSetup() {
  const deckId = document.getElementById("deck-select").value;
  const pairsOption = document.getElementById("pairs-select").value;
  const deck = getAllDecks().find(d => d.id === deckId) || DEFAULT_DECKS[0];

  if (state.mode === "local") {
    const rows = document.querySelectorAll(".local-player-row");
    const players = [];
    rows.forEach((row, idx) => {
      const name = row.querySelector(".local-name").value.trim() || `Jugador ${idx + 1}`;
      const avatar = row.querySelector(".local-avatar").value;
      players.push({ id: `local_${idx}`, name, avatar, score: 0 });
    });

    state.isHost = true;
    state.roomCode = null;
    state.roomData = {
      status: "playing",
      deckId,
      deckTitle: deck.title,
      pairsOption,
      players,
      turnIndex: 0,
      flippedIndices: [],
      cards: buildCardsFromDeck(deckId, pairsOption)
    };

    document.getElementById("victory-modal").classList.add("hidden");
    showScreen("screen-game");
    renderGameBoard();
    return;
  }

  // Modo Online en Firebase
  const me = getPlayerProfile();
  const code = generateRoomCode();
  state.roomCode = code;
  state.isHost = true;

  const initialRoom = {
    code,
    hostId: me.id,
    status: "lobby",
    deckId,
    deckTitle: deck.title,
    pairsOption,
    lastActivity: Date.now(),
    players: {
      [me.id]: { id: me.id, name: me.name, avatar: me.avatar, score: 0, order: 0 }
    },
    turnIndex: 0,
    flippedIndices: [],
    cards: []
  };

  db.ref("rooms/" + code).set(initialRoom).then(() => {
    listenToRoom(code);
    showScreen("screen-lobby");
  });
}

function joinOnlineRoom() {
  const code = document.getElementById("room-code-input").value.trim().toUpperCase();
  if (code.length !== 4) return alert("Escribe el código de 4 letras de la sala.");

  const me = getPlayerProfile();
  const roomRef = db.ref("rooms/" + code);

  roomRef.once("value", snap => {
    if (!snap.exists()) return alert("No se encontró ninguna sala con ese código.");
    const room = snap.val();

    if (room.lastActivity && Date.now() - room.lastActivity > TWENTY_FOUR_HOURS_MS) {
      roomRef.remove();
      return alert("Esa sala caducó por inactividad. Crea una nueva.");
    }

    const currentPlayers = room.players ? Object.values(room.players) : [];
    if (currentPlayers.length >= 4 && !room.players[me.id]) {
      return alert("La sala ya está llena (máximo 4 jugadores).");
    }

    state.mode = "online";
    state.roomCode = code;
    state.isHost = room.hostId === me.id;

    roomRef.child("players/" + me.id).set({
      id: me.id,
      name: me.name,
      avatar: me.avatar,
      score: 0,
      order: currentPlayers.length
    });
    roomRef.update({ lastActivity: Date.now() });

    listenToRoom(code);
    showScreen("screen-lobby");
  });
}

function copyRoomCode() {
  if (!state.roomCode) return;
  navigator.clipboard?.writeText(state.roomCode);
  alert(`Código ${state.roomCode} copiado al portapapeles ✨`);
}

function detachRoomListener() {
  if (state.roomRef) {
    state.roomRef.off();
    state.roomRef = null;
  }
  state.roomCode = null;
}

function leaveRoom() {
  if (state.mode === "online" && state.roomCode) {
    const code = state.roomCode;
    const myId = state.myId;
    detachRoomListener();
    db.ref(`rooms/${code}/players/${myId}`).remove();
  }
  goHome();
}

function listenToRoom(code) {
  detachRoomListener();
  state.roomRef = db.ref("rooms/" + code);

  state.roomRef.on("value", snap => {
    if (!snap.exists()) {
      alert("La sala ha sido cerrada.");
      goHome();
      return;
    }

    const room = snap.val();
    state.roomData = room;
    state.isHost = room.hostId === state.myId;

    if (room.status === "lobby") {
      document.getElementById("victory-modal").classList.add("hidden");
      showScreen("screen-lobby");
      renderLobby(room);
    } else if (room.status === "playing") {
      document.getElementById("victory-modal").classList.add("hidden");
      showScreen("screen-game");
      renderGameBoard();
    } else if (room.status === "finished") {
      showScreen("screen-game");
      renderGameBoard();
      showVictoryModal(room);
    }
  });
}

function renderLobby(room) {
  document.getElementById("lobby-code").textContent = room.code;
  document.getElementById("lobby-deck-name").textContent = `Tema: ${room.deckTitle}`;
  document.getElementById("lobby-pairs-count").textContent =
    room.pairsOption === "all" ? "Mazo completo" : `${room.pairsOption} pares`;

  const listEl = document.getElementById("lobby-players-list");
  listEl.innerHTML = "";
  const players = getOrderedPlayers(room);

  players.forEach(p => {
    const chip = document.createElement("div");
    chip.className = "player-chip";
    chip.innerHTML = `<span class="p-avatar">${p.avatar}</span><span>${p.name}</span>`;
    listEl.appendChild(chip);
  });

  const startBtn = document.getElementById("btn-host-start");
  const waitMsg = document.getElementById("waiting-host-msg");
  if (state.isHost) {
    startBtn.classList.remove("hidden");
    waitMsg.classList.add("hidden");
  } else {
    startBtn.classList.add("hidden");
    waitMsg.classList.remove("hidden");
  }
}

function getOrderedPlayers(room) {
  if (!room.players) return [];
  if (Array.isArray(room.players)) return room.players;
  return Object.values(room.players).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function startOnlineGame() {
  if (!state.isHost || !state.roomData) return;
  const room = state.roomData;
  const cards = buildCardsFromDeck(room.deckId, room.pairsOption);

  const updates = {
    status: "playing",
    turnIndex: 0,
    flippedIndices: [],
    cards,
    lastActivity: Date.now()
  };

  Object.keys(room.players || {}).forEach(pid => {
    updates[`players/${pid}/score`] = 0;
  });

  state.roomRef.update(updates);
}

// =========================================================
// 7. LÓGICA DEL TABLERO Y TURNOS
// =========================================================
function toggleVisualHint() {
  state.visualHintEnabled = !state.visualHintEnabled;
  const btn = document.getElementById("btn-toggle-hint");
  if (btn) {
    btn.textContent = state.visualHintEnabled ? "💡 Pista: ON" : "💡 Pista: OFF";
    btn.classList.toggle("btn-secondary", state.visualHintEnabled);
    btn.classList.toggle("btn-outline", !state.visualHintEnabled);
  }
  renderGameBoard();
}

function renderGameBoard() {
  const room = state.roomData;
  if (!room) return;

  const players = getOrderedPlayers(room);
  const currentPlayer = players[room.turnIndex % players.length] || players[0];

  // Marcador
  const sb = document.getElementById("scoreboard");
  sb.innerHTML = "";
  players.forEach((p, idx) => {
    const badge = document.createElement("div");
    badge.className = "score-badge" + (idx === room.turnIndex % players.length ? " active-turn" : "");
    badge.innerHTML = `<span>${p.avatar}</span><span>${p.name}:</span><span>${p.score || 0} ⭐</span>`;
    sb.appendChild(badge);
  });

  // Banner de turno
  const banner = document.getElementById("turn-banner");
  if (state.mode === "online") {
    const isMyTurn = currentPlayer.id === state.myId;
    banner.textContent = isMyTurn
      ? `✨ ¡Es tu turno, ${currentPlayer.name}! ✨`
      : `Turno de ${currentPlayer.avatar} ${currentPlayer.name}`;
  } else {
    banner.textContent = `Turno de ${currentPlayer.avatar} ${currentPlayer.name}`;
  }

  // Cartas
  const grid = document.getElementById("board-grid");
  const cards = room.cards || [];
  grid.className = "board-grid" + (cards.length > 16 ? " grid-large" : "");
  grid.innerHTML = "";

  const flippedIndices = room.flippedIndices || [];
  // Detecta la primera carta volteada (si solo hay 1 abierta) para activar la pista de tipo
  const firstFlippedCard = flippedIndices.length === 1 ? cards[flippedIndices[0]] : null;

  cards.forEach((card, index) => {
    const isFlipped = card.matched || flippedIndices.includes(index);
    let hintClass = "";

    if (state.visualHintEnabled && !isFlipped && firstFlippedCard && firstFlippedCard.side) {
      hintClass = card.side !== firstFlippedCard.side ? "hint-candidate" : "hint-same-side";
    }

    const cardEl = document.createElement("div");
    cardEl.className = `memory-card ${isFlipped ? "flipped" : ""} ${card.matched ? "matched" : ""} ${hintClass}`;

    const frontHtml = buildCardFrontHtml(card);
    cardEl.innerHTML = `
      <div class="memory-card-inner">
        <div class="card-face card-back"></div>
        <div class="card-face card-front">${frontHtml}</div>
      </div>
    `;

    cardEl.addEventListener("click", () => handleCardClick(index));
    grid.appendChild(cardEl);
  });
}



function buildCardFrontHtml(card) {
  const c = card.content;
  let speakBtn = "";
  if (c.speak) {
    const safeSpeak = c.speak.replace(/'/g, "\\'");
    speakBtn = `<button type="button" class="speak-mini-btn" onclick="event.stopPropagation(); speakWord('${safeSpeak}', '${card.lang}')">🔊</button>`;
  }

  if (c.type === "emoji") {
    return `${speakBtn}<div class="card-emoji-big">${c.value}</div>`;
  }
  if (c.type === "image") {
    const fallback = c.fallbackEmoji || "🖼️";
    return `${speakBtn}<img class="card-img" src="${c.value}" alt="carta" onerror="this.outerHTML='<div class=\\'card-emoji-big\\'>${fallback}</div>'" />`;
  }
  // Tipo texto (con emoji de apoyo opcional)
  const smallEmoji = c.emoji ? `<div class="card-emoji-small">${c.emoji}</div>` : "";
  return `${speakBtn}${smallEmoji}<div class="card-word">${c.value}</div>`;
}

function handleCardClick(index) {
  const room = state.roomData;
  if (!room || room.status !== "playing" || state.localLock) return;

  const players = getOrderedPlayers(room);
  const currentPlayer = players[room.turnIndex % players.length];

  if (state.mode === "online" && currentPlayer.id !== state.myId) return;

  const cards = room.cards || [];
  const card = cards[index];
  const flipped = [...(room.flippedIndices || [])];

  if (!card || card.matched || flipped.includes(index) || flipped.length >= 2) return;

  // Pronunciar palabra si la carta tiene texto
  if (card.content.speak) {
    speakWord(card.content.speak, card.lang);
  } else {
    playTone(440, "sine", 0.08);
  }

  flipped.push(index);

  if (state.mode === "local") {
    room.flippedIndices = flipped;
    renderGameBoard();
    if (flipped.length === 2) {
      state.localLock = true;
      setTimeout(() => evaluateTurnLocal(), 950);
    }
    return;
  }

  // Online: actualizar cartas volteadas
  state.roomRef.update({
    flippedIndices: flipped,
    lastActivity: Date.now()
  });

  if (flipped.length === 2) {
    state.localLock = true;
    setTimeout(() => evaluateTurnOnline(), 1000);
  }
}

function evaluateTurnLocal() {
  const room = state.roomData;
  const [i1, i2] = room.flippedIndices;
  const c1 = room.cards[i1];
  const c2 = room.cards[i2];

  if (c1.pairId === c2.pairId) {
    c1.matched = true;
    c2.matched = true;
    room.players[room.turnIndex].score += 1;
    playMatchSound();
  } else {
    room.turnIndex = (room.turnIndex + 1) % room.players.length;
  }

  room.flippedIndices = [];
  state.localLock = false;

  if (room.cards.every(c => c.matched)) {
    room.status = "finished";
    renderGameBoard();
    showVictoryModal(room);
  } else {
    renderGameBoard();
  }
}

function evaluateTurnOnline() {
  const room = state.roomData;
  state.localLock = false;
  if (!room || !room.flippedIndices || room.flippedIndices.length < 2) return;

  const [i1, i2] = room.flippedIndices;
  const cards = [...room.cards];
  const c1 = cards[i1];
  const c2 = cards[i2];
  const players = getOrderedPlayers(room);
  const currentPlayer = players[room.turnIndex % players.length];

  const updates = {
    flippedIndices: [],
    lastActivity: Date.now()
  };

  if (c1.pairId === c2.pairId) {
    cards[i1].matched = true;
    cards[i2].matched = true;
    updates.cards = cards;
    updates[`players/${currentPlayer.id}/score`] = (currentPlayer.score || 0) + 1;
    playMatchSound();
  } else {
    updates.turnIndex = (room.turnIndex + 1) % players.length;
  }

  if (cards.every(c => c.matched)) {
    updates.status = "finished";
  }

  state.roomRef.update(updates);
}

// =========================================================
// 8. VICTORIA Y BOTÓN DE REVANCHA ("¡JUGAR DE NUEVO!")
// =========================================================
function showVictoryModal(room) {
  playWinSound();
  const modal = document.getElementById("victory-modal");
  modal.classList.remove("hidden");

  const players = getOrderedPlayers(room).sort((a, b) => (b.score || 0) - (a.score || 0));
  const topScore = players[0]?.score || 0;
  const winners = players.filter(p => (p.score || 0) === topScore);

  const titleEl = document.getElementById("victory-title");
  titleEl.textContent = winners.length > 1
    ? "¡Empate Mágico! 🌟"
    : `¡Ganó ${winners[0].avatar} ${winners[0].name}! 🎉`;

  const rankEl = document.getElementById("victory-ranking");
  rankEl.innerHTML = "";
  players.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "rank-row" + (p.score === topScore ? " winner" : "");
    row.innerHTML = `<span>#${idx + 1} ${p.avatar} ${p.name}</span><span>${p.score || 0} pares ⭐</span>`;
    rankEl.appendChild(row);
  });

  const btnAgain = document.getElementById("btn-play-again");
  const waitMsg = document.getElementById("rematch-wait-msg");
  if (state.isHost) {
    btnAgain.classList.remove("hidden");
    waitMsg.classList.add("hidden");
  } else {
    btnAgain.classList.add("hidden");
    waitMsg.classList.remove("hidden");
  }
}

function playAgain() {
  if (!state.isHost || !state.roomData) return;

  if (state.mode === "local") {
    const room = state.roomData;
    room.players.forEach(p => (p.score = 0));
    room.turnIndex = 0;
    room.flippedIndices = [];
    room.cards = buildCardsFromDeck(room.deckId, room.pairsOption);
    room.status = "playing";
    document.getElementById("victory-modal").classList.add("hidden");
    renderGameBoard();
    return;
  }

  startOnlineGame();
}

// =========================================================
// 9. TALLER DE MAZOS PERSONALIZADOS (TEXTO, EMOJI O IMAGEN)
// =========================================================
function openDeckCreator() {
  document.getElementById("custom-deck-title").value = "";
  const container = document.getElementById("custom-pairs-container");
  container.innerHTML = "";
  for (let i = 0; i < 4; i++) addCustomPairRow();
  renderSavedCustomDecks();
  showScreen("screen-creator");
}

function addCustomPairRow() {
  const container = document.getElementById("custom-pairs-container");
  const idx = container.children.length + 1;
  const div = document.createElement("div");
  div.className = "custom-pair-card";
  div.innerHTML = `
    <strong>Par #${idx}</strong>
    <div class="pair-sides">
      <div class="side-box">
        <label>Carta A:</label>
        <select class="side-type" onchange="toggleSideInputs(this)">
          <option value="text" selected>📝 Palabra</option>
          <option value="emoji">😀 Emoji</option>
          <option value="image">🖼️ Foto / Imagen</option>
        </select>
        <input type="text" class="side-val" placeholder="Ej. Butterfly" />
        <input type="file" class="side-file hidden" accept="image/*" onchange="handleImageUpload(this)" />
      </div>
      <div class="side-box">
        <label>Carta B:</label>
        <select class="side-type" onchange="toggleSideInputs(this)">
          <option value="emoji" selected>😀 Emoji</option>
          <option value="text">📝 Palabra</option>
          <option value="image">🖼️ Foto / Imagen</option>
        </select>
        <input type="text" class="side-val" placeholder="Ej. 🦋" />
        <input type="file" class="side-file hidden" accept="image/*" onchange="handleImageUpload(this)" />
      </div>
    </div>
  `;
  container.appendChild(div);
}

function toggleSideInputs(selectEl) {
  const box = selectEl.parentElement;
  const valInput = box.querySelector(".side-val");
  const fileInput = box.querySelector(".side-file");

  if (selectEl.value === "image") {
    valInput.placeholder = "Pega URL o sube foto abajo...";
    fileInput.classList.remove("hidden");
  } else if (selectEl.value === "emoji") {
    valInput.placeholder = "Pega un emoji (ej. 🐶)";
    fileInput.classList.add("hidden");
  } else {
    valInput.placeholder = "Escribe la palabra...";
    fileInput.classList.add("hidden");
  }
}

function handleImageUpload(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxDim = 220;
      let w = img.width;
      let h = img.height;
      if (w > h && w > maxDim) { h *= maxDim / w; w = maxDim; }
      else if (h > maxDim) { w *= maxDim / h; h = maxDim; }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      const valInput = fileInput.parentElement.querySelector(".side-val");
      valInput.value = canvas.toDataURL("image/webp", 0.78);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

const ADMIN_PASS = "papa2026"; // <-- Cambia esta contraseña por la tuya
state.isAdmin = false;
state.pendingDecks = {};

function toggleAdminMode() {
  if (state.isAdmin) {
    state.isAdmin = false;
    document.getElementById("admin-panel").classList.add("hidden");
    document.getElementById("btn-admin-login").textContent = "🔒 Soy el Administrador";
    renderSavedCustomDecks();
    return;
  }

  const pass = prompt("Ingresa la contraseña de Administrador:");
  if (pass !== ADMIN_PASS) return alert("Contraseña incorrecta.");

  state.isAdmin = true;
  document.getElementById("admin-panel").classList.remove("hidden");
  document.getElementById("btn-admin-login").textContent = "🔓 Salir de Modo Admin";
  renderSavedCustomDecks();

  db.ref("pendingDecks").on("value", snap => {
    state.pendingDecks = snap.val() || {};
    renderPendingDecks();
  });
}

function saveCustomDeck() {
  const title = document.getElementById("custom-deck-title").value.trim();
  const lang = document.getElementById("custom-deck-lang").value;
  if (!title) return alert("Ponle un nombre a tu mazo.");

  const pairCards = document.querySelectorAll(".custom-pair-card");
  const pairs = [];

  pairCards.forEach(card => {
    const boxes = card.querySelectorAll(".side-box");
    const sideA = extractSideData(boxes);
    const sideB = extractSideData(boxes);
    if (sideA && sideB) pairs.push({ a: sideA, b: sideB });
  });

  if (pairs.length < 3) return alert("Agrega al menos 3 pares completos.");
  if (pairs.length > 35) return alert("El máximo permitido por mazo es de 35 pares.");

  const id = "custom_" + Date.now();
  const deckData = {
    id,
    title: `⭐ ${title}`,
    category: "Comunidad",
    lang,
    createdAt: Date.now(),
    pairs
  };

  // Si tú estás en modo Admin, se publica directo; si es otro papá, va a revisión
  const targetRef = state.isAdmin ? "customDecks/" + id : "pendingDecks/" + id;

  db.ref(targetRef).set(deckData).then(() => {
    alert(
      state.isAdmin
        ? "¡Mazo publicado directamente en la lista! ✨"
        : "¡Gracias! Tu mazo fue enviado a revisión y aparecerá en cuanto el administrador lo apruebe. 🌟"
    );
    goHome();
  });
}

function extractSideData(box) {
  const type = box.querySelector(".side-type").value;
  const value = box.querySelector(".side-val").value.trim();
  if (!value) return null;
  if (type === "text") return { type: "text", value, speak: value };
  return { type, value };
}

function renderSavedCustomDecks() {
  const list = document.getElementById("saved-custom-decks-list");
  if (!list) return;
  list.innerHTML = "";
  const decks = Object.values(state.customDecks);

  if (decks.length === 0) {
    list.innerHTML = `<p class="hint-text">Aún no hay mazos de la comunidad publicados.</p>`;
    return;
  }

  decks.forEach(d => {
    const item = document.createElement("div");
    item.className = "saved-deck-item";
    const deleteBtn = state.isAdmin
      ? `<button type="button" class="btn btn-sm btn-outline" onclick="deleteCustomDeck('${d.id}')">🗑️ Borrar</button>`
      : "";
    item.innerHTML = `<span>${d.title} (${d.pairs.length} pares)</span>${deleteBtn}`;
    list.appendChild(item);
  });
}

function renderPendingDecks() {
  const list = document.getElementById("pending-decks-list");
  if (!list) return;
  list.innerHTML = "";
  const decks = Object.values(state.pendingDecks);

  if (decks.length === 0) {
    list.innerHTML = `<p class="hint-text">No hay mazos pendientes por revisar. 🎉</p>`;
    return;
  }

  decks.forEach(d => {
    const card = document.createElement("div");
    card.className = "custom-pair-card";
    const previewItems = d.pairs
      .map((p, idx) => `<li><strong>#${idx + 1}:</strong> ${p.a.value} ↔️ ${p.b.type === "image" ? "[Imagen]" : p.b.value}</li>`)
      .join("");

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <strong>${d.title} (${d.lang})</strong>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-sm btn-secondary" onclick="loadPendingToEdit('${d.id}')">✏️ Editar</button>
          <button type="button" class="btn btn-sm btn-primary" onclick="approvePendingDeck('${d.id}')">✅ Aprobar</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="rejectPendingDeck('${d.id}')">🗑️ Rechazar</button>
        </div>
      </div>
      <ul style="margin-top:8px; padding-left:18px; font-size:0.9rem;">${previewItems}</ul>
    `;
    list.appendChild(card);
  });
}

function loadPendingToEdit(id) {
  const d = state.pendingDecks[id];
  if (!d) return;

  document.getElementById("custom-deck-title").value = d.title.replace(/^⭐\s*/, "");
  document.getElementById("custom-deck-lang").value = d.lang || "en-US";

  const container = document.getElementById("custom-pairs-container");
  container.innerHTML = "";

  d.pairs.forEach(pair => {
    addCustomPairRow();
    const lastCard = container.lastElementChild;
    const boxes = lastCard.querySelectorAll(".side-box");

    [pair.a, pair.b].forEach((side, i) => {
      const select = boxes[i].querySelector(".side-type");
      const valInput = boxes[i].querySelector(".side-val");
      select.value = side.type;
      toggleSideInputs(select);
      valInput.value = side.value;
    });
  });

  // Borra el borrador viejo de pendientes para que al guardar quede la versión editada
  db.ref("pendingDecks/" + id).remove();
  alert("Mazo cargado arriba para editar. Cuando termines, dale a Guardar para publicarlo.");
}

function approvePendingDeck(id) {
  const d = state.pendingDecks[id];
  if (!d) return;
  db.ref("customDecks/" + id).set(d).then(() => {
    db.ref("pendingDecks/" + id).remove();
    alert("¡Mazo aprobado y publicado! ✨");
  });
}

function rejectPendingDeck(id) {
  if (confirm("¿Rechazar y eliminar este mazo pendiente?")) {
    db.ref("pendingDecks/" + id).remove();
  }
}

function deleteCustomDeck(id) {
  if (confirm("¿Seguro que quieres eliminar este mazo publicado?")) {
    db.ref("customDecks/" + id).remove();
  }
}
