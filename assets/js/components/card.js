/* CARD DE PRODUTO: usado na vitrine, nas prateleiras e no destaque de Natal */
(function () {
  function selos(p) {
    const s = [];
    if (p.precoOriginal) s.push('<span class="selo selo-promo">Promoção</span>');
    if (U.personalizavel(p)) s.push('<span class="selo selo-pers">Personalizável</span>');
    if (p.atacado) s.push(`<span class="selo selo-atacado">Atacado a partir de ${p.atacado.minimo} un.</span>`);
    return s.length ? `<div class="selos">${s.join("")}</div>` : "";
  }

  window.Card = {
    html(p, { indice = 0, eager = false } = {}) {
      const capa = p.imagens[0];
      const nFotos = p.imagens.length;
      const link = `#/produto/${p.id}`;
      return `
      <article class="card surge" style="--i:${indice % 8}">
        <a class="card-foto" href="${link}" tabindex="-1" aria-hidden="true">
          ${U.imagem(capa, p.nome, { eager, sizes: "(min-width:1080px) 25vw, (min-width:720px) 33vw, 50vw" })}
          ${nFotos > 1 ? `<span class="card-fotos-qtd">${Ilustracoes.icone("camera")}${nFotos}</span>` : ""}
        </a>
        <div class="card-corpo">
          ${selos(p)}
          <h3 class="card-nome"><a href="${link}">${U.esc(p.nome)}</a></h3>
          <p class="card-resumo">${U.esc(U.resumo(p))}</p>
          <div class="card-preco">
            <span class="preco">${U.preco(p.preco)}</span>
            ${p.precoOriginal ? `<span class="preco-antigo"><span class="oculto">Antes: </span>${U.preco(p.precoOriginal)}</span>` : ""}
          </div>
          <a class="btn btn-secundario btn-bloco" href="${link}" aria-label="Comprar ${U.esc(p.nome)}">Comprar</a>
        </div>
      </article>`;
    },
  };
})();
