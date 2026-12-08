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
    if (partes[0] === "produto" && partes[1]) return { tipo: "produto", id: partes[1], params, chave: "produto/" + partes[1] };
    return { tipo: "inicio", params, chave: "inicio" };
  }

  /*
   * A página de produto abre por cima da lista (início ou categoria), que fica guardada escondida.
   * Ao voltar, a lista reaparece do jeito que estava: mesma rolagem, filtros e "ver mais".
   */
  let produtoAberto = "";
  let yLista = 0;
  const DESCRICAO_PADRAO = document.querySelector('meta[name="description"]').content;

  function rolarPara(y) { window.scrollTo({ top: y, behavior: "instant" }); }

  function renderLista(rota, lista) {
    if (typeof limparPagina === "function") limparPagina();
    limparPagina = null;
    if (rota.tipo === "categoria") Paginas.categoria(lista, rota.id, rota.params);
    else limparPagina = Paginas.inicio(lista);
    paginaAtual = rota.chave;
  }

  function navegar() {
    const rota = lerRota();
    const lista = U.$("#pagina-lista");
    const pag = U.$("#pagina-produto");
    const loja = window.CATALOGO.config.loja.nome;
    let titulo = `${loja} · Catálogo de Natal`;
    let descricao = DESCRICAO_PADRAO;

    if (rota.tipo === "produto") {
      // Entrou direto pelo link do produto: prepara a página inicial por baixo
      if (!paginaAtual) renderLista({ tipo: "inicio", chave: "inicio" }, lista);
      if (!produtoAberto) yLista = window.scrollY;
      if (produtoAberto !== rota.id) {
        const p = Paginas.produto(pag, rota.id);
        produtoAberto = rota.id;
        if (p) {
          titulo = `${p.nome} · ${loja}`;
          descricao = `${p.nome} por ${U.preco(p.preco)}. ${U.resumo(p)}`;
        }
        document.body.classList.add("em-produto");
        lista.hidden = true;
        pag.hidden = false;
        rolarPara(0);
      }
    } else {
      const voltando = !!produtoAberto;
      if (voltando) {
        produtoAberto = "";
        pag.hidden = true;
        pag.innerHTML = "";
        lista.hidden = false;
        document.body.classList.remove("em-produto");
      }
      if (rota.chave !== paginaAtual) {
        const primeira = !paginaAtual;
        renderLista(rota, lista);
        if (!primeira) rolarPara(0);
      } else if (voltando) {
        rolarPara(yLista);
      }
      const c = Paginas.categoriaOuColecao(rota.id || "");
      if (rota.tipo === "categoria" && c) {
        titulo = `${c.nome} · ${loja}`;
        if (c.descricao) descricao = c.descricao;
      }
    }
    Cabecalho.marcarAtivo(rota);
    document.title = titulo;
    document.querySelector('meta[name="description"]').content = descricao;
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
      if (abrir) { e.preventDefault(); location.hash = "#/produto/" + abrir.dataset.abrir; return; }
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
