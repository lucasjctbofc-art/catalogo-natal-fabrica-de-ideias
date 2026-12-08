/* BUSCA: procura no nome e nos itens dos produtos, sem acento e sem diferenciar maiúsculas */
(function () {
  const I = Ilustracoes;
  let raiz, ultimoFoco, soltarFoco, indice = null;

  function montarIndice() {
    indice = window.CATALOGO.produtos.map((p) => ({
      p,
      nome: U.normalizar(p.nome),
      texto: U.normalizar(p.nome + " " + (p.itens || []).join(" ")),
    }));
  }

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
          <div class="busca-resultados" aria-live="polite"></div>
        </div>
      </div>`);
    document.body.appendChild(raiz);
    const input = U.$("input", raiz);
    input.addEventListener("input", () => render(input.value));
    raiz.addEventListener("click", (e) => {
      if (e.target.closest("[data-fechar-busca]")) return fechar();
      const r = e.target.closest("[data-resultado]");
      if (r) { fechar(false); location.hash = "#/produto/" + r.dataset.resultado; }
      const s = e.target.closest("[data-sugestao]");
      if (s) { input.value = s.dataset.sugestao; render(input.value); input.focus(); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && raiz.classList.contains("aberto")) fechar();
    });
  }

  function render(q) {
    if (!indice) montarIndice();
    const alvo = U.$(".busca-resultados", raiz);
    const termos = U.normalizar(q).split(/\s+/).filter(Boolean);
    if (!termos.length) {
      const sugestoes = ["Natal", "Caneca", "Ferrero", "Café da manhã", "Balão bubble", "Pelúcia", "Spotify", "Polaroid"];
      alvo.innerHTML = `<p class="busca-dica">Sugestões</p><div class="busca-sugestoes">${sugestoes.map((s) => `<button class="chip" type="button" data-sugestao="${s}">${s}</button>`).join("")}</div>`;
      return;
    }
    const achados = indice
      .filter((x) => termos.every((t) => x.texto.includes(t)))
      .sort((a, b) => termos.filter((t) => b.nome.includes(t)).length - termos.filter((t) => a.nome.includes(t)).length)
      .slice(0, 30);
    if (!achados.length) {
      alvo.innerHTML = `<div class="vazio">${I.estrela()}<h3>Nada encontrado</h3><p>Tente outra palavra, como "caneca" ou "balão".</p></div>`;
      return;
    }
    alvo.innerHTML = `<p class="busca-dica">${achados.length} ${achados.length === 1 ? "resultado" : "resultados"}${achados.length === 30 ? " (mostrando os 30 primeiros)" : ""}</p>` +
      achados.map(({ p }) => `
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
