document.addEventListener("DOMContentLoaded", () => {
  // Si no estamos en lector.html, detiene el script sin marcar error
  const tituloEl = document.getElementById("titulo-cuento");
  if (!tituloEl) return;

  if (typeof cuentos === "undefined" || !Array.isArray(cuentos) || cuentos.length === 0) {
    tituloEl.textContent = "Error: Revisa las comas en cuentos.js";
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const cuentoId = params.get("id");
  const cuento = cuentos.find(c => c && c.id === cuentoId) || cuentos[0];

  tituloEl.textContent = cuento.titulo;
  const imgEl = document.getElementById("imagen-cuento");
  imgEl.src = `${cuento.imagen}?v=${Date.now()}`;
  imgEl.onerror = () => { 
    imgEl.onerror = null;
    imgEl.src = 'https://placehold.co'; 
  };

  const contenedor = document.getElementById("contenedor-parrafos");
  const selectVelocidad = document.getElementById("velocidad");
  const btnToggleAudio = document.getElementById("btn-toggle-audio");
  let audioActivo = false;

  function leerTexto(texto, elementoFila = null) {
    window.speechSynthesis.cancel();
    document.querySelectorAll(".parrafo-row").forEach(r => r.classList.remove("leyendo"));
    if (elementoFila) elementoFila.classList.add("leyendo");

    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = "en-US";
    utterance.rate = parseFloat(selectVelocidad.value);

    const voces = window.speechSynthesis.getVoices();
    const vozIngles = voces.find(v => v.lang === "en-US" && (v.name.includes("Samantha") || v.name.includes("Google") || v.default));
    if (vozIngles) utterance.voice = vozIngles;

    utterance.onend = () => {
      if (elementoFila) elementoFila.classList.remove("leyendo");
    };

    window.speechSynthesis.speak(utterance);
  }

  // 1. Renderizar párrafos
  cuento.parrafos.forEach(texto => {
    const row = document.createElement("div");
    row.className = "parrafo-row";

    const btn = document.createElement("button");
    btn.className = "btn-speak oculto";
    btn.textContent = "🔊";
    btn.onclick = () => leerTexto(texto, row);

    const p = document.createElement("p");
    p.className = "parrafo-texto";
    p.textContent = texto;

    row.appendChild(btn);
    row.appendChild(p);
    contenedor.appendChild(row);
  });

  // Botón maestro de audio
  btnToggleAudio.onclick = () => {
    audioActivo = !audioActivo;
    window.speechSynthesis.cancel();
    btnToggleAudio.textContent = audioActivo ? "🔊 Audio Buttons: ON" : "🔇 Audio Buttons: OFF";
    btnToggleAudio.classList.toggle("active", audioActivo);
    document.querySelectorAll(".btn-speak").forEach(btn => {
      btn.classList.toggle("oculto", !audioActivo);
    });
  };

  // 2. Panel oculto y renderizado de Verbos + Palabras
  const btnToggleAyuda = document.getElementById("btn-toggle-ayuda");
  const panelAyuda = document.getElementById("panel-ayuda");

  btnToggleAyuda.onclick = () => {
    const estaOculto = panelAyuda.classList.toggle("oculto");
    btnToggleAyuda.textContent = estaOculto ? "💡 Show Words & Verbs Help" : "🙈 Hide Words & Verbs Help";
  };

  function crearTarjetaAyuda(item, contenedorDestino) {
    const div = document.createElement("div");
    div.className = "ayuda-card";
    div.innerHTML = `
      <div class="ayuda-top">
        <span><strong>${item.palabra}</strong> — ${item.significado}</span>
        <span>🔊</span>
      </div>
      <div class="ayuda-ejemplo">
        "${item.ejemplo}"
        <small>${item.traduccionEjemplo}</small>
      </div>
    `;
    div.onclick = () => leerTexto(`${item.palabra}. ${item.ejemplo}`);
    contenedorDestino.appendChild(div);
  }

  const verbosGrid = document.getElementById("lista-verbos");
  if (cuento.verbos) {
    cuento.verbos.forEach(v => crearTarjetaAyuda(v, verbosGrid));
  }

  const vocabGrid = document.getElementById("lista-vocabulario");
  if (cuento.vocabulario) {
    cuento.vocabulario.forEach(p => crearTarjetaAyuda(p, vocabGrid));
  }

  // 3. Renderizar preguntas de comprensión
  const quizContainer = document.getElementById("contenedor-quiz");
  if (cuento.preguntas && cuento.preguntas.length > 0) {
    cuento.preguntas.forEach((q, qIndex) => {
      const card = document.createElement("div");
      card.className = "pregunta-card";

      const header = document.createElement("div");
      header.className = "pregunta-header";

      const btnAudioQ = document.createElement("button");
      btnAudioQ.className = "btn-speak oculto";
      btnAudioQ.style.minWidth = "40px";
      btnAudioQ.style.minHeight = "40px";
      btnAudioQ.style.fontSize = "1.1rem";
      btnAudioQ.textContent = "🔊";
      btnAudioQ.onclick = () => leerTexto(q.pregunta);

      const spanQ = document.createElement("span");
      spanQ.textContent = `${qIndex + 1}. ${q.pregunta}`;

      header.appendChild(btnAudioQ);
      header.appendChild(spanQ);
      card.appendChild(header);

      const opcionesDiv = document.createElement("div");
      opcionesDiv.className = "opciones-grid";

      q.opciones.forEach((opcionTexto, optIndex) => {
        const btnOpt = document.createElement("button");
        btnOpt.className = "btn-opcion";
        btnOpt.textContent = opcionTexto;

        btnOpt.onclick = () => {
          opcionesDiv.querySelectorAll(".btn-opcion").forEach(b => {
            b.classList.remove("correcta", "incorrecta");
            b.textContent = b.textContent.replace("✅ ", "");
          });

          if (optIndex === q.correcta) {
            btnOpt.classList.add("correcta");
            btnOpt.textContent = `✅ ${opcionTexto}`;
            leerTexto("Great job!");
          } else {
            btnOpt.classList.add("incorrecta");
            leerTexto("Try again");
          }
        };

        opcionesDiv.appendChild(btnOpt);
      });

      card.appendChild(opcionesDiv);
      quizContainer.appendChild(card);
    });
  }

  // 4. Botón marcar como leído
  const btnCompletado = document.getElementById("btn-completado");
  let leidos = JSON.parse(localStorage.getItem("cuentosLeidos")) || [];

  function actualizarBotonEstado() {
    if (leidos.includes(cuento.id)) {
      btnCompletado.textContent = "✅ Story Completed!";
      btnCompletado.classList.add("done");
    } else {
      btnCompletado.textContent = "⭐ Mark as Read!";
      btnCompletado.classList.remove("done");
    }
  }

  btnCompletado.onclick = () => {
    if (leidos.includes(cuento.id)) {
      leidos = leidos.filter(id => id !== cuento.id);
    } else {
      leidos.push(cuento.id);
    }
    localStorage.setItem("cuentosLeidos", JSON.stringify(leidos));
    actualizarBotonEstado();
  };

  actualizarBotonEstado();
});
