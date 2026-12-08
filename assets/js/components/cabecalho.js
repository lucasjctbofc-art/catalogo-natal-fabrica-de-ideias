/* CABEÇALHO, MENU LATERAL (celular) E RODAPÉ */
(function () {
  const I = Ilustracoes;
  const NAV_PRINCIPAL = ["natal", "cafe-da-manha", "romanticos", "mimos"];

  function contar(catId) {
    return window.CATALOGO.produtos.filter((p) => p.categorias.includes(catId)).length;
  }

  function cabecalho() {
    const cfg = window.CATALOGO.config;
    const cats = window.CATALOGO.categorias;
    const principais = NAV_PRINCIPAL.map((id) => cats.find((c) => c.id === id)).filter(Boolean);
    return `
    <header class="cabecalho">
      <div class="conteiner">
        <a class="marca" href="#/" aria-label="${U.esc(cfg.loja.nome)}, página inicial">
          ${cfg.loja.logo ? `<img class="marca-logo" src="${U.esc(cfg.loja.logo)}" alt="" width="44" height="44">` : I.marca()}
          <span class="marca-texto">
            <span class="marca-nome">${U.esc(cfg.loja.nome)}</span>
            <span class="marca-sub">${U.esc(cfg.loja.slogan)}</span>
          </span>
        </a>
        <nav class="nav" aria-label="Categorias principais">
          ${principais.map((c) => `<a href="#/categoria/${c.id}" data-nav="${c.id}">${U.esc(c.nome)}</a>`).join("")}
          <div class="nav-mais">
            <button type="button" aria-expanded="false" aria-controls="painel-categorias" data-nav-mais>Todas as categorias</button>
            <div class="nav-painel" id="painel-categorias">
              ${cats.map((c) => `<a href="#/categoria/${c.id}" data-nav="${c.id}"><img src="${c.imagem}" alt="" width="36" height="36" loading="lazy">${U.esc(c.nome)}</a>`).join("")}
            </div>
          </div>
        </nav>
        <div class="acoes">
          <button class="btn-icone" type="button" data-abrir-busca aria-label="Buscar presentes">${I.icone("busca")}</button>
          <button class="btn-icone btn-carrinho" type="button" data-abrir-carrinho aria-label="Abrir carrinho">
            ${I.icone("carrinho")}<span class="contador" aria-hidden="true">0</span>
          </button>
          <button class="btn-icone btn-menu" type="button" data-abrir-menu aria-label="Abrir menu de categorias" aria-expanded="false" aria-controls="menu-lateral">${I.icone("menu")}</button>
        </div>
      </div>
    </header>`;
  }

  function menuLateral() {
    const cats = window.CATALOGO.categorias;
    return `
    <div class="lateral esquerda" id="menu-lateral" aria-hidden="true">
      <div class="veu" data-fechar-menu></div>
      <div class="lateral-painel" role="dialog" aria-modal="true" aria-label="Categorias">
        <div class="lateral-topo">
          <h2>Categorias</h2>
          <button class="btn-icone" type="button" data-fechar-menu aria-label="Fechar menu">${I.icone("fechar")}</button>
        </div>
        <div class="lateral-corpo">
          <ul class="menu-lista">
            <li><a href="#/" data-nav="inicio"><span style="width:44px;display:grid;place-items:center">${I.estrela("", I.cores.ouro)}</span>Início</a></li>
            ${cats.map((c) => `<li><a href="#/categoria/${c.id}" data-nav="${c.id}"><img src="${c.imagem}" alt="" width="44" height="44" loading="lazy">${U.esc(c.nome)}<span class="qtd">${contar(c.id)}</span></a></li>`).join("")}
          </ul>
          <div class="menu-deco">${I.arvore()}</div>
        </div>
      </div>
    </div>`;
  }

  function linkWhats() {
    return PedidoWhatsApp.link(`Olá! Vim pelo catálogo da ${window.CATALOGO.config.loja.nome} e tenho uma dúvida.`);
  }

  function rodape() {
    const cfg = window.CATALOGO.config;
    const cats = window.CATALOGO.categorias;
    const metade = Math.ceil(cats.length / 2);
    return `
    <footer class="rodape">
      <div class="cena revelar" aria-hidden="true">
        ${I.arvore("c-arvore sobe")}${I.arvore("c-arvore2 sobe")}${I.presente("c-presente sobe")}
        ${I.renaLado("c-rena sobe")}${I.noel("c-noel sobe")}
      </div>
      <div class="conteiner">
        <div class="rodape-grade">
          <div>
            <h2>${U.esc(cfg.loja.nome)}${cfg.loja.complemento ? " " + U.esc(cfg.loja.complemento) : ""}</h2>
            <p style="margin-top:10px;max-width:40ch">Transformamos amor em memórias. Escolha o presente, personalize e envie o pedido direto pelo WhatsApp.</p>
            ${cfg.loja.instagram ? `<p style="margin-top:12px"><a href="${U.esc(cfg.loja.instagram)}" target="_blank" rel="noopener">Instagram</a></p>` : ""}
          </div>
          <div>
            <h3>Categorias</h3>
            <ul>${cats.slice(0, metade).map((c) => `<li><a href="#/categoria/${c.id}">${U.esc(c.nome)}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h3>Mais presentes</h3>
            <ul>${cats.slice(metade).map((c) => `<li><a href="#/categoria/${c.id}">${U.esc(c.nome)}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h3>Atendimento</h3>
            <ul class="rodape-contato">
              <li>${I.icone("whatsapp")}<a href="${linkWhats()}" target="_blank" rel="noopener">Falar no WhatsApp</a></li>
              ${cfg.loja.instagram ? `<li>${I.icone("camera")}<a href="${U.esc(cfg.loja.instagram)}" target="_blank" rel="noopener">Instagram</a></li>` : ""}
              ${cfg.loja.endereco ? `<li>${I.icone("loja")}<span>${U.esc(cfg.loja.endereco)}</span></li>` : ""}
              ${cfg.loja.horario ? `<li>${I.icone("calendario")}<span>${U.esc(cfg.loja.horario)}</span></li>` : ""}
              ${cfg.loja.pagamento ? `<li>${I.icone("check")}<span>${U.esc(cfg.loja.pagamento)}</span></li>` : ""}
              <li>${I.icone("caminhao")}<span>${cfg.recebimento.entrega ? `Entrega${cfg.loja.complemento ? " em " + U.esc(cfg.loja.complemento) : ""} por ${U.preco(cfg.frete)}` : ""}${cfg.recebimento.entrega && cfg.recebimento.retirada ? " ou retirada sem frete" : cfg.recebimento.retirada ? "Retirada sem frete" : ""}</span></li>
            </ul>
          </div>
        </div>
        <p class="rodape-fim">Fotos dos produtos: catálogo da loja. Os itens podem variar conforme a disponibilidade; a loja confirma tudo pelo WhatsApp.</p>
      </div>
    </footer>`;
  }

  function marcarAtivo(rota) {
    U.$$("[data-nav]").forEach((a) => {
      const ativo = (rota.tipo === "categoria" && a.dataset.nav === rota.id) || (rota.tipo === "inicio" && a.dataset.nav === "inicio");
      ativo ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
  }

  let soltarFoco = null;
  function abrirMenu(on) {
    const m = U.$("#menu-lateral");
    m.classList.toggle("aberto", on);
    m.setAttribute("aria-hidden", !on);
    U.$("[data-abrir-menu]").setAttribute("aria-expanded", on);
    U.travarScroll(on);
    if (on) {
      soltarFoco = U.prenderFoco(m);
      setTimeout(() => U.$("[data-fechar-menu].btn-icone", m).focus({ preventScroll: true }), 50);
    } else if (soltarFoco) {
      soltarFoco();
      U.$("[data-abrir-menu]").focus({ preventScroll: true });
    }
  }

  function atualizarContador() {
    const n = Carrinho.quantidadeTotal();
    const el = U.$(".contador");
    if (!el) return;
    const antes = parseInt(el.textContent, 10) || 0;
    el.textContent = n > 99 ? "99+" : n;
    el.classList.toggle("visivel", n > 0);
    if (n > antes) { el.classList.remove("pulo"); void el.offsetWidth; el.classList.add("pulo"); }
    U.$("[data-abrir-carrinho]").setAttribute("aria-label", n ? `Abrir carrinho, ${n} ${n === 1 ? "item" : "itens"}` : "Abrir carrinho");

    const barra = U.$(".barra-carrinho");
    if (barra) {
      barra.classList.toggle("visivel", n > 0);
      U.$(".info", barra).innerHTML = `${n} ${n === 1 ? "item" : "itens"} no pedido<strong>${U.preco(Carrinho.subtotal())}</strong>`;
    }
  }

  function montar() {
    U.$("#topo").innerHTML = cabecalho();
    U.$("#menus").innerHTML = menuLateral() + `
      <div class="barra-carrinho" aria-live="polite">
        <span class="info"></span>
        <button class="btn btn-claro" type="button" data-abrir-carrinho>Ver pedido</button>
      </div>
      <a class="whats-flutuante" href="${linkWhats()}" target="_blank" rel="noopener" aria-label="Tirar dúvidas pelo WhatsApp">
        ${I.icone("whatsapp")}<span class="rotulo-whats">Dúvidas?</span>
      </a>`;
    U.$("#rodape").innerHTML = rodape();

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-abrir-menu]")) abrirMenu(true);
      if (e.target.closest("[data-fechar-menu]") || (e.target.closest("#menu-lateral a"))) abrirMenu(false);

      const mais = U.$(".nav-mais");
      if (e.target.closest("[data-nav-mais]")) {
        const on = !mais.classList.contains("aberto");
        mais.classList.toggle("aberto", on);
        U.$("[data-nav-mais]").setAttribute("aria-expanded", on);
      } else if (mais && (!e.target.closest(".nav-painel") || e.target.closest("a"))) {
        mais.classList.remove("aberto");
        U.$("[data-nav-mais]").setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (U.$("#menu-lateral").classList.contains("aberto")) abrirMenu(false);
        const mais = U.$(".nav-mais.aberto");
        if (mais) { mais.classList.remove("aberto"); U.$("[data-nav-mais]").focus(); }
      }
    });

    Carrinho.assinar(atualizarContador);
    atualizarContador();
  }

  window.Cabecalho = { montar, marcarAtivo, contar };
})();
