/*
 * APLICAÇÃO: rotas, eventos globais, avisos e animações de entrada.
 * Rotas (hash):  #/  ·  #/categoria/<id>[?atacado=1]  ·  #/produto/<id>
 */
(function () {
  let limparPagina = null;
  let observador = null;
  let paginaAtual = "";

  function lerRota() {
    const h = location.hash.replace(/^#\/?/, "");
    const [caminho, query] = h.split("?");
    const partes = caminho.split("/").filter(Boolean);
    const params = new URLSearchParams(query || "");
    if (partes[0] === "categoria" && partes[1]) return { tipo: "categoria", id: partes[1], params, chave: caminho + "?" + (query || "") };
    if (partes[0] === "produto" && partes[1]) return { tipo: "produto", id: partes[1], params, chave: "inicio" };
    return { tipo: "inicio", params, chave: "inicio" };
  }

  function navegar() {
    const rota = lerRota();
    const main = U.$("#conteudo");
    if (rota.chave !== paginaAtual) {
      if (typeof limparPagina === "function") limparPagina();
      limparPagina = null;
      if (rota.tipo === "categoria") Paginas.categoria(main, rota.id, rota.params);
      else {
        limparPagina = Paginas.inicio(main);
        if (paginaAtual) window.scrollTo(0, 0);
      }
      paginaAtual = rota.chave;
    }
    Cabecalho.marcarAtivo(rota);
    if (rota.tipo === "produto") {
      ProdutoModal.abrir(rota.id);
      history.replaceState(null, "", "#/");
    }
    const c = window.CATALOGO.categorias.find((x) => x.id === rota.id);
    document.title = (rota.tipo === "categoria" && c ? c.nome + " · " : "") + `${window.CATALOGO.config.loja.nome} · Catálogo de Natal`;
  }

  /* Elementos com .surge/.revelar aparecem quando entram na tela */
  function observarRevelar(raiz = document) {
    if (!("IntersectionObserver" in window) || U.movimentoReduzido()) {
      U.$$(".surge, .revelar", raiz).forEach((el) => el.classList.add("visivel"));
      return;
    }
    if (!observador) {
      observador = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("visivel"); observador.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    U.$$(".surge:not(.visivel), .revelar:not(.visivel)", raiz).forEach((el) => observador.observe(el));
  }

  /* Aviso rápido no rodapé da tela */
  let timerAviso;
  function aviso(texto, acao) {
    const el = U.$("#toast");
    el.innerHTML = `${Ilustracoes.icone("check")}<span>${U.esc(texto)}</span>${acao ? `<button type="button">${U.esc(acao.rotulo)}</button>` : ""}`;
    if (acao) U.$("button", el).onclick = () => { el.classList.remove("visivel"); acao.acao(); };
    el.classList.add("visivel");
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => el.classList.remove("visivel"), acao ? 4200 : 2600);
  }

  function iniciar() {
    Cabecalho.montar();
    ProdutoModal.montar();
    CarrinhoGaveta.montar();
    Busca.montar();

    document.addEventListener("click", (e) => {
      const abrir = e.target.closest("[data-abrir]");
      if (abrir) { e.preventDefault(); ProdutoModal.abrir(abrir.dataset.abrir); return; }
      if (e.target.closest("[data-abrir-carrinho]")) return CarrinhoGaveta.abrir();
      if (e.target.closest("[data-abrir-busca]")) return Busca.abrir();
    });
    window.addEventListener("hashchange", navegar);
    navegar();
    observarRevelar(document);

    if (/^0+$/.test(String(window.CATALOGO.config.whatsapp).replace(/^55/, ""))) {
      console.warn("[Catálogo] O número do WhatsApp em assets/js/config.js ainda é o placeholder. Troque antes de publicar.");
    }
  }

  window.App = { observarRevelar, aviso };
  document.addEventListener("DOMContentLoaded", iniciar);
})();
