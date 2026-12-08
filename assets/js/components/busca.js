/* BUSCA: procura no nome, nos itens e nas categorias dos produtos (sem acento e sem diferenciar
   maiúsculas) e combina com um filtro de faixa de preço. Sugestões e faixas sem nenhum
   presente correspondente não aparecem / ficam desativadas. */
(function () {
  const I = Ilustracoes;
  let raiz, ultimoFoco, soltarFoco, indice = null;
  let faixaAtual = "";

  const LIMITE = 60;

  // Faixas de preço do filtro (valores em reais; "ate" inclusivo)
  const FAIXAS = [
    { id: "",        rotulo: "Qualquer valor" },
    { id: "0-50",    rotulo: "Até R$ 50",       de: 0,   ate: 50 },
    { id: "50-100",  rotulo: "R$ 50 a 100",     de: 50,  ate: 100 },
    { id: "100-150", rotulo: "R$ 100 a 150",    de: 100, ate: 150 },
    { id: "150-200", rotulo: "R$ 150 a 200",    de: 150, ate: 200 },
    { id: "200-300", rotulo: "R$ 200 a 300",    de: 200, ate: 300 },
    { id: "300-",    rotulo: "Acima de R$ 300", de: 300, ate: Infinity },
  ];

  const SUGESTOES = ["Natal", "Café da manhã", "Caneca", "Ferrero", "Balão bubble", "Pelúcia", "Românticos", "Spotify", "Polaroid", "Kids"];

  function montarIndice() {
    const nomesCat = {};
    (window.CATALOGO.categorias || []).forEach((c) => (nomesCat[c.id] = c.nome));
    indice = window.CATALOGO.produtos.map((p) => ({
      p,
      nome: U.normalizar(p.nome),
      texto: U.normalizar(
        [p.nome, ...(p.itens || []), ...(p.categorias || []).map((id) => nomesCat[id] || "")].join(" ")
      ),
    }));
  }

  const termosDe = (q) => U.normalizar(q).split(/\s+/).filter(Boolean);
  const casaTexto = (x, termos) => termos.every((t) => x.texto.includes(t));
  const casaFaixa = (x, faixa) => {
    if (!faixa || faixa.de == null) return true;
    const v = Number(x.p.preco) || 0;
    if (v <= 0) return false; // sem preço definido não entra em faixa
    return faixa.de === 0 ? v <= faixa.ate : v > faixa.de && v <= faixa.ate;
  };
  const rotuloFrase = (f) => f.rotulo.replace(/^Até/, "até").replace(/^Acima/, "acima").replace(/^R\$/, "de R$");
  const faixaPorId = (id) => FAIXAS.find((f) => f.id === id) || FAIXAS[0];

  function montar() {
    raiz = U.html(`
      <div class="busca" id="busca" aria-hidden="true">
        <div class="veu" data-fechar-busca></div>
        <div class="busca-caixa" role="dialog" aria-modal="true" aria-label="Buscar presentes">
          <div class="busca-topo">
            ${I.icone("busca")}
            <input type="search" placeholder="Buscar: caneca, ferrero, balão, café..." aria-label="Buscar presentes" autocomplete="off" enterkeyhint="search">
            <button class="btn-icone" type="button" data-fechar-busca aria-label="Fechar busca">${I.icone("fechar")}</button>
          </div>
          <div class="busca-filtro" role="group" aria-labelledby="busca-filtro-titulo">
            <p class="busca-filtro-titulo" id="busca-filtro-titulo">Faixa de preço</p>
            <div class="busca-faixas"></div>
          </div>
          <div class="busca-resultados" aria-live="polite"></div>
        </div>
      </div>`);
    document.body.appendChild(raiz);
    const input = U.$("input", raiz);
    input.addEventListener("input", () => render(input.value));
    raiz.addEventListener("click", (e) => {
      if (e.target.closest("[data-fechar-busca]")) return fechar();
      const r = e.target.closest("[data-resultado]");
      if (r) { fechar(false); location.hash = "#/produto/" + r.dataset.resultado; return; }
      const s = e.target.closest("[data-sugestao]");
      if (s) { input.value = s.dataset.sugestao; render(input.value); input.focus({ preventScroll: true }); return; }
      const f = e.target.closest("[data-faixa]");
      if (f && f.getAttribute("aria-disabled") !== "true") {
        faixaAtual = faixaAtual === f.dataset.faixa ? "" : f.dataset.faixa;
        render(input.value);
        return;
      }
      if (e.target.closest("[data-limpar-faixa]")) { faixaAtual = ""; render(input.value); return; }
      if (e.target.closest("[data-limpar-texto]")) { input.value = ""; render(""); input.focus({ preventScroll: true }); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && raiz.classList.contains("aberto")) fechar();
    });
  }

  function renderFaixas(termos) {
    const alvo = U.$(".busca-faixas", raiz);
    const base = termos.length ? indice.filter((x) => casaTexto(x, termos)) : indice;
    alvo.innerHTML = FAIXAS.map((f) => {
      const n = f.de == null ? base.length : base.filter((x) => casaFaixa(x, f)).length;
      const ativo = f.id === faixaAtual;
      const vazio = n === 0 && !ativo;
      return `<button class="chip" type="button" data-faixa="${f.id}" aria-pressed="${ativo}"${vazio ? ' aria-disabled="true"' : ""}>
        ${f.rotulo}<span class="chip-qtd">${n}</span></button>`;
    }).join("");
  }

  function render(q) {
    if (!indice) montarIndice();
    const alvo = U.$(".busca-resultados", raiz);
    const termos = termosDe(q);
    const faixa = faixaPorId(faixaAtual);
    renderFaixas(termos);

    // Sem texto e sem faixa: só as sugestões
    if (!termos.length && faixa.de == null) {
      alvo.innerHTML = `<p class="busca-dica">Sugestões</p><div class="busca-sugestoes">${SUGESTOES.map(
        (s) => `<button class="chip" type="button" data-sugestao="${s}">${s}</button>`
      ).join("")}</div>`;
      return;
    }

    let achados = indice.filter((x) => casaTexto(x, termos) && casaFaixa(x, faixa));
    if (termos.length) {
      achados.sort((a, b) =>
        termos.filter((t) => b.nome.includes(t)).length - termos.filter((t) => a.nome.includes(t)).length ||
        (a.p.preco || 0) - (b.p.preco || 0)
      );
    } else {
      achados.sort((a, b) => (a.p.preco || 0) - (b.p.preco || 0));
    }

    // Sem texto, com faixa: mostra também as sugestões que têm presentes nessa faixa
    let sugestoesHtml = "";
    if (!termos.length) {
      const comItens = SUGESTOES
        .map((s) => ({ s, n: indice.filter((x) => casaTexto(x, termosDe(s)) && casaFaixa(x, faixa)).length }))
        .filter((o) => o.n > 0);
      if (comItens.length) {
        sugestoesHtml = `<p class="busca-dica">Sugestões nessa faixa de preço</p><div class="busca-sugestoes">${comItens
          .map((o) => `<button class="chip" type="button" data-sugestao="${o.s}">${o.s}<span class="chip-qtd">${o.n}</span></button>`)
          .join("")}</div>`;
      }
    }

    if (!achados.length) {
      const dica = faixa.de != null && termos.length
        ? `<p>Não temos "${U.esc(q.trim())}" na faixa ${U.esc(rotuloFrase(faixa))}.</p>
           <div class="busca-acoes"><button class="btn btn-secundario" type="button" data-limpar-faixa>Ver em qualquer valor</button></div>`
        : `<p>Tente outra palavra, como "caneca" ou "balão".</p>`;
      alvo.innerHTML = `<div class="vazio">${I.estrela()}<h3>Nada encontrado</h3>${dica}</div>`;
      return;
    }

    const total = achados.length;
    const contexto = [termos.length ? `para "${U.esc(q.trim())}"` : "", faixa.de != null ? U.esc(rotuloFrase(faixa)) : ""]
      .filter(Boolean).join(", ");
    alvo.innerHTML = sugestoesHtml +
      `<p class="busca-dica">${total} ${total === 1 ? "presente" : "presentes"} ${contexto}${total > LIMITE ? ` (mostrando ${LIMITE}, do menor para o maior preço)` : ""}</p>` +
      achados.slice(0, LIMITE).map(({ p }) => `
        <button class="resultado" type="button" data-resultado="${p.id}">
          <img src="${p.imagens[0].src}" alt="" width="52" height="64" loading="lazy">
          <span><strong>${U.esc(p.nome)}</strong><small>${U.esc(U.resumo(p, 2))}</small></span>
          <span class="preco">${U.preco(p.preco)}</span>
        </button>`).join("");
  }

  function abrir() {
    ultimoFoco = document.activeElement;
    raiz.classList.add("aberto");
    raiz.setAttribute("aria-hidden", "false");
    U.travarScroll(true);
    soltarFoco = U.prenderFoco(raiz);
    const input = U.$("input", raiz);
    render(input.value);
    setTimeout(() => input.focus({ preventScroll: true }), 60);
  }

  function fechar(devolverFoco = true) {
    raiz.classList.remove("aberto");
    raiz.setAttribute("aria-hidden", "true");
    U.travarScroll(false);
    if (soltarFoco) soltarFoco();
    if (devolverFoco && ultimoFoco) ultimoFoco.focus({ preventScroll: true });
  }

  window.Busca = { montar, abrir, fechar };
})();
