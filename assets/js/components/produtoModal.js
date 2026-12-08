/*
 * DETALHES E PERSONALIZAÇÃO DO PRODUTO
 * O mesmo "editor" é usado em dois lugares:
 *   - Página do produto (#/produto/<id>):           ProdutoModal.pagina(elemento, id)  -> adicionar ao pedido
 *   - Janela por cima do carrinho (editar uma linha): ProdutoModal.abrir(id, { linhaId })
 */
(function () {
  const I = Ilustracoes;

  const EXEMPLOS = {
    balao: "Ex.: Feliz Natal, Ana!",
    caixa: "Ex.: Família Souza",
    cartao: "Escreva a mensagem que vai no cartão",
    copo: "Ex.: Pedro",
    caneca: "Ex.: Melhor mãe do mundo",
    portaJoias: "Ex.: Júlia",
    tampa: "Conte a ideia ou o texto da arte",
    time: "Ex.: Vila Nova",
    spotify: "Ex.: Evidências, Chitãozinho & Xororó",
    fita: "Ex.: vermelha",
    corBalao: "Ex.: dourado",
  };

  function escolhasVazias() {
    return { variacoes: {}, substituicoes: {}, campos: {}, adicionais: {}, observacao: "" };
  }

  /* ======================================================================
     Editor: monta galeria + informações + personalização dentro de "caixa"
     modo "modal" (editar do carrinho) ou "pagina" (página do produto)
     ====================================================================== */
  function criarEditor(caixa, modo, aoConcluir) {
    let ctx = null; // { p, escolhas, qtd, linhaId }
    let io = null;

    function carregar(p, linha) {
      const escolhas = linha ? JSON.parse(JSON.stringify(linha.escolhas)) : escolhasVazias();
      const pz = p.personalizacao || {};
      // Substituição começa no item original
      (pz.substituicoes || []).forEach((s) => { if (!escolhas.substituicoes[s.id]) escolhas.substituicoes[s.id] = s.opcoes[0]; });
      ["variacoes", "substituicoes", "campos", "adicionais"].forEach((k) => (escolhas[k] = escolhas[k] || {}));
      ctx = { p, escolhas, qtd: linha ? linha.qtd : 1, linhaId: linha ? linha.id : null };

      caixa.innerHTML = conteudo();
      // A moldura da galeria segue o formato da foto de capa: a foto aparece inteira, sem faixas nem cortes
      const capa = p.imagens[0] || { w: 3, h: 4 };
      caixa.style.setProperty("--prop", (capa.w / capa.h).toFixed(4));
      caixa.style.setProperty("--mini", p.imagens.length > 1 ? "97px" : "0px");
      if (modo === "modal") caixa.scrollTop = 0;
      ativarGaleria();
      atualizarRodape();
    }

    /* ---------- HTML ---------- */
    function conteudo() {
      const { p } = ctx;
      const pz = p.personalizacao || {};
      const imgs = p.imagens;
      const Titulo = modo === "pagina" ? "h1" : "h2";
      return `
        ${modo === "modal" ? `<button class="btn-icone modal-fechar" type="button" data-fechar-modal aria-label="Fechar">${I.icone("fechar")}</button>` : ""}
        <div class="galeria">
          <div class="galeria-trilho" tabindex="0" aria-label="Fotos de ${U.esc(p.nome)}">
            ${imgs.map((im, i) => U.imagem(im, `${p.nome}, foto ${i + 1} de ${imgs.length}`, { eager: i === 0 })).join("")}
          </div>
          ${imgs.length > 1 ? `
            <button class="btn-icone galeria-seta esq" type="button" data-foto="-1" aria-label="Foto anterior">${I.icone("esquerda")}</button>
            <button class="btn-icone galeria-seta dir" type="button" data-foto="1" aria-label="Próxima foto">${I.icone("direita")}</button>
            <div class="galeria-pontos" aria-hidden="true">${imgs.map((_, i) => `<span class="${i ? "" : "ativo"}"></span>`).join("")}</div>
            <div class="galeria-miniaturas">${imgs.map((im, i) => `<button type="button" data-mini="${i}" aria-label="Ver foto ${i + 1}" aria-current="${i === 0}"><img src="${im.src}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
        </div>
        <div class="modal-info">
          <div class="modal-rolagem">
            ${modo === "pagina" ? selosPagina(p) : ""}
            <${Titulo} id="${modo}-titulo" class="produto-titulo">${U.esc(p.nome)}</${Titulo}>
            <div class="modal-precos">
              <span class="preco">${U.preco(p.preco)}</span>
              ${p.precoOriginal ? `<span class="preco-antigo"><span class="oculto">Antes: </span>${U.preco(p.precoOriginal)}</span><span class="selo selo-promo">Promoção</span>` : ""}
            </div>
            ${p.atacado ? `<div class="aviso aviso-ouro">${I.icone("info")}<span><strong>Preço de atacado:</strong> a partir de ${p.atacado.minimo} unidades, cada uma sai por ${U.preco(p.atacado.preco)}. O desconto entra sozinho no carrinho.</span></div>` : ""}
            ${modo === "pagina" ? garantias() : ""}

            <div class="bloco">
              <h3>O que vem no presente</h3>
              ${p.itens.length
                ? `<ul class="itens-lista">${p.itens.map((i) => `<li>${U.esc(i)}</li>`).join("")}</ul>`
                : `<p style="color:var(--suave)">A loja informa a composição deste presente pelo WhatsApp.</p>`}
            </div>
            ${p.informacoes && p.informacoes.length ? `
              <div class="bloco"><h3>Informações da loja</h3><ul class="info-lista">${p.informacoes.map((i) => `<li>${U.esc(i)}</li>`).join("")}</ul></div>` : ""}
            ${p.enviarFotos ? `<div class="aviso aviso-pinho">${I.icone("camera")}<span>Este presente leva fotos. Depois de enviar o pedido, mande as fotos na conversa do WhatsApp.</span></div>` : ""}

            ${personalizacao(pz)}
            ${modo === "pagina" ? `
              <div class="produto-compartilhar">
                <span>Gostou? Mande para alguém:</span>
                <button class="btn-texto" type="button" data-compartilhar>${I.icone("compartilhar")}Compartilhar</button>
              </div>` : ""}
          </div>
          <div class="modal-rodape">
            <div class="passo" role="group" aria-label="Quantidade">
              <button type="button" data-qtd="-1" aria-label="Diminuir quantidade">${I.icone("menos")}</button>
              <output aria-live="polite" data-qtd-valor>${ctx.qtd}</output>
              <button type="button" data-qtd="1" aria-label="Aumentar quantidade">${I.icone("mais")}</button>
            </div>
            <button class="btn btn-primario" type="button" data-confirmar></button>
          </div>
        </div>`;
    }

    function selosPagina(p) {
      const s = [];
      if (U.personalizavel(p)) s.push('<span class="selo selo-pers">Personalizável</span>');
      if (p.atacado) s.push(`<span class="selo selo-atacado">Atacado a partir de ${p.atacado.minimo} un.</span>`);
      return s.length ? `<div class="selos">${s.join("")}</div>` : "";
    }

    // Só fatos que já estão na configuração da loja
    function garantias() {
      const cfg = window.CATALOGO.config;
      const r = cfg.recebimento || {};
      const cidade = cfg.loja.complemento ? ` em ${U.esc(cfg.loja.complemento)}` : "";
      const receber = r.entrega && r.retirada
        ? `Entrega${cidade} por ${U.preco(cfg.frete)} ou retirada sem frete`
        : r.entrega ? `Entrega${cidade} por ${U.preco(cfg.frete)}` : "Retirada na loja, sem frete";
      const dias = cfg.antecedenciaMinimaDias || 0;
      const prazo = dias === 0 ? "Você escolhe a data de recebimento ao fechar o pedido"
        : `Você escolhe a data ao fechar o pedido (a partir de ${dias === 1 ? "amanhã" : dias + " dias"})`;
      return `
        <ul class="garantias">
          <li>${I.icone("caminhao")}<span>${receber}</span></li>
          <li>${I.icone("calendario")}<span>${prazo}</span></li>
          <li>${I.icone("whatsapp")}<span>Pedido confirmado pelo WhatsApp. O pagamento é combinado com a loja</span></li>
        </ul>`;
    }

    function personalizacao(pz) {
      const e = ctx.escolhas;
      const partes = [];

      (pz.variacoes || []).forEach((v) => {
        partes.push(`
          <fieldset class="grupo" data-grupo="var-${v.id}">
            <legend>${U.esc(v.rotulo)}<span class="obrigatorio">obrigatório</span></legend>
            <div class="opcoes">
              ${v.opcoes.map((o) => `
                <label class="opcao"><input type="radio" name="${modo}-var-${v.id}" value="${U.esc(o)}" data-variacao="${v.id}" ${e.variacoes[v.id] === o ? "checked" : ""}>
                <span>${I.icone("check")}${U.esc(o)}</span></label>`).join("")}
            </div>
            <p class="erro-campo" role="alert">Escolha uma opção para continuar.</p>
          </fieldset>`);
      });

      (pz.substituicoes || []).forEach((s) => {
        partes.push(`
          <fieldset class="grupo">
            <legend>Trocar ${U.esc(s.item.toLowerCase())}?</legend>
            <div class="opcoes">
              ${s.opcoes.map((o, i) => `
                <label class="opcao"><input type="radio" name="${modo}-sub-${s.id}" value="${U.esc(o)}" data-substituicao="${s.id}" ${e.substituicoes[s.id] === o ? "checked" : ""}>
                <span>${I.icone("check")}${i === 0 ? "Manter " + U.esc(o) : U.esc(o)}</span></label>`).join("")}
            </div>
          </fieldset>`);
      });

      (pz.campos || []).forEach((c) => {
        const id = `${modo}-campo-${c.id}`;
        const valor = U.esc(e.campos[c.id] || "");
        const ph = U.esc(EXEMPLOS[c.id] || "");
        partes.push(`
          <div class="grupo">
            <label for="${id}">${U.esc(c.rotulo)}${c.dica ? `<span class="dica">${U.esc(c.dica)}</span>` : ""}</label>
            ${c.tipo === "area"
              ? `<textarea class="campo" id="${id}" data-campo="${c.id}" rows="3" maxlength="400" placeholder="${ph}">${valor}</textarea>`
              : `<input class="campo" id="${id}" data-campo="${c.id}" type="text" maxlength="120" placeholder="${ph}" value="${valor}">`}
          </div>`);
      });

      (pz.adicionais || []).forEach((a) => {
        const q = e.adicionais[a.id] || 0;
        partes.push(`
          <div class="adicional">
            <span class="adicional-nome">${U.esc(a.rotulo)}<small>${a.preco ? "+ " + U.preco(a.preco) + (a.max > 1 ? " cada" : "") : "sem custo"}</small></span>
            <div class="passo" role="group" aria-label="Quantidade de ${U.esc(a.rotulo)}">
              <button type="button" data-adicional="${a.id}" data-delta="-1" aria-label="Remover ${U.esc(a.rotulo)}" ${q <= 0 ? "disabled" : ""}>${I.icone("menos")}</button>
              <output data-adicional-valor="${a.id}">${q}</output>
              <button type="button" data-adicional="${a.id}" data-delta="1" aria-label="Adicionar ${U.esc(a.rotulo)}" ${q >= a.max ? "disabled" : ""}>${I.icone("mais")}</button>
            </div>
          </div>`);
      });
      const temAdicionais = (pz.adicionais || []).length;

      const temOpcoes = partes.length > 0;
      const obs = `
        <div class="grupo">
          <label for="${modo}-campo-obs">Observações para a loja<span class="dica">Preferências, restrições ou algum pedido especial</span></label>
          <textarea class="campo" id="${modo}-campo-obs" data-observacao rows="3" maxlength="500" placeholder="Ex.: sem amendoim, entregar no período da tarde">${U.esc(e.observacao || "")}</textarea>
        </div>`;

      if (!temOpcoes) {
        return `<section class="personalizar" aria-labelledby="${modo}-t-pers"><h3 id="${modo}-t-pers">${I.estrela()}Observações</h3><p>Este presente não tem opções de escolha. Se quiser algo diferente, conte aqui.</p>${obs}</section>`;
      }
      // Os adicionais ganham um subtítulo antes do primeiro item
      const html = partes.join("");
      return `
        <section class="personalizar" aria-labelledby="${modo}-t-pers">
          <h3 id="${modo}-t-pers">${I.estrela()}Personalize o seu presente</h3>
          <p>Preencha o que quiser. Se deixar algum campo em branco, a loja combina com você pelo WhatsApp.</p>
          ${html.replace('<div class="adicional">', temAdicionais ? '<div class="grupo"><span class="rotulo">Adicionais</span></div><div class="adicional">' : '<div class="adicional">')}
          ${obs}
        </section>`;
    }

    /* ---------- Galeria ---------- */
    function ativarGaleria() {
      if (io) { io.disconnect(); io = null; }
      const trilho = U.$(".galeria-trilho", caixa);
      const imgs = U.$$("img", trilho);
      if (imgs.length < 2) return;
      io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting && en.intersectionRatio > 0.6) {
            const i = imgs.indexOf(en.target);
            U.$$(".galeria-pontos span", caixa).forEach((s, k) => s.classList.toggle("ativo", k === i));
            U.$$("[data-mini]", caixa).forEach((b, k) => b.setAttribute("aria-current", k === i));
            trilho.dataset.atual = i;
          }
        });
      }, { root: trilho, threshold: [0.6] });
      imgs.forEach((im) => io.observe(im));
    }
    function irFoto(i) {
      const trilho = U.$(".galeria-trilho", caixa);
      const n = trilho.children.length;
      const alvo = (i + n) % n;
      trilho.scrollTo({ left: trilho.clientWidth * alvo, behavior: U.movimentoReduzido() ? "auto" : "smooth" });
    }

    /* ---------- Preço ---------- */
    function calcular() {
      const { p, escolhas, qtd, linhaId } = ctx;
      const outras = Carrinho.unidadesDoProduto(p.id, linhaId);
      const base = Carrinho.precoBase(p, outras + qtd);
      const extras = Carrinho.valorAdicionais(p, escolhas);
      return { unitario: base + extras, total: (base + extras) * qtd, atacado: base < p.preco };
    }
    function atualizarRodape() {
      const c = calcular();
      U.$("[data-qtd-valor]", caixa).textContent = ctx.qtd;
      U.$('[data-qtd="-1"]', caixa).disabled = ctx.qtd <= 1;
      const acao = ctx.linhaId ? "Salvar alterações" : "Adicionar ao pedido";
      U.$("[data-confirmar]", caixa).innerHTML = `${acao}<small>· ${U.preco(c.total)}</small>`;
    }

    /* ---------- Eventos ---------- */
    function aoDigitar(e) {
      if (!ctx) return;
      const t = e.target;
      if (t.dataset.variacao) {
        ctx.escolhas.variacoes[t.dataset.variacao] = t.value;
        t.closest(".grupo").classList.remove("com-erro");
      }
      if (t.dataset.substituicao) ctx.escolhas.substituicoes[t.dataset.substituicao] = t.value;
      if (t.dataset.campo) ctx.escolhas.campos[t.dataset.campo] = t.value;
      if (t.hasAttribute("data-observacao")) ctx.escolhas.observacao = t.value;
    }

    function aoClicar(e) {
      if (!ctx) return;
      const q = e.target.closest("[data-qtd]");
      if (q) { ctx.qtd = Math.max(1, Math.min(99, ctx.qtd + +q.dataset.qtd)); atualizarRodape(); }

      const ad = e.target.closest("[data-adicional]");
      if (ad) {
        const a = ctx.p.personalizacao.adicionais.find((x) => x.id === ad.dataset.adicional);
        const v = Math.max(0, Math.min(a.max, (ctx.escolhas.adicionais[a.id] || 0) + +ad.dataset.delta));
        ctx.escolhas.adicionais[a.id] = v;
        U.$(`[data-adicional-valor="${a.id}"]`, caixa).textContent = v;
        U.$(`[data-adicional="${a.id}"][data-delta="-1"]`, caixa).disabled = v <= 0;
        U.$(`[data-adicional="${a.id}"][data-delta="1"]`, caixa).disabled = v >= a.max;
        atualizarRodape();
      }

      const f = e.target.closest("[data-foto]");
      if (f) irFoto((+U.$(".galeria-trilho", caixa).dataset.atual || 0) + +f.dataset.foto);
      const m = e.target.closest("[data-mini]");
      if (m) irFoto(+m.dataset.mini);

      if (e.target.closest("[data-compartilhar]")) compartilhar(ctx.p);
      if (e.target.closest("[data-confirmar]")) confirmar();
    }

    function confirmar() {
      const { p, escolhas } = ctx;
      const faltando = ((p.personalizacao || {}).variacoes || []).filter((v) => !escolhas.variacoes[v.id]);
      U.$$(".grupo.com-erro", caixa).forEach((g) => g.classList.remove("com-erro"));
      if (faltando.length) {
        faltando.forEach((v) => U.$(`[data-grupo="var-${v.id}"]`, caixa).classList.add("com-erro"));
        const primeiro = U.$(`[data-grupo="var-${faltando[0].id}"]`, caixa);
        primeiro.scrollIntoView({ behavior: U.movimentoReduzido() ? "auto" : "smooth", block: "center" });
        U.$("input", primeiro).focus({ preventScroll: true });
        return;
      }
      const editando = !!ctx.linhaId;
      if (editando) Carrinho.atualizar(ctx.linhaId, escolhas, ctx.qtd);
      else Carrinho.adicionar(p.id, escolhas, ctx.qtd);
      aoConcluir({ produto: p, editando });
    }

    caixa.addEventListener("click", aoClicar);
    caixa.addEventListener("input", aoDigitar);
    caixa.addEventListener("change", aoDigitar);

    return { carregar, limpar() { if (io) io.disconnect(); io = null; ctx = null; } };
  }

  /* ---------- Compartilhar ---------- */
  function linkProduto(p) {
    return location.href.split("#")[0] + "#/produto/" + p.id;
  }
  async function compartilhar(p) {
    const url = linkProduto(p);
    const texto = `Olha este presente da ${window.CATALOGO.config.loja.nome}: ${p.nome} (${U.preco(p.preco)})`;
    if (navigator.share) {
      try { await navigator.share({ title: p.nome, text: texto, url }); } catch (_) { /* cancelado */ }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(texto + "\n" + url)}`, "_blank", "noopener");
  }

  /* ======================================================================
     Janela (usada para editar um item a partir do carrinho)
     ====================================================================== */
  let raiz, editorModal, ultimoFoco, soltarFoco;

  function montar() {
    raiz = U.html(`
      <div class="modal" id="modal-produto" aria-hidden="true">
        <div class="veu" data-fechar-modal></div>
        <div class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo"></div>
      </div>`);
    document.body.appendChild(raiz);
    editorModal = criarEditor(U.$(".modal-caixa", raiz), "modal", ({ produto, editando }) => {
      fechar();
      App.aviso(editando ? "Alterações salvas" : `${produto.nome} foi para o pedido`, editando ? null : { rotulo: "Ver pedido", acao: () => CarrinhoGaveta.abrir() });
    });
    raiz.addEventListener("click", (e) => { if (e.target.closest("[data-fechar-modal]")) fechar(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && raiz.classList.contains("aberto")) fechar();
    });
  }

  function abrir(produtoId, opts = {}) {
    const p = Carrinho.produto(produtoId);
    if (!p) return;
    const linha = opts.linhaId ? Carrinho.estado().itens.find((l) => l.id === opts.linhaId) : null;
    ultimoFoco = document.activeElement;
    editorModal.carregar(p, linha);
    raiz.classList.add("aberto");
    raiz.setAttribute("aria-hidden", "false");
    U.travarScroll(true);
    soltarFoco = U.prenderFoco(raiz);
    setTimeout(() => U.$(".modal-fechar", raiz).focus({ preventScroll: true }), 60);
  }

  function fechar() {
    raiz.classList.remove("aberto");
    raiz.setAttribute("aria-hidden", "true");
    if (soltarFoco) soltarFoco();
    // O carrinho pode continuar aberto por baixo (edição)
    if (!U.$("#gaveta-carrinho.aberto")) U.travarScroll(false);
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
    editorModal.limpar();
  }

  /* ======================================================================
     Página do produto: o editor vai dentro de "alvo" (um elemento da página)
     ====================================================================== */
  let editorPagina = null;
  function pagina(alvo, produtoId) {
    const p = Carrinho.produto(produtoId);
    if (!p) return null;
    if (editorPagina) editorPagina.limpar();
    editorPagina = criarEditor(alvo, "pagina", ({ produto }) => {
      App.aviso(`${produto.nome} foi para o pedido`, { rotulo: "Ver pedido", acao: () => CarrinhoGaveta.abrir() });
      // Formulário volta limpo para montar outro, se quiser
      editorPagina.carregar(produto, null);
    });
    editorPagina.carregar(p, null);
    return p;
  }

  window.ProdutoModal = { montar, abrir, fechar, pagina, linkProduto };
})();
