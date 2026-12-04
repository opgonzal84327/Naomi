// =========================================================
// LOTERÍA MÁGICA — LÓGICA MULTIJUGADOR Y AUDIO (BLOQUE 1/3)
// =========================================================

// 1. CONFIGURACIÓN DE FIREBASE (Pega aquí tu mismo firebaseConfig de app.js)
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
try {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.database();
} catch (err) {
  console.warn("Firebase no inicializado. Revisa firebaseConfig:", err);
}

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

// 2. ESTADO GLOBAL DE LOTERÍA
const state = {
  myId: "p_" + Math.random().toString(36).substring(2, 9),
  myName: "",
  myAvatar: "🦄",
  roomCode: null,
  isHost: false,
  roomRef: null,
  roomData: null,
  deckOverrides: {},
  myBoard: [],       // Array de cartas asignadas a este jugador
  markedIndices: [], // Índices marcados con estrella en su tabla
  callerTimer: null,
  lastSpokenIndex: -1
};

// 3. INICIALIZACIÓN Y LIMPIEZA DE SALAS INACTIVAS (24H)
window.addEventListener("DOMContentLoaded", () => {
  setupAvatarPicker();
  populateLoteriaDeckSelect();
  cleanupInactiveLoteriaRooms();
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

function cleanupInactiveLoteriaRooms() {
  if (!db) return;
  const cutoff = Date.now() - TWENTY_FOUR_HOURS_MS;
  db.ref("loteriaRooms").orderByChild("lastActivity").endAt(cutoff).once("value", snap => {
    if (!snap.exists()) return;
    const updates = {};
    snap.forEach(child => {
      updates[child.key] = null;
    });
    db.ref("loteriaRooms").update(updates);
  });
}

function listenDeckOverrides() {
  if (!db) return;
  db.ref("deckOverrides").on("value", snap => {
    state.deckOverrides = snap.val() || {};
  });
}

function populateLoteriaDeckSelect() {
  const select = document.getElementById("loteria-deck-select");
  if (!select) return;
  select.innerHTML = "";
  getAllLoteriaDecks().forEach(deck => {
    const opt = document.createElement("option");
    opt.value = deck.id;
    opt.textContent = deck.title;
    select.appendChild(opt);
  });
}

// Busca si la palabra ya tiene imagen personalizada en deckOverrides (de Lotería o Memorama)
function resolveCardVisual(deckId, card) {
  const directOverride = state.deckOverrides?.[deckId]?.[card.id];
  if (directOverride) return { type: "image", value: directOverride };

  // Reutiliza fotos subidas en otros mazos (ej. Memorama) si coincide la palabra en inglés
  if (typeof DEFAULT_DECKS !== "undefined" && state.deckOverrides) {
    const targetWord = card.word.trim().toLowerCase();
    for (const mDeck of DEFAULT_DECKS) {
      const mOverrides = state.deckOverrides[mDeck.id];
      if (!mOverrides) continue;
      const pairIdx = mDeck.pairs.findIndex(p => p.a.value.trim().toLowerCase() === targetWord);
      if (pairIdx !== -1 && mOverrides[pairIdx]) {
        return { type: "image", value: mOverrides[pairIdx] };
      }
    }
  }

  return { type: card.boardType, value: card.boardVal };
}

// 4. NAVEGACIÓN Y VOZ
function showScreen(screenId) {
  ["screen-home", "screen-setup", "screen-lobby", "screen-game"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== screenId);
  });
}

function goHome() {
  stopCallerTimer();
  if (state.roomRef) {
    state.roomRef.off();
    state.roomRef = null;
  }
  state.roomCode = null;
  state.roomData = null;
  document.getElementById("victory-modal").classList.add("hidden");
  showScreen("screen-home");
}

function showJoinBox() {
  document.getElementById("join-box").classList.toggle("hidden");
}

function openSetupScreen() {
  const name = document.getElementById("player-name").value.trim();
  if (!name) return alert("Por favor escribe tu nombre primero.");
  state.myName = name;
  showScreen("screen-setup");
}

function speakCardText(text, lang = "en-US") {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  const speedEl = document.getElementById("voice-speed");
  utter.rate = speedEl ? parseFloat(speedEl.value) : 0.95;
  window.speechSynthesis.speak(utter);
}

function repeatCurrentAudio() {
  const room = state.roomData;
  if (!room || room.status !== "playing" || room.isPaused) return;
  if (room.currentIndex < 0 || !room.drawnDeck) return;
  const currentCard = room.drawnDeck[room.currentIndex];
  if (currentCard) {
    speakCardText(currentCard.speak || currentCard.word, room.lang || "en-US");
  }
}
// =========================================================
// LOTERÍA MÁGICA — SALAS, MAZO FORZOSO Y GRITÓN (BLOQUE 2/3)
// =========================================================

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Arma el mazo de 30, 40 o 54 incluyendo forzosamente las cartas con required: true
function buildLoteriaDeck(deckObj, targetSize) {
  const allCards = deckObj.cards || [];
  if (targetSize >= allCards.length) {
    return shuffleArray(allCards);
  }
  const mandatory = allCards.filter(c => c.required === true);
  const optional = shuffleArray(allCards.filter(c => !c.required));
  const combined = [...mandatory, ...optional].slice(0, targetSize);
  return shuffleArray(combined);
}

function createLoteriaRoom() {
  if (!db) return alert("Revisa la configuración de Firebase en loteria-app.js.");
  const deckId = document.getElementById("loteria-deck-select").value;
  const deckSize = parseInt(document.getElementById("deck-size-select").value, 10);
  const boardSize = parseInt(document.getElementById("board-size-select").value, 10);
  const gameMode = document.getElementById("game-mode-select").value;
  const callerSpeed = parseInt(document.getElementById("caller-speed-select").value, 10);

  const deckObj = getAllLoteriaDecks().find(d => d.id === deckId) || LOTERIA_DECKS[0];
  const code = generateRoomCode();
  const drawnDeck = buildLoteriaDeck(deckObj, deckSize);

  state.roomCode = code;
  state.isHost = true;
  state.lastSpokenIndex = -1;

  const initialData = {
    code,
    hostId: state.myId,
    status: "lobby",
    isPaused: false,
    deckId: deckObj.id,
    deckTitle: deckObj.title,
    lang: deckObj.lang || "en-US",
    deckSize: drawnDeck.length,
    boardSize,
    gameMode,
    callerSpeed,
    roundNumber: 1,
    currentIndex: -1,
    drawnDeck,
    winner: null,
    lastActivity: Date.now(),
    players: {
      [state.myId]: {
        id: state.myId,
        name: state.myName,
        avatar: state.myAvatar,
        joinedAt: Date.now()
      }
    }
  };

  db.ref(`loteriaRooms/${code}`).set(initialData).then(() => {
    subscribeToLoteriaRoom(code);
  });
}

function joinRoom() {
  if (!db) return alert("Revisa la configuración de Firebase.");
  const name = document.getElementById("player-name").value.trim();
  const code = document.getElementById("room-code-input").value.trim().toUpperCase();
  if (!name) return alert("Escribe tu nombre primero.");
  if (code.length !== 4) return alert("El código debe tener 4 letras.");

  state.myName = name;
  db.ref(`loteriaRooms/${code}`).once("value", snap => {
    if (!snap.exists()) return alert("No existe ninguna sala con ese código.");
    state.roomCode = code;
    state.isHost = false;
    state.lastSpokenIndex = -1;

    db.ref(`loteriaRooms/${code}/players/${state.myId}`).set({
      id: state.myId,
      name: state.myName,
      avatar: state.myAvatar,
      joinedAt: Date.now()
    }).then(() => {
      db.ref(`loteriaRooms/${code}/lastActivity`).set(Date.now());
      subscribeToLoteriaRoom(code);
    });
  });
}

function leaveRoom() {
  if (state.roomRef && state.roomCode) {
    db.ref(`loteriaRooms/${state.roomCode}/players/${state.myId}`).remove();
  }
  goHome();
}

function startLoteriaMatch() {
  if (!state.isHost || !state.roomCode) return;
  db.ref(`loteriaRooms/${state.roomCode}`).update({
    status: "playing",
    isPaused: false,
    currentIndex: 0,
    winner: null,
    lastActivity: Date.now()
  });
}

function startNewRound() {
  if (!state.isHost || !state.roomData) return;
  const room = state.roomData;
  const deckObj = getAllLoteriaDecks().find(d => d.id === room.deckId) || LOTERIA_DECKS[0];
  const newDeck = buildLoteriaDeck(deckObj, room.deckSize);
  const nextRound = (room.roundNumber || 1) + 1;

  stopCallerTimer();
  state.lastSpokenIndex = -1;

  db.ref(`loteriaRooms/${state.roomCode}`).update({
    status: "playing",
    isPaused: false,
    roundNumber: nextRound,
    currentIndex: 0,
    drawnDeck: newDeck,
    winner: null,
    lastActivity: Date.now()
  });
}

function togglePauseGame() {
  if (!state.isHost || !state.roomData || state.roomData.status !== "playing") return;
  const nextPaused = !state.roomData.isPaused;
  if (nextPaused && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  db.ref(`loteriaRooms/${state.roomCode}`).update({
    isPaused: nextPaused,
    lastActivity: Date.now()
  });
}

function drawNextCard() {
  if (!state.isHost || !state.roomData || state.roomData.status !== "playing") return;
  const room = state.roomData;
  if (room.isPaused) return;

  const nextIdx = (room.currentIndex ?? -1) + 1;
  if (nextIdx >= room.drawnDeck.length) {
    stopCallerTimer();
    return;
  }
  db.ref(`loteriaRooms/${state.roomCode}`).update({
    currentIndex: nextIdx,
    lastActivity: Date.now()
  });
}

function syncCallerTimer(room) {
  stopCallerTimer();
  if (!state.isHost || room.status !== "playing" || room.isPaused) return;
  if (!room.callerSpeed || room.callerSpeed <= 0) return;

  state.callerTimer = setInterval(() => {
    if (!state.roomData || state.roomData.isPaused || state.roomData.status !== "playing") {
      stopCallerTimer();
      return;
    }
    drawNextCard();
  }, room.callerSpeed);
}

function stopCallerTimer() {
  if (state.callerTimer) {
    clearInterval(state.callerTimer);
    state.callerTimer = null;
  }
}
// =========================================================
// LOTERÍA MÁGICA — RENDERIZADO, TABLERO Y VALIDACIÓN (BLOQUE 3/3)
// =========================================================
let currentRenderedRound = 0;

function subscribeToLoteriaRoom(code) {
  if (state.roomRef) state.roomRef.off();
  state.roomRef = db.ref(`loteriaRooms/${code}`);
  currentRenderedRound = 0;

  state.roomRef.on("value", snap => {
    if (!snap.exists()) {
      alert("La sala se cerró.");
      goHome();
      return;
    }
    const room = snap.val();
    state.roomData = room;
    state.isHost = room.hostId === state.myId;

    if (room.status === "lobby") {
      stopCallerTimer();
      document.getElementById("victory-modal").classList.add("hidden");
      renderLobby(room);
      showScreen("screen-lobby");
    } else if (room.status === "playing") {
      document.getElementById("victory-modal").classList.add("hidden");
      ensurePlayerBoardForRound(room);
      renderGameScreen(room);
      showScreen("screen-game");
      syncCallerTimer(room);
    } else if (room.status === "finished") {
      stopCallerTimer();
      renderGameScreen(room);
      showVictoryModal(room);
    }
  });
}

function renderLobby(room) {
  document.getElementById("lobby-code").textContent = room.code;
  const modeLabel = room.gameMode === "audio" ? "🎧 Solo Audio" : "👀 Normal";
  document.getElementById("lobby-config-summary").textContent =
    `${room.deckTitle} • ${room.deckSize} cartas • Tabla ${room.boardSize === 9 ? "3×3" : "4×4"} • ${modeLabel}`;

  const list = document.getElementById("lobby-players");
  list.innerHTML = "";
  Object.values(room.players || {}).forEach(p => {
    const chip = document.createElement("div");
    chip.className = "player-chip";
    chip.innerHTML = `<span>${p.avatar}</span><span>${p.name}</span>`;
    list.appendChild(chip);
  });

  document.getElementById("btn-start-loteria").classList.toggle("hidden", !state.isHost);
}

// Genera una tabla única al iniciar o al cambiar de ronda usando solo cartas del mazo activo
function ensurePlayerBoardForRound(room) {
  const round = room.roundNumber || 1;
  if (currentRenderedRound === round && state.myBoard.length === room.boardSize) return;

  currentRenderedRound = round;
  state.markedIndices = [];
  const pool = shuffleArray(room.drawnDeck || []);
  state.myBoard = pool.slice(0, room.boardSize);
}

function renderGameScreen(room) {
  document.getElementById("game-room-code").textContent = room.code;

  // Jugadores arriba
  const pBar = document.getElementById("players-bar");
  pBar.innerHTML = "";
  Object.values(room.players || {}).forEach(p => {
    const tag = document.createElement("span");
    tag.className = "mini-player";
    tag.textContent = `${p.avatar} ${p.name}`;
    pBar.appendChild(tag);
  });

  // Controles exclusivos del anfitrión
  const btnPause = document.getElementById("btn-pause-game");
  const btnNewRound = document.getElementById("btn-new-round");
  const btnNext = document.getElementById("btn-next-card");

  btnPause.classList.toggle("hidden", !state.isHost);
  btnNewRound.classList.toggle("hidden", !state.isHost);
  btnNext.classList.toggle("hidden", !state.isHost || room.callerSpeed > 0);

  btnPause.textContent = room.isPaused ? "▶️ Reanudar" : "⏸️ Pausa";
  document.getElementById("pause-banner").classList.toggle("hidden", !room.isPaused);

  // Estado del mazo y modo
  const drawn = room.drawnDeck || [];
  const idx = room.currentIndex ?? -1;
  const total = drawn.length;
  const isAudioOnly = room.gameMode === "audio";

  document.getElementById("deck-counter").textContent = `Carta ${Math.max(0, idx + 1)} / ${total}`;
  document.getElementById("mode-badge").textContent = isAudioOnly ? "🎧 Solo Audio (Sin historial)" : "👀 Normal";

  // Zona del gritón (Carta actual)
  const display = document.getElementById("current-called-display");
  const currentCard = idx >= 0 && idx < total ? drawn[idx] : null;

  if (!currentCard) {
    display.innerHTML = `<span class="waiting-text">Esperando primera carta...</span>`;
  } else if (isAudioOnly) {
    display.innerHTML = `<span class="called-audio-only">🔊 Escucha con atención...</span>`;
  } else {
    display.innerHTML = `<span class="called-word">${currentCard.word}</span>`;
  }

  // Canta automáticamente la palabra nueva (si no está pausado)
  if (currentCard && idx !== state.lastSpokenIndex && !room.isPaused && room.status === "playing") {
    state.lastSpokenIndex = idx;
    speakCardText(currentCard.speak || currentCard.word, room.lang || "en-US");
  }

  // Historial (se oculta por completo en modo Solo Audio)
  const histWrapper = document.getElementById("history-strip-wrapper");
  histWrapper.classList.toggle("hidden", isAudioOnly);
  if (!isAudioOnly) {
    const strip = document.getElementById("history-strip");
    strip.innerHTML = "";
    const pastCards = idx >= 0 ? drawn.slice(0, idx + 1).reverse() : [];
    pastCards.forEach(c => {
      const pill = document.createElement("span");
      pill.className = "history-pill";
      pill.textContent = c.word;
      strip.appendChild(pill);
    });
  }

  renderPlayerBoard(room);
}

function renderPlayerBoard(room) {
  const boardEl = document.getElementById("player-board");
  boardEl.className = "loteria-board " + (room.boardSize === 9 ? "grid-3" : "grid-4");
  if (room.isPaused) boardEl.classList.add("board-paused");
  boardEl.innerHTML = "";

  state.myBoard.forEach((card, cellIdx) => {
    const isMarked = state.markedIndices.includes(cellIdx);
    const cell = document.createElement("div");
    cell.className = "loteria-cell" + (isMarked ? " marked" : "");

    const visual = resolveCardVisual(room.deckId, card);
    if (visual.type === "image") {
      cell.innerHTML = `<img src="${visual.value}" alt="${card.word}" class="cell-img" />`;
    } else if (visual.type === "math") {
      cell.innerHTML = `<span class="cell-math">${visual.value}</span>`;
    } else {
      cell.innerHTML = `<span class="cell-emoji">${visual.value}</span>`;
    }

    cell.addEventListener("click", () => {
      if (room.isPaused || room.status !== "playing") return;
      if (state.markedIndices.includes(cellIdx)) {
        state.markedIndices = state.markedIndices.filter(i => i !== cellIdx);
      } else {
        state.markedIndices.push(cellIdx);
      }
      renderPlayerBoard(room);
    });

    boardEl.appendChild(cell);
  });
}

function claimLoteria() {
  const room = state.roomData;
  if (!room || room.status !== "playing" || room.isPaused) return;

  if (state.markedIndices.length < room.boardSize) {
    alert(`¡Aún te faltan ${room.boardSize - state.markedIndices.length} casillas por llenar!`);
    return;
  }

  const calledIds = new Set((room.drawnDeck || []).slice(0, (room.currentIndex ?? -1) + 1).map(c => c.id));
  const allValid = state.myBoard.every(card => calledIds.has(card.id));

  if (!allValid) {
    alert("🧐 ¡Todavía no! Revisamos tu tabla y hay al menos una carta que aún no ha salido.");
    return;
  }

  db.ref(`loteriaRooms/${state.roomCode}`).update({
    status: "finished",
    winner: {
      id: state.myId,
      name: state.myName,
      avatar: state.myAvatar
    },
    lastActivity: Date.now()
  });
}

function showVictoryModal(room) {
  const modal = document.getElementById("victory-modal");
  const text = document.getElementById("victory-text");
  const winner = room.winner || { avatar: "🏆", name: "Alguien" };
  text.textContent = `${winner.avatar} ¡${winner.name} ganó la Lotería! 🎉`;

  document.getElementById("btn-modal-new-round").classList.toggle("hidden", !state.isHost);
  modal.classList.remove("hidden");
}

function getAllLoteriaDecks() {
  const baseLoteria = typeof LOTERIA_DECKS !== "undefined" ? LOTERIA_DECKS : [];
  const memoryDecks = typeof DEFAULT_DECKS !== "undefined" ? DEFAULT_DECKS : [];

  const convertedMemory = memoryDecks.map(md => ({
    id: md.id,
    title: `${md.title} (${md.pairs.length} cartas)`,
    lang: md.lang || "en-US",
    cards: md.pairs.map((p, idx) => ({
      id: idx,
      word: p.a.value,
      speak: p.a.speak || p.a.value,
      boardType: p.b.type === "emoji" ? "emoji" : (p.b.type === "image" ? "image" : "math"),
      boardVal: p.b.value
    }))
  }));

  return [...baseLoteria, ...convertedMemory];
}