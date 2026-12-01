document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-cuentos");
  const progresoTexto = document.getElementById("progreso-texto");
  const leidos = JSON.parse(localStorage.getItem("cuentosLeidos")) || [];

  progresoTexto.textContent = `Stories read: ${leidos.length} / ${cuentos.length}`;

  cuentos.forEach(cuento => {
    const yaLeido = leidos.includes(cuento.id);
    const card = document.createElement("a");
    card.href = `./lector.html?id=${cuento.id}`;
    card.className = `card-cuento ${yaLeido ? "leido" : ""}`;

    card.innerHTML = `
      <img src="${cuento.imagen}" alt="${cuento.titulo}" class="card-img" onerror="this.src='https://placehold.co'">
      <div class="card-body">
        <div>
          <span class="badge-tag">${cuento.tema}</span>
          <h3>${cuento.titulo}</h3>
        </div>
        <div class="status-star">${yaLeido ? "⭐ Completed!" : "📖 Tap to read"}</div>
      </div>
    `;
    lista.appendChild(card);
  });
});
