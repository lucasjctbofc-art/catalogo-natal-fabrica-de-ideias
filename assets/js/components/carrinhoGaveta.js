/*
 * GAVETA DO CARRINHO + FINALIZAÇÃO DO PEDIDO
 * Etapas: "carrinho" -> "finalizar" -> "enviado"
 */
(function () {
  const I = Ilustracoes;
  let raiz, etapa = "carrinho", ultimoFoco, soltarFoco, ultimaMensagem = "";

  function montar() {
    raiz = U.html(`
      <div class="lateral" id="gaveta-carrinho" aria-hidden="true">
        <div class="veu" data-fechar-carrinho></div>
        <div class="lateral-painel" role="dialog" aria-modal="true" aria-labelledby="gaveta-titulo">
          <div class="lateral-topo">
            <h2 id="gaveta-titulo">Seu pedido</h2>
            <button class="btn-icone" type="button" data-fechar-carrinho aria-label="Fechar carrinho">${I.icone("fechar")}</button>
          </div>
          <div class="lateral-corpo" data-corpo></div>
          <div class="lateral-rodape" data-rodape></div>
        </div>
      </div>`);
    document.body.appendChild(raiz);
    raiz.addEventListener("click", aoClicar);
    raiz.addEventListener("input", aoDigitar);
    raiz.addEventListener("change", aoDigitar);
    raiz.addEventListener("submit", (e) => { e.preventDefault(); enviar(); });
    // O corpo só rola na vertical: se algo empurrar para o lado (iOS), volta na hora.
    const corpo = U.$("[data-corpo]", raiz);
    corpo.addEventListener("scroll", () => { if (corpo.scrollLeft !== 0) corpo.scrollLeft = 0; }, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && raiz.classList.contains("aberto") && !U.$("#modal-produto.aberto")) fechar();
    });
    Carrinho.assinar(() => { if (raiz.classList.contains("aberto") && etapa !== "finalizar") render(); else if (etapa === "finalizar") atualizarTotais(); });
  }

  function abrir() {
    if (etapa === "enviado" && Carrinho.quantidadeTotal()) etapa = "carrinho";
    ultimoFoco = document.activeElement;
    render();
    raiz.classList.add("aberto");
    raiz.setAttribute("aria-hidden", "false");
    U.travarScroll(true);
    soltarFoco = U.prenderFoco(raiz);
    setTimeout(() => U.$("[data-fechar-carrinho].btn-icone", raiz).focus({ preventScroll: true }), 60);
  }

  function fechar() {
    raiz.classList.remove("aberto");
    raiz.setAttribute("aria-hidden", "true");
    U.travarScroll(false);
    if (soltarFoco) soltarFoco();
    if (etapa === "enviado") etapa = "carrinho";
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
  }

  function irPara(e) {
    etapa = e;
    render();
    U.$("[data-corpo]", raiz).scrollTop = 0;
  }

  /* ---------- Renderização ---------- */
  function render() {
    const corpo = U.$("[data-corpo]", raiz);
    const rodape = U.$("[data-rodape]", raiz);
    const titulo = U.$("#gaveta-titulo", raiz);
    const itens = Carrinho.estado().itens;

    if (etapa === "enviado") {
      titulo.textContent = "Pedido gerado";
      corpo.innerHTML = enviadoHtml();
      rodape.innerHTML = `
        <button class="btn btn-secundario btn-bloco" type="button" data-novo-pedido>Começar um novo pedido</button>
        <p class="nota">Isso esvazia o carrinho neste aparelho.</p>`;
      return;
    }
    if (!itens.length) {
      etapa = "carrinho";
      titulo.textContent = "Seu pedido";
      corpo.innerHTML = `
        <div class="carrinho-vazio">
          ${I.presente()}
          <h3>Seu pedido está vazio</h3>
          <p>Escolha um presente, personalize e ele aparece aqui.</p>
          <button class="btn btn-primario" type="button" data-fechar-carrinho>Ver presentes</button>
        </div>`;
      rodape.innerHTML = "";
      rodape.hidden = true;
      return;
    }
    rodape.hidden = false;

    if (etapa === "carrinho") {
      titulo.textContent = "Seu pedido";
      corpo.innerHTML = `
        <p class="passos-topo"><b>1. Itens</b><span>›</span><span>2. Dados e envio</span></p>
        <div>${itens.map(linhaHtml).join("")}</div>
        <div class="grupo" style="margin-top:8px">
          <label for="obs-geral">Observação geral do pedido<span class="dica">Vale para o pedido todo</span></label>
          <textarea class="campo" id="obs-geral" data-obs-geral rows="3" maxlength="600" placeholder="Ex.: é surpresa, não ligar para quem vai receber">${U.esc(Carrinho.estado().observacaoGeral || "")}</textarea>
        </div>`;
      rodape.innerHTML = `
        <div class="resumo">
          <div><span>Subtotal</span><strong data-subtotal>${U.preco(Carrinho.subtotal())}</strong></div>
        </div>
        <button class="btn btn-primario btn-bloco" type="button" data-ir-finalizar>Continuar</button>
        <p class="nota">Frete e dados de entrega na próxima etapa.</p>`;
      return;
    }

    // Finalizar
    titulo.textContent = "Finalizar pedido";
    corpo.innerHTML = formHtml();
    rodape.innerHTML = `
      <div class="resumo">
        <div><span>Subtotal</span><strong data-subtotal></strong></div>
        <div><span>Frete</span><strong data-frete></strong></div>
        <div class="total"><span>Total</span><span data-total></span></div>
      </div>
      <button class="btn btn-primario btn-bloco" type="submit" form="form-pedido">${I.icone("conversa")}Enviar pedido pelo WhatsApp</button>
      <p class="nota">Você revisa a mensagem no WhatsApp antes de enviar. O pagamento é combinado com a loja.</p>`;
    atualizarTotais();
  }

  function linhaHtml(l) {
    const c = Carrinho.calcularLinha(l);
    if (!c) return "";
    const p = c.produto;
    const det = Carrinho.descreverEscolhas(p, l.escolhas);
    return `
      <article class="linha-carrinho" data-linha="${l.id}">
        ${U.imagem(p.imagens[0], "", {})}
        <div>
          <div class="linha-topo"><h3 class="linha-nome">${U.esc(p.nome)}</h3></div>
          <p class="linha-precos">${U.preco(c.unitario)} cada${c.atacadoAplicado ? '<span class="selo selo-atacado">atacado</span>' : ""}</p>
          ${det.length ? `<ul class="escolhas">${det.map((d) => `<li><strong>${U.esc(d.rotulo)}:</strong> ${U.esc(d.valor)}</li>`).join("")}</ul>` : ""}
          <div class="linha-acoes">
            <div class="passo" role="group" aria-label="Quantidade de ${U.esc(p.nome)}">
              <button type="button" data-linha-qtd="-1" aria-label="${l.qtd === 1 ? "Remover" : "Diminuir"}">${I.icone(l.qtd === 1 ? "lixo" : "menos")}</button>
              <output>${l.qtd}</output>
              <button type="button" data-linha-qtd="1" aria-label="Aumentar">${I.icone("mais")}</button>
            </div>
            <span class="linha-total">${U.preco(c.total)}</span>
          </div>
          <div class="linha-acoes" style="margin-top:4px">
            <button class="btn-texto" type="button" data-editar>${I.icone("editar")}Editar personalização</button>
            <button class="btn-texto perigo" type="button" data-remover>${I.icone("lixo")}Remover</button>
          </div>
        </div>
      </article>`;
  }

  function formHtml() {
    const cfg = window.CATALOGO.config;
    const cli = Carrinho.estado().cliente || {};
    const modos = [];
    if (cfg.recebimento.entrega) modos.push({ id: "entrega", nome: "Entrega", desc: `Frete de ${U.preco(cfg.frete)}`, ico: "caminhao" });
    if (cfg.recebimento.retirada) modos.push({ id: "retirada", nome: "Retirada", desc: "Sem frete", ico: "loja" });
    const modo = modos.some((m) => m.id === cli.modo) ? cli.modo : modos[0].id;
    const minData = U.hojeISO(cfg.antecedenciaMinimaDias || 0);
    return `
      <p class="passos-topo"><button class="btn-texto" type="button" data-voltar-carrinho style="padding-left:0">${I.icone("voltar")}1. Itens</button><span>›</span><b>2. Dados e envio</b></p>
      <form id="form-pedido" class="form-pedido" novalidate>
        <div class="grupo" data-g="nome">
          <label for="f-nome">Seu nome<span class="obrigatorio">obrigatório</span></label>
          <input class="campo" id="f-nome" name="nome" autocomplete="name" required value="${U.esc(cli.nome || "")}">
          <p class="erro-campo">Informe seu nome.</p>
        </div>
        <fieldset class="grupo">
          <legend>Como prefere receber?</legend>
          <div class="modos">
            ${modos.map((m) => `
              <label class="modo"><input type="radio" name="modo" value="${m.id}" ${m.id === modo ? "checked" : ""}>
                <span>${I.icone(m.ico)}<strong>${m.nome}</strong><small>${m.desc}</small></span></label>`).join("")}
          </div>
        </fieldset>
        <div data-entrega ${modo === "entrega" ? "" : "hidden"}>
          <div class="grupo" data-g="endereco">
            <label for="f-endereco">Endereço de entrega<span class="obrigatorio">obrigatório</span><span class="dica">Rua, número, bairro e cidade</span></label>
            <textarea class="campo" id="f-endereco" name="endereco" rows="2" autocomplete="street-address">${U.esc(cli.endereco || "")}</textarea>
            <p class="erro-campo">Informe o endereço para a entrega.</p>
          </div>
          <div class="grupo" style="margin-top:18px">
            <label for="f-ref">Complemento ou ponto de referência</label>
            <input class="campo" id="f-ref" name="referencia" value="${U.esc(cli.referencia || "")}">
          </div>
        </div>
        <div class="grupo" data-g="data">
          <label for="f-data">Data desejada para receber${cfg.exigirData ? '<span class="obrigatorio">obrigatório</span>' : ""}</label>
          <input class="campo" id="f-data" name="data" type="date" min="${minData}" value="${cli.data && cli.data >= minData ? cli.data : ""}">
          <p class="erro-campo">Escolha uma data a partir de ${U.dataBR(minData)}.</p>
        </div>
        <div class="grupo">
          <label for="f-obs">Observação geral do pedido</label>
          <textarea class="campo" id="f-obs" data-obs-geral rows="3" maxlength="600">${U.esc(Carrinho.estado().observacaoGeral || "")}</textarea>
        </div>
        <details class="grupo">
          <summary class="btn-texto" style="display:inline-flex">Ver a mensagem que será enviada</summary>
          <pre data-previa style="white-space:pre-wrap;font-family:inherit;font-size:13.5px;background:var(--pinho-50);padding:12px;border-radius:12px;margin:10px 0 0"></pre>
        </details>
      </form>`;
  }

  function enviadoHtml() {
    return `
      <div class="carrinho-vazio">
        ${I.rena()}
        <h3>Pedido pronto para envio</h3>
        <p>Abrimos o WhatsApp da loja com a mensagem do pedido. Confira e toque em enviar por lá.</p>
        <a class="btn btn-primario" href="${PedidoWhatsApp.link(ultimaMensagem)}" target="_blank" rel="noopener">${I.icone("conversa")}Abrir o WhatsApp de novo</a>
        <p style="font-size:13.5px">Se o seu pedido leva fotos, mande as fotos na mesma conversa.</p>
      </div>`;
  }

  /* ---------- Dados do formulário ---------- */
  function lerForm() {
    const f = U.$("#form-pedido", raiz);
    if (!f) return Carrinho.estado().cliente || {};
    const v = (n) => (f.elements[n] ? f.elements[n].value.trim() : "");
    const modoEl = U.$('input[name="modo"]:checked', f);
    return { nome: v("nome"), modo: modoEl ? modoEl.value : "retirada", endereco: v("endereco"), referencia: v("referencia"), data: v("data") };
  }

  function atualizarTotais() {
    if (!U.$("[data-total]", raiz)) return;
    const cli = lerForm();
    const sub = Carrinho.subtotal();
    const frete = Carrinho.frete(cli.modo);
    U.$("[data-subtotal]", raiz).textContent = U.preco(sub);
    U.$("[data-frete]", raiz).textContent = cli.modo === "entrega" ? U.preco(frete) : "Grátis (retirada)";
    U.$("[data-total]", raiz).textContent = U.preco(sub + frete);
    const previa = U.$("[data-previa]", raiz);
    if (previa) previa.textContent = PedidoWhatsApp.montarMensagem(Object.assign({}, cli, { nome: cli.nome || "(seu nome)" }));
  }

  function validar(cli) {
    const cfg = window.CATALOGO.config;
    const erros = [];
    const minData = U.hojeISO(cfg.antecedenciaMinimaDias || 0);
    if (!cli.nome) erros.push("nome");
    if (cli.modo === "entrega" && !cli.endereco) erros.push("endereco");
    if ((cfg.exigirData && !cli.data) || (cli.data && cli.data < minData)) erros.push("data");
    U.$$("[data-g]", raiz).forEach((g) => g.classList.toggle("com-erro", erros.includes(g.dataset.g)));
    if (erros.length) {
      const primeiro = U.$(`[data-g="${erros[0]}"] .campo`, raiz);
      primeiro.focus();
      primeiro.scrollIntoView({ block: "center", behavior: U.movimentoReduzido() ? "auto" : "smooth" });
    }
    return !erros.length;
  }

  function enviar() {
    const cli = lerForm();
    Carrinho.definirCliente(cli);
    if (!validar(cli)) return;
    ultimaMensagem = PedidoWhatsApp.montarMensagem(cli);
    const url = PedidoWhatsApp.link(ultimaMensagem);
    // Abre em nova aba; se o navegador bloquear, segue na mesma aba
    const janela = window.open(url, "_blank");
    if (janela) janela.opener = null;
    else location.href = url;
    irPara("enviado");
  }

  /* ---------- Eventos ---------- */
  function aoDigitar(e) {
    const t = e.target;
    if (t.hasAttribute("data-obs-geral")) Carrinho.definirObservacaoGeral(t.value);
    if (t.name === "modo") {
      U.$("[data-entrega]", raiz).hidden = t.value !== "entrega";
    }
    if (t.closest("#form-pedido")) {
      const g = t.closest("[data-g]");
      if (g && t.value.trim()) g.classList.remove("com-erro");
      Carrinho.definirCliente(lerForm());
      atualizarTotais();
    }
  }

  function aoClicar(e) {
    if (e.target.closest("[data-fechar-carrinho]")) return fechar();
    if (e.target.closest("[data-ir-finalizar]")) return irPara("finalizar");
    if (e.target.closest("[data-voltar-carrinho]")) return irPara("carrinho");
    if (e.target.closest("[data-novo-pedido]")) { Carrinho.limpar(); etapa = "carrinho"; render(); return; }

    const art = e.target.closest("[data-linha]");
    if (!art) return;
    const id = art.dataset.linha;
    const linha = Carrinho.estado().itens.find((l) => l.id === id);
    if (!linha) return;
    const q = e.target.closest("[data-linha-qtd]");
    if (q) {
      Carrinho.definirQtd(id, linha.qtd + +q.dataset.linhaQtd);
      const mesmo = U.$(`[data-linha="${id}"] [data-linha-qtd="${q.dataset.linhaQtd}"]`, raiz);
      if (mesmo) mesmo.focus();
    }
    if (e.target.closest("[data-remover]")) {
      Carrinho.remover(id);
      App.aviso("Item removido do pedido");
    }
    if (e.target.closest("[data-editar]")) ProdutoModal.abrir(linha.produtoId, { linhaId: id });
  }

  window.CarrinhoGaveta = { montar, abrir, fechar };
})();
