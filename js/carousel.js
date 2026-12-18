// Carrossel com scroll-snap: o deslizar no celular é nativo
function comFallback(img) {
  img.addEventListener("error", () => {
    const aviso = document.createElement("div");
    aviso.className = "sem-foto";
    aviso.textContent = "♥ Adicione " + img.getAttribute("src").split("/").pop();
    img.replaceWith(aviso);
  }, { once: true });
}

function criarCarousel(raiz, fotos) {
  raiz.innerHTML = `
    <div class="barras">${fotos.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}"><i></i></button>`).join("")}</div>
    <div class="trilho" tabindex="0">${fotos.map(f => `<figure>
      <img src="${f.foto}" alt="${f.titulo}" loading="lazy">
      <figcaption><small>${f.data}</small><strong>${f.titulo}</strong><span>${f.legenda}</span></figcaption>
    </figure>`).join("")}</div>
    <span class="conta"></span>
    <button class="pausa" type="button"></button>
    <button class="seta ant" type="button" aria-label="Foto anterior">‹</button>
    <button class="seta prox" type="button" aria-label="Próxima foto">›</button>`;

  const trilho = raiz.querySelector(".trilho");
  const barras = [...raiz.querySelectorAll(".barras button")];
  const pausa = raiz.querySelector(".pausa");
  let atual = -1;

  const ir = i => trilho.scrollTo({ left: trilho.clientWidth * ((i + fotos.length) % fotos.length), behavior: "smooth" });
  const marcar = () => {
    const i = Math.round(trilho.scrollLeft / (trilho.clientWidth || 1));
    if (i === atual) return;
    atual = i;
    barras.forEach((b, j) => {
      b.classList.toggle("feita", j < i);
      b.classList.toggle("ativa", j === i);
    });
    raiz.querySelector(".conta").textContent = `${i + 1} / ${fotos.length}`;
  };
  const pausar = sim => {
    raiz.classList.toggle("pausado", sim);
    pausa.textContent = sim ? "▶" : "❚❚";
    pausa.setAttribute("aria-label", sim ? "Retomar passagem automática" : "Pausar passagem automática");
  };

  trilho.querySelectorAll("img").forEach(comFallback);
  trilho.addEventListener("scroll", marcar, { passive: true });
  trilho.addEventListener("click", e => { if (e.target.tagName === "IMG") abrirLightbox(e.target); });
  trilho.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    ir(atual + (e.key === "ArrowRight" ? 1 : -1));
  });
  barras.forEach((b, i) => b.onclick = () => ir(i));
  raiz.querySelector(".ant").onclick = () => ir(atual - 1);
  raiz.querySelector(".prox").onclick = () => ir(atual + 1);
  pausa.onclick = () => pausar(!raiz.classList.contains("pausado"));
  // o fim da barra de progresso avança o slide
  raiz.addEventListener("animationend", e => { if (e.animationName === "encher") ir(atual + 1); });

  pausar(false);
  marcar();
}
