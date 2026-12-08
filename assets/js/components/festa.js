/*
 * ENFEITES EM MOVIMENTO CONFORME A ROLAGEM
 * - Enfeites natalinos nos cantos das seções, que sobem, descem e giram de leve ao rolar (parallax).
 * - Faixa "céu de Natal": o trenó do Papai Noel atravessa a tela acompanhando a rolagem.
 * Tudo fica atrás do conteúdo, não recebe cliques e para quando o usuário prefere menos movimento.
 */
(function () {
  const I = Ilustracoes;
  const C = I.cores;

  // Floco de neve simples (traço)
  const floco = (cls) => `<svg class="ilu ${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <g stroke="${C.pinhoClaro}" stroke-width="2.6" stroke-linecap="round" fill="none">
      <path d="M20 3 V37 M5.3 11.5 L34.7 28.5 M5.3 28.5 L34.7 11.5"/>
      <path d="M15 6 L20 10 L25 6 M15 34 L20 30 L25 34 M6 17 L10 20 L6 23 M34 17 L30 20 L34 23"/>
    </g></svg>`;

  // Conjuntos que se alternam entre as seções: [canto esquerdo, canto direito]
  const PARES = [
    () => [I.enfeite("", C.berry), I.estrela()],
    () => [floco(""), I.presente("", C.pinho)],
    () => [I.estrela("", C.ouroClaro), I.enfeite("", C.pinho)],
    () => [I.laco(""), floco("")],
  ];

  let itens = [];   // { el, vel, giro }
  let ceus = [];    // { faixa, treno }
  let pedido = false;
  let ligado = false;

  function montar(raiz) {
    itens = [];
    ceus = [];
    if (U.movimentoReduzido()) return;

    U.$$(".secao", raiz).forEach((secao, i) => {
      if (secao.querySelector(":scope > .festa")) return;
      const [esq, dir] = PARES[i % PARES.length]();
      const camada = document.createElement("div");
      camada.className = "festa";
      camada.setAttribute("aria-hidden", "true");
      camada.innerHTML = `<span class="festa-item esq">${esq}</span><span class="festa-item dir">${dir}</span>`;
      secao.prepend(camada);
      U.$$(".festa-item", camada).forEach((el, k) => {
        itens.push({ el, vel: k ? -0.16 : 0.12, giro: k ? 14 : -18 });
      });
    });

    U.$$(".ceu-noel", raiz).forEach((faixa) => ceus.push({ faixa, treno: U.$(".ceu-treno", faixa) }));

    if (!ligado) {
      window.addEventListener("scroll", agendar, { passive: true });
      window.addEventListener("resize", agendar, { passive: true });
      ligado = true;
    }
    agendar();
  }

  function agendar() {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(quadro);
  }

  function quadro() {
    pedido = false;
    const vh = window.innerHeight;
    for (const it of itens) {
      const r = it.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 (em cima) a 1 (embaixo)
      it.el.style.transform = `translate3d(0, ${(p * it.vel * vh).toFixed(1)}px, 0) rotate(${(p * it.giro).toFixed(1)}deg)`;
    }
    for (const c of ceus) {
      const r = c.faixa.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      // 0 quando a faixa entra por baixo, 1 quando sai por cima
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const largura = c.faixa.clientWidth;
      const tw = c.treno.offsetWidth;
      const x = -tw + p * (largura + tw * 2) - tw * 0.5;
      const y = Math.sin(p * Math.PI * 3) * 10 - p * 18;
      c.treno.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(-4 + Math.cos(p * Math.PI * 3) * 4).toFixed(1)}deg)`;
    }
  }

  /* Faixa com o trenó voando (usada na página inicial) */
  function ceu() {
    return `
    <div class="ceu-noel" aria-hidden="true">
      <span class="ceu-brilho b1">${I.brilho()}</span><span class="ceu-brilho b2">${I.brilho()}</span>
      <span class="ceu-brilho b3">${I.brilho()}</span><span class="ceu-brilho b4">${I.brilho()}</span>
      <div class="ceu-treno">${I.comboio("voando")}</div>
    </div>`;
  }

  window.Festa = { montar, ceu };
})();
