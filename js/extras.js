// Frases, promessas e playlist: sem bibliotecas externas e com fallback offline.
(() => {
  const $ = id => document.getElementById(id);

  const listas = { amor: CONFIG.frasesAmor, forca: CONFIG.frasesForca };
  let aba = "amor", ultima = -1;
  const sortear = () => {
    const lista = listas[aba];
    if (!lista || !lista.length) return;
    let i;
    do { i = Math.floor(Math.random() * lista.length); } while (i === ultima && lista.length > 1);
    ultima = i;
    $("frase-texto").textContent = lista[i];
  };
  document.querySelectorAll("[data-aba]").forEach(botao => botao.addEventListener("click", () => {
    aba = botao.dataset.aba;
    document.querySelectorAll("[data-aba]").forEach(item => item.classList.toggle("ativa", item === botao));
    ultima = -1;
    sortear();
  }));
  const outraFrase = $("outra-frase");
  if (outraFrase) outraFrase.addEventListener("click", sortear);
  sortear();

  const promessas = $("promessas");
  if (promessas) promessas.innerHTML = CONFIG.promessas.map((p, i) => `<li><b>${i + 1}</b><span>${p}</span></li>`).join("");

  const lista = $("playlist");
  if (!lista) return;
  lista.innerHTML = CONFIG.musicas.map((m, i) => {
    const termo = encodeURIComponent(m.busca || `${m.titulo} ${m.artista}`);
    const spotify = m.link || `https://open.spotify.com/search/${termo}`;
    const youtube = `https://www.youtube.com/results?search_query=${termo}`;
    return `<li class="faixa">
      <div class="capa-disco" aria-hidden="true"><span>${i + 1}</span></div>
      <div class="info"><strong>${m.titulo}</strong><small>${m.artista}</small><p>${m.dedicatoria}</p>
        <div class="acoes"><a href="${spotify}" target="_blank" rel="noopener noreferrer">Abrir no Spotify ↗</a>
        <a href="${youtube}" target="_blank" rel="noopener noreferrer">Buscar no YouTube ↗</a></div></div></li>`;
  }).join("");
})();
