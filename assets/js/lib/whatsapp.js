/*
 * MENSAGEM DO PEDIDO PARA O WHATSAPP
 * Monta um texto organizado (com *negrito* do WhatsApp) e o link wa.me.
 */
(function () {
  function montarMensagem(cliente) {
    const cfg = window.CATALOGO.config;
    const est = Carrinho.estado();
    const linhas = [];
    const L = (s = "") => linhas.push(s);

    L(`*Novo pedido pelo catálogo*`);
    L(`${cfg.loja.nome}${cfg.loja.complemento ? " " + cfg.loja.complemento : ""}`);
    L();
    L(`*Cliente:* ${cliente.nome}`);
    L(`*Recebimento:* ${cliente.modo === "entrega" ? "Entrega" : "Retirada na loja"}`);
    if (cliente.modo === "entrega") {
      L(`*Endereço:* ${cliente.endereco}`);
      if (cliente.referencia) L(`*Complemento/referência:* ${cliente.referencia}`);
    }
    if (cliente.data) L(`*Data desejada:* ${U.dataBR(cliente.data)}${cliente.periodo ? " (" + cliente.periodo + ")" : ""}`);
    L();
    L(`*Itens do pedido*`);

    let precisaFotos = false;
    est.itens.forEach((linha, i) => {
      const c = Carrinho.calcularLinha(linha);
      if (!c) return;
      const p = c.produto;
      if (p.enviarFotos) precisaFotos = true;
      L();
      L(`*${i + 1}. ${p.nome}*`);
      L(`Quantidade: ${linha.qtd}`);
      L(`Valor unitário: ${U.preco(c.unitario)}${c.atacadoAplicado ? " (preço de atacado)" : ""}`);
      Carrinho.descreverEscolhas(p, linha.escolhas).forEach((d) => {
        const valor = d.tipo === "campo" || d.tipo === "obs" ? `"${d.valor}"` : d.valor;
        L(`- ${d.rotulo}: ${valor}`);
      });
      L(`Total do item: ${U.preco(c.total)}`);
    });

    if (est.observacaoGeral && est.observacaoGeral.trim()) {
      L();
      L(`*Observação geral:* ${est.observacaoGeral.trim()}`);
    }

    const subtotal = Carrinho.subtotal();
    const frete = Carrinho.frete(cliente.modo);
    L();
    L(`Subtotal: ${U.preco(subtotal)}`);
    L(`Frete: ${frete ? U.preco(frete) : "sem frete (retirada)"}`);
    L(`*Total: ${U.preco(subtotal + frete)}*`);

    if (precisaFotos) {
      L();
      L(`Vou enviar as fotos para a personalização aqui na conversa.`);
    }
    return linhas.join("\n");
  }

  function link(mensagem) {
    const numero = String(window.CATALOGO.config.whatsapp || "").replace(/\D/g, "");
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  }

  window.PedidoWhatsApp = { montarMensagem, link };
})();
