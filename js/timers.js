// Cronômetros para o primeiro beijo e o início oficial do namoro.
const el = id => document.getElementById(id);

const Timers = (() => {
  function somarMeses(data, n) {
    const d = new Date(data);
    const dia = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + n);
    const ultimo = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(dia, ultimo));
    return d;
  }

  function decorrido(inicio, agora) {
    if (!(inicio instanceof Date) || Number.isNaN(inicio.getTime()) || agora < inicio) return [0, 0, 0, 0, 0, 0];
    let meses = (agora.getFullYear() - inicio.getFullYear()) * 12 + agora.getMonth() - inicio.getMonth();
    if (somarMeses(inicio, meses) > agora) meses--;
    const s = Math.floor((agora - somarMeses(inicio, meses)) / 1000);
    return [Math.floor(meses / 12), meses % 12, Math.floor(s / 86400),
      Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  }

  const meiaNoite = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const diasEntre = (a, b) => Math.round((meiaNoite(b) - meiaNoite(a)) / 864e5);
  const falta = d => d === 0 ? "É hoje: " : d === 1 ? "Falta 1 dia para " : `Faltam ${d} dias para `;

  function proximo(t, agora, passo) {
    let n = passo;
    while (diasEntre(agora, somarMeses(t.inicio, n)) < 0) n += passo;
    return { n, nome: t.nome, data: somarMeses(t.inicio, n), anterior: somarMeses(t.inicio, n - passo) };
  }

  function marcos(lista, agora) {
    const validos = lista.filter(t => !Number.isNaN(t.inicio.getTime()));
    if (!validos.length || !el("marco-texto")) return;
    const porData = (a, b) => a.data - b.data;
    const meses = validos.map(t => proximo(t, agora, 1)).sort(porData);
    const m = meses[0];
    const anterior = Math.max(...meses.map(x => x.anterior));
    el("marco-texto").textContent = `${falta(diasEntre(agora, m.data))}${m.n} ${m.n === 1 ? "mês" : "meses"} ${m.nome}`;
    const progresso = (agora - anterior) / (m.data - anterior);
    el("marco-barra").value = Math.max(0, Math.min(1, progresso));
    const a = validos.map(t => proximo(t, agora, 12)).sort(porData)[0];
    const anos = a.n / 12;
    el("aniversario-texto").textContent = `${falta(diasEntre(agora, a.data))}${anos} ${anos === 1 ? "ano" : "anos"} ${a.nome}`;
  }

  function faixaComemorativa(agora) {
    const faixa = el("faixa-comemorativa");
    if (!faixa) return;
    const dia = agora.getDate();
    if (dia === 10) {
      faixa.textContent = "♥ Hoje é dia 10: um brinde ao nosso primeiro beijo, debaixo daquele guarda-chuva.";
      faixa.hidden = false;
    } else if (dia === 17) {
      faixa.textContent = "✦ Hoje é dia 17: celebramos mais um capítulo desde que viramos oficialmente nós.";
      faixa.hidden = false;
    } else {
      faixa.hidden = true;
    }
  }

  function iniciar() {
    const lista = [
      { titulo: "Primeiro Beijo", nome: "do primeiro beijo", inicio: new Date(CONFIG.primeiroBeijo) },
      { titulo: "Dias Namorando Juntos", nome: "de namoro", inicio: new Date(CONFIG.namoro), total: true }
    ];
    const rotulos = ["Anos", "Meses", "Dias", "Horas", "Minutos", "Segundos"];
    const raiz = el("timers");
    if (!raiz) return;
    raiz.innerHTML = lista.map(t => `<article class="card">
      ${t.total ? '<p class="total"><strong></strong><span class="script">dias escrevendo essa história</span></p>' : ""}
      <h3>${t.titulo}</h3><p>desde ${t.inicio.toLocaleDateString("pt-BR")}</p>
      <div class="grade">${rotulos.map(r => `<div><b>00</b><small>${r}</small></div>`).join("")}</div>
    </article>`).join("");

    const atualizar = () => {
      const agora = new Date();
      lista.forEach((t, i) => {
        const card = raiz.children[i];
        const numeros = card.querySelectorAll("b");
        decorrido(t.inicio, agora).forEach((valor, j) => { numeros[j].textContent = String(valor).padStart(2, "0"); });
        if (t.total) card.querySelector("strong").textContent = Math.max(0, diasEntre(t.inicio, agora));
      });
      marcos(lista, agora);
      faixaComemorativa(agora);
    };
    atualizar();
    window.setInterval(atualizar, 1000);
  }

  return { iniciar };
})();
