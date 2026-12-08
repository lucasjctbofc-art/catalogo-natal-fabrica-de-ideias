/*
 * CARRINHO
 * Estado salvo no navegador (localStorage). Nenhum dado sai do aparelho até o envio pelo WhatsApp.
 *
 * Cada linha do carrinho = produto + escolhas. Duas escolhas diferentes do mesmo produto
 * viram linhas diferentes; escolhas idênticas somam quantidade.
 *
 * escolhas = {
 *   variacoes:     { [id]: "opção" },
 *   substituicoes: { [id]: "opção" },
 *   campos:        { [id]: "texto" },
 *   adicionais:    { [id]: quantidade },
 *   observacao:    "texto"
 * }
 */
(function () {
  const CHAVE = "fdi-carrinho-v1";
  const ouvintes = new Set();

  let estado = carregar();

  function carregar() {
    try {
      const s = JSON.parse(localStorage.getItem(CHAVE));
      if (s && Array.isArray(s.itens)) return s;
    } catch (e) {}
    return { itens: [], observacaoGeral: "", cliente: {} };
  }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
    ouvintes.forEach((fn) => fn(estado));
  }

  const produtoPorId = (id) => window.CATALOGO.produtos.find((p) => p.id === id);

  /* Remove valores vazios para que "mesmas escolhas" seja comparável */
  function limpar(esc) {
    const out = { variacoes: {}, substituicoes: {}, campos: {}, adicionais: {}, observacao: "" };
    if (!esc) return out;
    for (const k of ["variacoes", "substituicoes", "campos"]) {
      Object.keys(esc[k] || {}).sort().forEach((id) => {
        const v = String(esc[k][id] || "").trim();
        if (v) out[k][id] = v;
      });
    }
    Object.keys(esc.adicionais || {}).sort().forEach((id) => {
      const q = parseInt(esc.adicionais[id], 10) || 0;
      if (q > 0) out.adicionais[id] = q;
    });
    out.observacao = String(esc.observacao || "").trim();
    return out;
  }

  const assinatura = (produtoId, esc) => produtoId + "::" + JSON.stringify(esc);

  function novoId() {
    return "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  const Carrinho = {
    estado: () => estado,
    produto: produtoPorId,
    assinar(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); },

    quantidadeTotal() {
      return estado.itens.reduce((s, i) => s + i.qtd, 0);
    },

    /* Unidades do mesmo produto no carrinho (para o preço de atacado) */
    unidadesDoProduto(produtoId, ignorarLinha = null, extra = 0) {
      return estado.itens
        .filter((i) => i.produtoId === produtoId && i.id !== ignorarLinha)
        .reduce((s, i) => s + i.qtd, 0) + extra;
    },

    /* Preço base unitário, considerando atacado pelo total de unidades do produto */
    precoBase(p, unidades) {
      if (p.atacado && unidades >= p.atacado.minimo && p.atacado.preco < p.preco) return p.atacado.preco;
      return p.preco;
    },

    valorAdicionais(p, esc) {
      const lista = (p.personalizacao && p.personalizacao.adicionais) || [];
      return lista.reduce((s, a) => s + (esc.adicionais[a.id] || 0) * a.preco, 0);
    },

    /* Detalhamento de preço de uma linha */
    calcularLinha(linha) {
      const p = produtoPorId(linha.produtoId);
      if (!p) return null;
      const unidades = Carrinho.unidadesDoProduto(p.id);
      const base = Carrinho.precoBase(p, unidades);
      const adicionais = Carrinho.valorAdicionais(p, linha.escolhas);
      const unitario = base + adicionais;
      return { produto: p, base, adicionais, unitario, total: unitario * linha.qtd, atacadoAplicado: base < p.preco };
    },

    subtotal() {
      return estado.itens.reduce((s, l) => {
        const c = Carrinho.calcularLinha(l);
        return s + (c ? c.total : 0);
      }, 0);
    },

    frete(modo) {
      return modo === "entrega" ? Number(window.CATALOGO.config.frete) || 0 : 0;
    },

    adicionar(produtoId, escolhas, qtd = 1) {
      const esc = limpar(escolhas);
      const sig = assinatura(produtoId, esc);
      const existente = estado.itens.find((i) => assinatura(i.produtoId, i.escolhas) === sig);
      if (existente) existente.qtd += qtd;
      else estado.itens.push({ id: novoId(), produtoId, escolhas: esc, qtd });
      salvar();
    },

    /* Substitui as escolhas de uma linha. Se ficar igual a outra linha, as duas se juntam. */
    atualizar(linhaId, escolhas, qtd) {
      const linha = estado.itens.find((i) => i.id === linhaId);
      if (!linha) return;
      linha.escolhas = limpar(escolhas);
      if (qtd != null) linha.qtd = Math.max(1, qtd);
      const sig = assinatura(linha.produtoId, linha.escolhas);
      const gemea = estado.itens.find((i) => i.id !== linha.id && assinatura(i.produtoId, i.escolhas) === sig);
      if (gemea) {
        gemea.qtd += linha.qtd;
        estado.itens = estado.itens.filter((i) => i.id !== linha.id);
      }
      salvar();
    },

    definirQtd(linhaId, qtd) {
      const linha = estado.itens.find((i) => i.id === linhaId);
      if (!linha) return;
      if (qtd <= 0) return Carrinho.remover(linhaId);
      linha.qtd = Math.min(99, qtd);
      salvar();
    },

    remover(linhaId) {
      estado.itens = estado.itens.filter((i) => i.id !== linhaId);
      salvar();
    },

    limpar() {
      estado.itens = [];
      estado.observacaoGeral = "";
      salvar();
    },

    definirObservacaoGeral(txt) {
      estado.observacaoGeral = txt;
      try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
    },

    definirCliente(dados) {
      estado.cliente = Object.assign({}, estado.cliente, dados);
      try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
    },

    /* Lista legível das escolhas de uma linha (usada no carrinho e na mensagem) */
    descreverEscolhas(p, esc) {
      const pz = p.personalizacao || {};
      const out = [];
      (pz.variacoes || []).forEach((v) => {
        if (esc.variacoes[v.id]) out.push({ tipo: "variacao", rotulo: v.rotulo, valor: esc.variacoes[v.id] });
      });
      (pz.substituicoes || []).forEach((s) => {
        const escolha = esc.substituicoes[s.id];
        if (escolha && escolha !== s.opcoes[0]) out.push({ tipo: "substituicao", rotulo: "Troca de " + s.item, valor: escolha });
      });
      (pz.campos || []).forEach((c) => {
        if (esc.campos[c.id]) out.push({ tipo: "campo", rotulo: c.rotulo, valor: esc.campos[c.id] });
      });
      (pz.adicionais || []).forEach((a) => {
        const q = esc.adicionais[a.id];
        if (q) out.push({ tipo: "adicional", rotulo: "Adicional", valor: `${q > 1 || a.max > 1 ? q + "x " : ""}${a.rotulo}${a.preco ? " (+" + U.preco(a.preco * q) + ")" : ""}` });
      });
      if (esc.observacao) out.push({ tipo: "obs", rotulo: "Observação", valor: esc.observacao });
      return out;
    },
  };

  window.Carrinho = Carrinho;
})();
