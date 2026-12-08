/* BANNER ROTATIVO: autoplay, setas, pontos, gesto de arrastar e pausa ao interagir */
(function () {
  const I = Ilustracoes;
  const INTERVALO = 6500;

  function html() {
    const slides = window.CATALOGO.banners;
    return `
    <section class="banner" aria-roledescription="carrossel" aria-label="Destaques">
      <div class="conteiner">
        <div class="banner-palco">
          ${slides.map((s, i) => `
            <div class="slide tema-${s.tema || "pinheiro"} ${i === 0 ? "ativo" : ""}" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${slides.length}" ${i ? 'aria-hidden="true"' : ""}>
              <div class="slide-texto">
                ${i === 0 ? `<h1>${U.esc(s.titulo)}</h1>` : `<h2>${U.esc(s.titulo)}</h2>`}
                <p>${U.esc(s.texto)}</p>
                <a class="btn btn-claro" href="${U.esc(s.botao.link)}" ${i ? 'tabindex="-1"' : ""}>${U.esc(s.botao.rotulo)}</a>
              </div>
              <div class="slide-fotos" aria-hidden="true">
                ${(s.fotos || []).slice(0, 2).map((f, k) => `<div class="polaroid p${k + 1}"><img src="${U.esc(f)}" alt="" width="720" height="960" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`).join("")}
              </div>
            </div>`).join("")}
          <div class="neve-cai" aria-hidden="true"></div>
          <div class="deco deco-comboio" aria-hidden="true">${I.comboio()}</div>
          <div class="deco deco-estrela e1" aria-hidden="true">${I.brilho()}</div>
          <div class="deco deco-estrela e2" aria-hidden="true">${I.brilho()}</div>
          <div class="deco deco-estrela e3" aria-hidden="true">${I.brilho()}</div>
          <div class="banner-controles">
            <div class="pontos" role="tablist" aria-label="Escolher destaque">
              ${slides.map((_, i) => `<button class="ponto" type="button" data-ir="${i}" aria-label="Destaque ${i + 1}" aria-current="${i === 0}"></button>`).join("")}
            </div>
            <button class="seta-banner" type="button" data-anterior aria-label="Destaque anterior">${I.icone("esquerda")}</button>
            <button class="seta-banner" type="button" data-proximo aria-label="Próximo destaque">${I.icone("direita")}</button>
          </div>
        </div>
      </div>
    </section>`;
  }

  function ativar(raiz) {
    const slides = U.$$(".slide", raiz);
    const pontos = U.$$(".ponto", raiz);
    let atual = 0;
    let timer = null;
    let pausado = false;

    // A cada troca de destaque, a rena dá uma caminhada curta puxando o trenó
    const comboio = U.$(".deco-comboio", raiz);
    function caminhar(voltando) {
      if (!comboio || U.movimentoReduzido()) return;
      comboio.classList.remove("andando", "voltando");
      void comboio.offsetWidth;
      comboio.classList.add("andando");
      if (voltando) comboio.classList.add("voltando");
    }
    comboio && comboio.addEventListener("animationend", (e) => {
      if (e.animationName === "caminhada") comboio.classList.remove("andando", "voltando");
    });

    function ir(n) {
      const anterior = atual;
      atual = (n + slides.length) % slides.length;
      if (anterior !== atual) caminhar(n < anterior && !(anterior === slides.length - 1 && atual === 0));
      slides.forEach((s, i) => {
        const on = i === atual;
        s.classList.toggle("ativo", on);
        on ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true");
        U.$$("a", s).forEach((a) => (on ? a.removeAttribute("tabindex") : a.setAttribute("tabindex", "-1")));
      });
      pontos.forEach((p, i) => p.setAttribute("aria-current", i === atual));
    }
    function iniciar() {
      parar();
      if (U.movimentoReduzido() || pausado || slides.length < 2) return;
      timer = setInterval(() => ir(atual + 1), INTERVALO);
    }
    function parar() { clearInterval(timer); timer = null; }

    raiz.addEventListener("click", (e) => {
      const p = e.target.closest("[data-ir]");
      if (p) { ir(+p.dataset.ir); iniciar(); }
      if (e.target.closest("[data-proximo]")) { ir(atual + 1); iniciar(); }
      if (e.target.closest("[data-anterior]")) { ir(atual - 1); iniciar(); }
    });
    const palco = U.$(".banner-palco", raiz);
    palco.addEventListener("mouseenter", () => { pausado = true; parar(); });
    palco.addEventListener("mouseleave", () => { pausado = false; iniciar(); });
    palco.addEventListener("focusin", () => { pausado = true; parar(); });
    palco.addEventListener("focusout", () => { pausado = false; iniciar(); });

    // Arrastar no celular
    let x0 = null, y0 = null;
    palco.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; parar(); }, { passive: true });
    palco.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) ir(atual + (dx < 0 ? 1 : -1));
      x0 = null;
      iniciar();
    });

    // Pausa quando o banner sai da tela ou a aba fica oculta
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? iniciar() : parar()));
    io.observe(palco);
    const onVis = () => (document.hidden ? parar() : iniciar());
    document.addEventListener("visibilitychange", onVis);
    iniciar();
    return () => { parar(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }

  window.Banner = { html, ativar };
})();
