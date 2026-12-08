/* PÁGINAS: início e categoria */
(function () {
  const I = Ilustracoes;
  const D = () => window.CATALOGO;

  // Produtos escolhidos para o destaque de Natal (o primeiro aparece maior)
  const DESTAQUE_NATAL = ["p087", "p006", "p042", "p153", "p109"];

  const porId = (id) => D().produtos.find((p) => p.id === id);
  const daCategoria = (id) => D().produtos.filter((p) => p.categorias.includes(id));

  function categoriasHtml() {
    return `
    <section class="secao" aria-labelledby="t-categorias" style="padding-bottom:16px">
      <div class="conteiner">
        <div class="secao-topo">
          <div><h2 id="t-categorias">${I.estrela()}Encontre o presente certo</h2></div>
        </div>
        <ul class="categorias-lista">
          ${D().categorias.map((c, i) => `
            <li class="cat surge" style="--i:${i}">
              <a href="#/categoria/${c.id}">
                <span class="cat-circulo">
                  <img src="${c.imagem}" alt="" width="108" height="108" loading="lazy" decoding="async">
                  ${I.brilho()}
                </span>
                <span class="cat-nome">${U.esc(c.nome)}<span class="cat-qtd">${Cabecalho.contar(c.id)} opções</span></span>
              </a>
            </li>`).join("")}
        </ul>
      </div>
    </section>`;
  }

  function varal() {
    return `
    <div class="varal revelar conteiner" aria-hidden="true">
      <svg class="fio" viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="M0 6 Q250 44 500 22 T1000 8" fill="none" stroke="#d4ac55" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      <div class="pendurado">${I.enfeite("", I.cores.berry)}</div>
      <div class="pendurado">${I.estrela()}</div>
      <div class="pendurado">${I.enfeite("", I.cores.pinho)}</div>
      <div class="pendurado">${I.presente()}</div>
      <div class="pendurado">${I.enfeite("", I.cores.ouro)}</div>
    </div>`;
  }

  function prateleira(id, titulo, catId, tingida) {
    const lista = daCategoria(catId).slice(0, 10);
    if (!lista.length) return "";
    return `
    <section class="secao prateleira ${tingida ? "faixa-tingida" : ""}" aria-labelledby="${id}">
      <div class="conteiner">
        <div class="secao-topo">
          <h2 id="${id}">${U.esc(titulo)}</h2>
          <div style="display:flex;align-items:center;gap:14px">
            <a class="link-seta" href="#/categoria/${catId}">Ver todos ${I.icone("direita")}</a>
            <div class="trilho-setas">
              <button class="btn-icone" type="button" data-trilho="-1" aria-label="Rolar para a esquerda">${I.icone("esquerda")}</button>
              <button class="btn-icone" type="button" data-trilho="1" aria-label="Rolar para a direita">${I.icone("direita")}</button>
            </div>
          </div>
        </div>
        <div class="trilho" tabindex="0" aria-label="${U.esc(titulo)}">
          ${lista.map((p, i) => Card.html(p, { indice: i })).join("")}
        </div>
      </div>
    </section>`;
  }

  function inicio(main) {
    const natal = D().categorias.find((c) => c.id === "natal");
    const destaques = DESTAQUE_NATAL.map(porId).filter(Boolean);
    main.innerHTML = `
      ${Banner.html()}
      ${categoriasHtml()}
      ${varal()}
      <section class="secao" aria-labelledby="t-natal" style="padding-top:24px">
        <div class="conteiner">
          <div class="secao-topo">
            <div>
              <h2 id="t-natal">Especiais de Natal</h2>
              <p>${U.esc(natal ? natal.descricao : "")}</p>
            </div>
            <a class="link-seta" href="#/categoria/natal">Ver os ${Cabecalho.contar("natal")} ${I.icone("direita")}</a>
          </div>
          <div class="bento">${destaques.map((p, i) => Card.html(p, { indice: i, eager: i === 0 })).join("")}</div>
        </div>
      </section>
      ${Festa.ceu()}
      ${prateleira("t-cafe", "Café da manhã e da tarde", "cafe-da-manha", true)}
      ${prateleira("t-amor", "Para quem você ama", "romanticos", false)}
      <section class="secao faixa-tingida" id="vitrine" aria-labelledby="t-todos">
        <div class="conteiner">
          <div class="secao-topo"><div><h2 id="t-todos">${I.estrela()}Todos os presentes</h2></div></div>
          <div data-vitrine></div>
        </div>
      </section>`;
    const limpar = Banner.ativar(U.$(".banner", main));
    Vitrine.montar(U.$("[data-vitrine]", main), D().produtos);
    ativarTrilhos(main);
    App.observarRevelar(main);
    Festa.montar(main);
    return limpar;
  }

  function categoria(main, id, params) {
    const c = D().categorias.find((x) => x.id === id);
    if (!c) {
      main.innerHTML = `<div class="conteiner"><div class="vazio">${I.presente()}<h3>Categoria não encontrada</h3><a class="btn btn-primario" href="#/">Voltar ao catálogo</a></div></div>`;
      return;
    }
    const lista = daCategoria(id);
    const outras = D().categorias.filter((x) => x.id !== id);
    const filtros = params.get("atacado") ? ["atacado"] : [];
    main.innerHTML = `
      <div class="cat-cabeca">
        <div class="conteiner">
          <div class="cat-faixa">
            <img class="cat-faixa-foto" src="${c.imagem}" alt="" width="132" height="132">
            <div>
              <a class="voltar" href="#/">${I.icone("voltar")}Todo o catálogo</a>
              <h1>${U.esc(c.nome)}</h1>
              ${c.descricao ? `<p>${U.esc(c.descricao)}</p>` : ""}
              <p class="cat-faixa-qtd">${lista.length} ${lista.length === 1 ? "presente" : "presentes"}</p>
            </div>
            <div class="cat-faixa-ilu" aria-hidden="true">${I[c.ilustracao] ? I[c.ilustracao]() : I.estrela()}</div>
          </div>
          <nav class="chips cat-pulos" aria-label="Outras categorias">
            <a class="chip" href="#/">Todos</a>
            ${D().categorias.map((x) => `<a class="chip" href="#/categoria/${x.id}" ${x.id === id ? 'aria-current="page"' : ""}>${U.esc(x.nome)}</a>`).join("")}
          </nav>
        </div>
      </div>
      <section class="secao" style="padding-top:28px" aria-label="Produtos de ${U.esc(c.nome)}">
        <div class="conteiner"><div data-vitrine></div></div>
      </section>`;
    Vitrine.montar(U.$("[data-vitrine]", main), lista, { filtrosIniciais: filtros });
    // deixa a categoria atual visível na faixa de atalhos
    const atual = U.$(".cat-pulos [aria-current]", main);
    if (atual) atual.scrollIntoView({ block: "nearest", inline: "center" });
    window.scrollTo(0, 0);
    App.observarRevelar(main);
    Festa.montar(main);
  }

  function ativarTrilhos(raiz) {
    raiz.addEventListener("click", (e) => {
      const b = e.target.closest("[data-trilho]");
      if (!b) return;
      const trilho = U.$(".trilho", b.closest(".prateleira"));
      trilho.scrollBy({ left: trilho.clientWidth * 0.9 * +b.dataset.trilho, behavior: U.movimentoReduzido() ? "auto" : "smooth" });
    });
  }

  window.Paginas = { inicio, categoria };
})();
