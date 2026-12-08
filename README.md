# Catálogo de Natal · Fábrica de Ideias

Site estático: HTML, CSS e JavaScript puro. Não tem banco de dados, servidor nem painel.

## Como abrir
- Dê dois cliques em `index.html`, ou
- rode `servidor.ps1`, na pasta acima desta, e acesse http://localhost:8765
- Para publicar, envie a pasta `site/` inteira para qualquer hospedagem estática (Netlify, GitHub Pages, Hostinger…).

## O que editar

| Arquivo | O que tem |
|---|---|
| `assets/js/config.js` | Número do WhatsApp (**trocar o `5500000000000`**), frete (R$ 15), entrega/retirada, data obrigatória, antecedência mínima |
| `assets/js/data/produtos.js` | Os 167 produtos: nome, preço, fotos, itens, atacado e personalizações. O esquema está explicado no topo do arquivo. |
| `assets/js/data/categorias.js` | Categorias: nome, descrição e foto do círculo |
| `assets/js/data/banners.js` | Textos, botões e fotos do banner rotativo |
| `assets/img/produtos/NNN/` | Fotos otimizadas de cada produto |

### Personalização de um produto (`personalizacao`)
- `variacoes`: escolha obrigatória entre opções, por exemplo `Kit Kat` ou `Prestígio`.
- `substituicoes`: troca opcional de um item. A primeira opção é sempre o item original.
- `campos`: textos livres, como nome no balão ou mensagem do cartão.
- `adicionais`: extras pagos por unidade, como uma polaroid extra a R$ 5.

### Atacado
`atacado: { minimo: 4, preco: 79.90 }` aplica o preço de atacado quando o pedido soma 4 ou mais unidades daquele produto.

Os arquivos originais do WhatsApp (fotos em tamanho cheio e `produtos.csv`) estão em `../catalogo/`.
