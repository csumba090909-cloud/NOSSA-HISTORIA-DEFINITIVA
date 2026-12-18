// Lightbox, cartas, motivos, linha do tempo e surpresa final.
function abrirLightbox(img) {
  const caixa = el("lightbox");
  if (!caixa || !img) return;
  const foto = caixa.querySelector("img");
  foto.src = img.src;
  foto.alt = img.alt || "Fotografia do casal";
  caixa.querySelector("p").textContent = img.alt || "Uma lembrança nossa";
  if (typeof caixa.showModal === "function") caixa.showModal();
}

function iniciarInteracoes() {
  const caixa = el("lightbox");
  if (caixa) {
    caixa.addEventListener("click", e => {
      if (e.target === caixa || e.target.closest(".modal-fechar")) caixa.close();
    });
  }

  const cartas = el("cartas");
  if (cartas) {
    cartas.innerHTML = CONFIG.cartas.map(c => `<details class="card carta">
      <summary>✉ ${c.titulo}</summary><p>${c.texto}</p><p class="script">Com amor, ${CONFIG.nomes[0]}</p>
    </details>`).join("");
  }

  let fila = [];
  const sortear = el("sortear");
  if (sortear) sortear.onclick = () => {
    if (!fila.length) fila = [...CONFIG.motivos].sort(() => Math.random() - .5);
    const p = el("motivo");
    p.textContent = fila.pop();
    p.classList.remove("surge");
    void p.offsetWidth;
    p.classList.add("surge");
  };

  const timeline = el("timeline");
  if (timeline) timeline.innerHTML = CONFIG.linhaDoTempo.map(m =>
    `<li><small>${m.data}</small><h3>${m.titulo}</h3><p>${m.texto}</p></li>`).join("");

  const audio = new Audio();
  audio.loop = true;
  const botao = el("musica");
  if (botao) {
    botao.hidden = true; // O player dedicado em vinil é o único controle de música ambiente.
  }

  const surpresa = el("surpresa");
  if (surpresa) surpresa.onclick = () => {
    el("final").textContent = CONFIG.mensagemFinal;
    for (let i = 0; i < 36; i++) {
      const c = document.createElement("span");
      c.className = "coracao";
      c.textContent = i % 3 === 0 ? "✦" : "♥";
      c.style.cssText = `left:${Math.random() * 95}vw;font-size:${12 + Math.random() * 20}px;animation-delay:${Math.random() * 1.4}s;color:var(${i % 2 ? "--ouro" : "--marsala"})`;
      c.addEventListener("animationend", () => c.remove(), { once: true });
      document.body.append(c);
    }
  };
}
