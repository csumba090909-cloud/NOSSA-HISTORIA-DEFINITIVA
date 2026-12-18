// Inicialização geral do site e efeitos de revelação na rolagem.
document.documentElement.classList.add("js");

if (el("nomes")) el("nomes").textContent = CONFIG.nomes.join(" & ");
if (el("frase")) el("frase").textContent = CONFIG.frase;
if (el("capa")) {
  el("capa").innerHTML = `<img src="${CONFIG.fotoCapa}" alt="Gabriel e Renatta juntos" fetchpriority="high">`;
  comFallback(el("capa").querySelector("img"));
}

Timers.iniciar();
criarCarousel(el("capitulos"), CONFIG.capitulos);
criarCarousel(el("cliques"), CONFIG.cliques);
iniciarInteracoes();

// Luzes de fada: decorativas, mas sem bloquear cliques ou leitura.
for (let i = 0; i < 28; i++) {
  const luz = document.createElement("span");
  luz.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:-${Math.random() * 12}s`;
  el("luzes")?.append(luz);
}

// Revela as seções ao entrar na área visível; fallback para navegadores antigos.
const secoes = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(itens => {
    itens.forEach(item => {
      if (item.isIntersecting) {
        item.target.classList.add("on");
        observador.unobserve(item.target);
      }
    });
  }, { threshold: .04, rootMargin: "0px 0px -30px 0px" });
  secoes.forEach(secao => observador.observe(secao));
} else {
  secoes.forEach(secao => secao.classList.add("on"));
}
