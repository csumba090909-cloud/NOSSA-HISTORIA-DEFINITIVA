// Módulos interativos descritos no Plano de Evolução.
(() => {
  const $ = id => document.getElementById(id);
  const safeDialog = (dialog, open = true) => {
    if (!dialog) return;
    if (open && typeof dialog.showModal === "function") dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  };

  // Entrada com senha opcional. O clique também é o gesto que autoriza áudio nos navegadores.
  function iniciarEntrada() {
    const entrada = $("entrada"), input = $("senha-entrada"), abrir = $("abrir-historia"), erro = $("entrada-erro");
    if (!entrada || !abrir) return;
    if (!CONFIG.senhaEntrada) {
      input.hidden = true;
      input.previousElementSibling.hidden = true;
      $("senha-ajuda").hidden = true;
    }
    const desbloquear = () => {
      const senhaCorreta = !CONFIG.senhaEntrada || input.value.trim() === String(CONFIG.senhaEntrada);
      if (!senhaCorreta) {
        erro.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      erro.hidden = true;
      input.removeAttribute("aria-invalid");
      entrada.classList.add("fechada");
      document.body.classList.remove("bloqueado");
      window.setTimeout(() => entrada.setAttribute("aria-hidden", "true"), 950);
      tentarTocarAmbiente();
    };
    abrir.addEventListener("click", desbloquear);
    input.addEventListener("keydown", e => { if (e.key === "Enter") desbloquear(); });
    if (CONFIG.senhaEntrada) input.focus({ preventScroll: true });
    else input.hidden = true;
  }

  // Player flutuante: funciona com MP3 local; se o arquivo não veio no ZIP, informa como ativar.
  const audio = $("audio-ambiente");
  const playerButton = $("player-vinil"), painel = $("painel-player"), playButton = $("player-play");
  const status = $("player-status"), progresso = $("player-progresso");
  let audioDisponivel = false;

  function configurarAudio() {
    if (!audio || !CONFIG.musica) {
      if (status) status.textContent = "Nenhum MP3 veio no pacote. Adicione assets/audio/musica.mp3 e informe o caminho em js/config.js.";
      if (playButton) { playButton.disabled = true; playButton.textContent = "Sem faixa"; }
      return;
    }
    audio.src = CONFIG.musica;
    if (playButton) playButton.disabled = true;
    if (status) status.textContent = "Carregando sua música...";
    audio.addEventListener("canplay", () => {
      audioDisponivel = true;
      if (playButton) playButton.disabled = false;
      if (status) status.textContent = "Faixa pronta para tocar.";
    });
    audio.addEventListener("error", () => {
      audioDisponivel = false;
      if (status) status.textContent = "Não foi possível carregar a música. Confira o arquivo em assets/audio/.";
      if (playButton) { playButton.disabled = true; playButton.textContent = "Áudio indisponível"; }
    });
    audio.addEventListener("timeupdate", atualizarProgresso);
    audio.addEventListener("loadedmetadata", atualizarProgresso);
    audio.addEventListener("play", () => {
      playerButton?.classList.add("tocando");
      playerButton?.setAttribute("aria-pressed", "true");
      if (playButton) playButton.textContent = "❚❚ Pausar";
    });
    audio.addEventListener("pause", () => {
      playerButton?.classList.remove("tocando");
      playerButton?.setAttribute("aria-pressed", "false");
      if (playButton) playButton.textContent = "▶ Tocar";
    });
  }

  function atualizarProgresso() {
    if (!audio || !progresso || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    progresso.value = String((audio.currentTime / audio.duration) * 100);
    progresso.disabled = !audioDisponivel;
  }

  async function tentarTocarAmbiente() {
    // play() pode ser solicitado imediatamente no clique de desbloqueio, mesmo antes do canplay.
    if (!audio || !CONFIG.musica) return;
    try { await audio.play(); }
    catch { if (status) status.textContent = "Toque no botão de vinil para iniciar a música."; }
  }

  function iniciarPlayer() {
    const titulo = $("player-titulo"), legenda = $("player-legenda");
    if (titulo) titulo.textContent = CONFIG.musicaTitulo || "Nossa trilha sonora";
    if (legenda) legenda.textContent = CONFIG.musicaLegenda || "A música que me faz lembrar de você.";
    configurarAudio();
    playerButton?.addEventListener("click", () => {
      painel?.classList.toggle("aberto");
      painel?.setAttribute("aria-hidden", String(!painel.classList.contains("aberto")));
    });
    $("player-fechar")?.addEventListener("click", () => painel?.classList.remove("aberto"));
    playButton?.addEventListener("click", async () => {
      if (!audioDisponivel || !audio) return;
      try {
        if (audio.paused) await audio.play();
        else audio.pause();
      } catch { if (status) status.textContent = "O navegador não conseguiu iniciar a faixa."; }
    });
    progresso?.addEventListener("input", () => {
      if (audioDisponivel && Number.isFinite(audio.duration)) audio.currentTime = (Number(progresso.value) / 100) * audio.duration;
    });
  }

  // Mural Polaroid: todos os 13 arquivos são carregados diretamente do repositório.
  function iniciarPolaroids() {
    const grid = $("polaroid-grid");
    if (!grid) return;
    grid.innerHTML = CONFIG.polaroids.map((foto, i) => `
      <article class="polaroid" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1, -2.2, 1.3, -1.2, 2, -1.7, 1.6, -.8][i]}deg">
        <span class="polaroid-fita" aria-hidden="true"></span>
        <button class="polaroid-button" type="button" aria-label="Virar fotografia: ${foto.titulo}" aria-pressed="false">
          <span class="polaroid-inner">
            <span class="polaroid-face polaroid-frente"><img src="${foto.foto}" alt="${foto.titulo}" loading="lazy"><span class="polaroid-legenda"><strong>${foto.titulo}</strong><small>${foto.data}</small></span></span>
            <span class="polaroid-face polaroid-verso"><strong>${foto.titulo}</strong><p>${foto.verso}</p><span class="polaroid-meta"><small>Data: ${foto.data}</small><small>Onde: ${foto.local || "Local não registrado"}</small></span><small>Com amor, G.</small></span>
          </span>
        </button>
      </article>`).join("");
    grid.querySelectorAll(".polaroid-button").forEach(button => button.addEventListener("click", () => {
      const article = button.closest(".polaroid");
      const virou = article.classList.toggle("virada");
      button.setAttribute("aria-pressed", String(virou));
    }));
    grid.querySelectorAll("img").forEach(comFallback);
  }

  // Raspadinha em Canvas com suporte a mouse, caneta e toque.
  function iniciarRaspadinha() {
    const canvas = $("raspadinha"), wrap = canvas?.parentElement;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const mensagem = $("mensagem-raspadinha"), statusText = $("raspadinha-status");
    let desenhando = false, revelado = false, ultimoTeste = 0;

    function desenharCobertura() {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gradiente = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradiente.addColorStop(0, "#dcb66f");
      gradiente.addColorStop(.45, "#8e3044");
      gradiente.addColorStop(1, "#e9c98e");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = gradiente;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.strokeStyle = "rgba(255,248,225,.3)";
      ctx.lineWidth = 1;
      for (let y = 14; y < rect.height; y += 15) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(rect.width, y); ctx.stroke(); }
      ctx.fillStyle = "#fff6df";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "600 18px Georgia, serif";
      ctx.fillText("RASPE AQUI ♥", rect.width / 2, rect.height / 2);
      ctx.globalCompositeOperation = "destination-out";
      canvas.style.pointerEvents = "auto";
      revelado = false;
      statusText.textContent = "Raspe mais de 60% para revelar tudo.";
    }

    function ponto(event) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    function apagar(event) {
      if (!desenhando || revelado) return;
      const p = ponto(event);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
      ctx.fill();
      const agora = performance.now();
      if (agora - ultimoTeste > 240) { ultimoTeste = agora; verificarArea(); }
    }
    function verificarArea() {
      if (revelado || !canvas.width || !canvas.height) return;
      try {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let apagados = 0;
        const passo = 4 * 12;
        const total = Math.floor(pixels.length / passo);
        for (let i = 3; i < pixels.length; i += passo) if (pixels[i] < 80) apagados++;
        const percentual = total ? apagados / total : 0;
        if (percentual >= .6) {
          revelado = true;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvas.style.pointerEvents = "none";
          statusText.textContent = "Surpresa revelada. Guarde esse carinho. ♥";
          soltarConfetes();
        }
      } catch { statusText.textContent = "Continue raspando para revelar a mensagem."; }
    }
    canvas.addEventListener("pointerdown", event => {
      if (revelado) return;
      desenhando = true;
      try { canvas.setPointerCapture(event.pointerId); } catch { /* captura opcional */ }
      apagar(event);
      event.preventDefault();
    });
    canvas.addEventListener("pointermove", event => { if (desenhando) { apagar(event); event.preventDefault(); } });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(tipo => canvas.addEventListener(tipo, () => {
      desenhando = false;
      verificarArea();
    }));
    $("raspadinha-reset")?.addEventListener("click", desenharCobertura);
    window.addEventListener("resize", () => { if (!revelado) desenharCobertura(); });
    desenharCobertura();
  }

  function soltarConfetes() {
    const simbolos = ["♥", "✦", "✧", "♦"];
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("span");
      p.className = "coracao";
      p.textContent = simbolos[i % simbolos.length];
      p.style.cssText = `left:${Math.random() * 92}vw;font-size:${12 + Math.random() * 17}px;animation-delay:${Math.random() * .9}s;color:var(${i % 2 ? "--ouro" : "--marsala"})`;
      p.addEventListener("animationend", () => p.remove(), { once: true });
      document.body.append(p);
    }
  }

  function iniciarEnvelope() {
    const botao = $("abrir-envelope"), carta = $("carta-principal");
    if (!botao || !carta) return;
    $("texto-carta-principal").textContent = CONFIG.cartaPrincipal;
    botao.addEventListener("click", () => {
      const aberto = botao.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
      carta.hidden = !aberto;
    });
  }

  function iniciarCapsulas() {
    const grid = $("capsulas-grid"), modal = $("modal-capsula");
    if (!grid || !modal) return;
    grid.innerHTML = CONFIG.abraQuando.map((item, i) => `<button class="capsula" type="button" data-capsula="${i}">
      <span class="capsula-icone" aria-hidden="true">${item.icone}</span><strong>Abra quando...</strong><small>${item.tema}</small></button>`).join("");
    grid.querySelectorAll("[data-capsula]").forEach(button => button.addEventListener("click", () => {
      const item = CONFIG.abraQuando[Number(button.dataset.capsula)];
      $("modal-titulo").textContent = item.tema;
      $("modal-mensagem").textContent = item.mensagem;
      safeDialog(modal);
    }));
  }

  function iniciarQuiz() {
    const conteudo = $("quiz-conteudo"), proxima = $("quiz-proxima"), reiniciar = $("quiz-reiniciar");
    if (!conteudo || !proxima || !reiniciar) return;
    let indice = 0, pontos = 0, respondida = false;
    const pontosTexto = $("quiz-pontos"), progressoTexto = $("quiz-progresso");

    function mostrarPergunta() {
      respondida = false;
      proxima.disabled = true;
      proxima.hidden = false;
      reiniciar.hidden = true;
      proxima.textContent = indice === CONFIG.quiz.length - 1 ? "Ver resultado" : "Próxima pergunta";
      progressoTexto.textContent = `PERGUNTA ${indice + 1} DE ${CONFIG.quiz.length}`;
      pontosTexto.textContent = `${pontos} ${pontos === 1 ? "ponto" : "pontos"}`;
      const item = CONFIG.quiz[indice];
      conteudo.innerHTML = `<h3 class="quiz-pergunta">${item.pergunta}</h3><div class="quiz-opcoes">${item.opcoes.map((opcao, i) => `<button class="quiz-opcao" type="button" data-opcao="${i}">${opcao}</button>`).join("")}</div><p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>`;
      conteudo.querySelectorAll("[data-opcao]").forEach(button => button.addEventListener("click", () => responder(Number(button.dataset.opcao))));
    }
    function responder(escolha) {
      if (respondida) return;
      respondida = true;
      const item = CONFIG.quiz[indice];
      const correta = escolha === item.correta;
      if (correta) pontos++;
      conteudo.querySelectorAll("[data-opcao]").forEach((button, i) => {
        button.disabled = true;
        if (i === item.correta) button.classList.add("correta");
        else if (i === escolha) button.classList.add("errada");
      });
      $("quiz-feedback").textContent = correta ? item.elogio : `Quase! A resposta era “${item.opcoes[item.correta]}”. ${item.elogio}`;
      pontosTexto.textContent = `${pontos} ${pontos === 1 ? "ponto" : "pontos"}`;
      proxima.disabled = false;
    }
    proxima.addEventListener("click", () => {
      if (!respondida) return;
      if (indice < CONFIG.quiz.length - 1) { indice++; mostrarPergunta(); return; }
      conteudo.innerHTML = `<div class="quiz-resultado"><span class="modal-selo">♥</span><h3 class="quiz-pergunta">${pontos} de ${CONFIG.quiz.length} respostas certas!</h3><p class="quiz-feedback">${pontos === CONFIG.quiz.length ? "Você conhece cada detalhe — e eu amo isso." : "A melhor parte é que podemos continuar criando novas histórias para o próximo quiz."}</p></div>`;
      progressoTexto.textContent = "FIM DO QUIZ";
      proxima.hidden = true;
      reiniciar.hidden = false;
    });
    reiniciar.addEventListener("click", () => { indice = 0; pontos = 0; mostrarPergunta(); });
    mostrarPergunta();
  }

  function iniciarVales() {
    const grid = $("vales-grid");
    if (!grid) return;
    const chave = "nossaHistoria:vales:v1";
    let estadoEmMemoria = {};
    function lerEstado() {
      try {
        const salvo = JSON.parse(localStorage.getItem(chave) || "{}");
        return salvo && typeof salvo === "object" ? salvo : estadoEmMemoria;
      } catch { return estadoEmMemoria; }
    }
    function salvarEstado(estado) {
      estadoEmMemoria = estado;
      try { localStorage.setItem(chave, JSON.stringify(estado)); }
      catch { /* Em file:// ou navegação privada, mantém o resgate durante esta sessão. */ }
    }
    function renderizar() {
      const estado = lerEstado();
      grid.innerHTML = CONFIG.vales.map((vale, i) => {
        const usado = Boolean(estado[vale.id]);
        const data = usado ? new Date(estado[vale.id]).toLocaleDateString("pt-BR") : "";
        return `<article class="vale ${usado ? "resgatado" : ""}">
          ${usado ? `<span class="carimbo">RESGATADO · ${data}</span>` : ""}
          <span class="vale-selo" aria-hidden="true">${["✦", "▣", "♡", "⌖"][i % 4]}</span>
          <div class="vale-info"><strong>${vale.titulo}</strong><p>${vale.detalhe}</p></div>
          <button type="button" data-vale="${vale.id}">${usado ? "Desfazer" : "Resgatar"}</button>
        </article>`;
      }).join("");
      grid.querySelectorAll("[data-vale]").forEach(button => button.addEventListener("click", () => {
        const atual = lerEstado();
        const id = button.dataset.vale;
        if (atual[id]) delete atual[id]; else atual[id] = new Date().toISOString();
        salvarEstado(atual);
        renderizar();
      }));
    }
    renderizar();
  }

  function iniciarCinema() {
    const grid = $("cinema-grid");
    if (!grid) return;
    grid.innerHTML = CONFIG.cinemaGames.map(item => `<article class="cinema-item"><span>${item.tipo}</span><strong>${item.nome}</strong><p>${item.detalhe}</p></article>`).join("");
  }

  function iniciarEasterEgg() {
    const botao = $("coracao-secreto"), modal = $("modal-segredo");
    if (!botao || !modal) return;
    let cliques = 0, temporizador;
    botao.addEventListener("click", () => {
      cliques++;
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(() => { cliques = 0; }, 3500);
      botao.classList.add("batendo");
      window.setTimeout(() => botao.classList.remove("batendo"), 260);
      if (cliques >= 5) {
        cliques = 0;
        document.body.classList.add("modo-constelacao");
        $("modal-segredo-titulo").textContent = "Um segredo do nosso universo";
        $("texto-segredo").textContent = CONFIG.segredoEasterEgg;
        safeDialog(modal);
        soltarConfetes();
      }
    });
  }

  function iniciarSegredoBabi() {
    const botao = $("babi-secreto"), modal = $("modal-segredo");
    if (!botao || !modal) return;
    botao.addEventListener("click", () => {
      $("modal-segredo-titulo").textContent = "Nossa querida Babi";
      $("texto-segredo").textContent = "A bola de vôlei que ganhou nome próprio e virou parte do começo da nossa história. Entre os jogos, as conversas e as implicâncias no WhatsApp, até uma bola virou personagem importante. ♥";
      safeDialog(modal);
    });
  }

  function iniciarModais() {
    document.querySelectorAll("dialog .modal-fechar").forEach(botao => botao.addEventListener("click", () => botao.closest("dialog")?.close()));
    document.querySelectorAll("dialog.modal").forEach(dialog => dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    iniciarEntrada();
    iniciarPlayer();
    iniciarPolaroids();
    iniciarRaspadinha();
    iniciarEnvelope();
    iniciarCapsulas();
    iniciarQuiz();
    iniciarVales();
    iniciarCinema();
    iniciarEasterEgg();
    iniciarSegredoBabi();
    iniciarModais();
  });
})();
