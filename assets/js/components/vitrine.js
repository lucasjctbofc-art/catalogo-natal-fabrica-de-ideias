/*
 * VITRINE: grade de produtos com ordenação, filtros e "ver mais".
 * Vitrine.montar(elemento, listaDeProdutos, { filtrosIniciais })
 */
(function () {
  const ORDENS = {
    destaque: { rotulo: "Destaques", fn: null },
    menor: { rotulo: "Menor preço", fn: (a, b) => a.preco - b.preco },
    maior: { rotulo: "Maior preço", fn: (a, b) => b.preco - a.preco },
    nome: { rotulo: "Nome (A-Z)", fn: (a, b) => a.nome.localeCompare(b.nome, "pt-BR") },
  };
  const FILTROS = {
    promo: { rotulo: "Em promoção", teste: (p) => !!p.precoOriginal },
    atacado: { rotulo: "Preço de atacado", teste: (p) => !!p.atacado },
    ate100: { rotulo: "Até R$ 100", teste: (p) => p.preco <= 100 },
  };

  function montar(alvo, produtos, opts = {}) {
    const porPagina = window.CATALOGO.config.produtosPorPagina || 24;
    const estado = { ordem: "destaque", filtros: new Set(opts.filtrosIniciais || []), mostrar: porPagina };

    // Só mostra filtros que fazem sentido para esta lista
    const filtrosDisponiveis = Object.keys(FILTROS).filter((k) => produtos.some(FILTROS[k].teste));

    alvo.innerHTML = `
      <div class="ferramentas">
        ${filtrosDisponiveis.length ? `<div class="chips" role="group" aria-label="Filtros">
          ${filtrosDisponiveis.map((k) => `<button type="button" class="chip" data-filtro="${k}" aria-pressed="${estado.filtros.has(k)}">${FILTROS[k].rotulo}</button>`).join("")}
        </div>` : ""}
        <span class="contagem" aria-live="polite"></span>
        <label class="ordenar"><span>Ordenar</span>
          <select aria-label="Ordenar produtos">
            ${Object.entries(ORDENS).map(([k, o]) => `<option value="${k}">${o.rotulo}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="grade"></div>
      <div class="mais-wrap"></div>`;

    const grade = U.$(".grade", alvo);
    const contagem = U.$(".contagem", alvo);
    const maisWrap = U.$(".mais-wrap", alvo);

    function lista() {
      let l = produtos.filter((p) => [...estado.filtros].every((f) => FILTROS[f].teste(p)));
      const fn = ORDENS[estado.ordem].fn;
      if (fn) l = l.slice().sort(fn);
      return l;
    }

    function render(acrescentar = false) {
      const l = lista();
      const visiveis = l.slice(0, estado.mostrar);
      contagem.textContent = `${l.length} ${l.length === 1 ? "presente" : "presentes"}`;
      if (!l.length) {
        grade.innerHTML = "";
        maisWrap.innerHTML = `
          <div class="vazio">
            ${Ilustracoes.presente()}
            <h3>Nenhum presente com esses filtros</h3>
            <p>Tire um filtro para ver mais opções.</p>
            <button type="button" class="btn btn-secundario" data-limpar>Limpar filtros</button>
          </div>`;
        return;
      }
      const inicio = acrescentar ? grade.children.length : 0;
      const html = visiveis.slice(inicio).map((p, i) => Card.html(p, { indice: i })).join("");
      if (acrescentar) grade.insertAdjacentHTML("beforeend", html);
      else grade.innerHTML = html;
      App.observarRevelar(grade);
      const resta = l.length - visiveis.length;
      maisWrap.innerHTML = resta > 0
        ? `<button type="button" class="btn btn-secundario" data-mais>Ver mais presentes</button><span class="contagem">Mostrando ${visiveis.length} de ${l.length}</span>`
        : "";
    }

    alvo.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-filtro]");
      if (chip) {
        const k = chip.dataset.filtro;
        estado.filtros.has(k) ? estado.filtros.delete(k) : estado.filtros.add(k);
        chip.setAttribute("aria-pressed", estado.filtros.has(k));
        estado.mostrar = porPagina;
        render();
      }
      if (e.target.closest("[data-mais]")) {
        estado.mostrar += porPagina;
        render(true);
      }
      if (e.target.closest("[data-limpar]")) {
        estado.filtros.clear();
        U.$$("[data-filtro]", alvo).forEach((c) => c.setAttribute("aria-pressed", "false"));
        render();
      }
    });
    U.$("select", alvo).addEventListener("change", (e) => {
      estado.ordem = e.target.value;
      estado.mostrar = porPagina;
      render();
    });

    render();
  }

  window.Vitrine = { montar };
})();
