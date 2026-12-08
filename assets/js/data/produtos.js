/*
 * PRODUTOS DO CATÁLOGO
 * --------------------------------------------------------------------------
 * Fonte: catálogo do WhatsApp da Fabrica de Ideias Goiânia (167 produtos).
 * Para adicionar, remover ou editar um produto, altere somente este arquivo.
 *
 * Campos:
 *   id              identificador único (usado no carrinho e no link do produto)
 *   nome, preco     nome e preço atual (número, em reais)
 *   precoOriginal   preço "de" (riscado), quando o produto está em promoção
 *   categorias      ids definidos em data/categorias.js
 *   imagens         fotos do produto (a primeira é a principal); w/h evitam saltos no layout
 *   itens           o que acompanha o produto (um item por linha)
 *   informacoes     observações da loja (disponibilidade, extras, etc.)
 *   atacado         { minimo, preco }: a partir de "minimo" unidades, cada uma sai por "preco"
 *   enviarFotos     true quando o produto leva fotos do cliente (pedidas pelo WhatsApp)
 *   personalizacao
 *     variacoes     escolha obrigatória de uma opção (ex.: Suco ou Cappuccino)
 *     substituicoes troca de um item por alternativa (a 1ª opção é o item original)
 *     campos        textos livres (nome na caixa, frase no balão, mensagem do cartão...)
 *     adicionais    extras pagos com preço informado pela loja (max = quantidade máxima)
 */
window.CATALOGO = window.CATALOGO || {};
window.CATALOGO.produtos =[
  {
    id: "p001",
    nome: "Caixa revelação gravidez",
    categorias: ["revelacao-gravidez"],
    preco: 115,
    imagens: [
      { src: "assets/img/produtos/001/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/001/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/001/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca mais fita de cetim",
      "1 arte na tampa papel adesivo",
      "3 cartões no papel fotográfico c/mini prendedor"
    ],
    personalizacao: { campos: [{ id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }] },
    enviarFotos: true
  },
  {
    id: "p002",
    nome: "Mimo feliz natal",
    categorias: ["natal", "canecas", "mimos"],
    preco: 84.9,
    imagens: [
      { src: "assets/img/produtos/002/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/002/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caneca de cerâmica natalina",
      "Chocolate Kit kat",
      "Cartão personalizado de Natal c/mini prendedor",
      "Bolsa de Natal com fita de Natal"
    ],
    atacado: { minimo: 4, preco: 79.9 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p003",
    nome: "Presente masculino no cachepô",
    categorias: ["para-eles"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/003/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/003/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/003/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/003/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/003/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com nome personalizado",
      "1 algo pra beber verde",
      "Copo Stanley com nome personalizado",
      "Cartão personalizado",
      "Tirinha com 3 fotos polaroid",
      "Amendoim",
      "Chocolate Ferrero rocher c/3 bombom",
      "Balão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "copo", rotulo: "Nome no copo", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p004",
    nome: "Mimo na bolsa c/fotos",
    categorias: ["para-elas", "mimos"],
    preco: 134.9,
    imagens: [
      { src: "assets/img/produtos/004/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/004/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/004/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/004/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Bolsa modelo coração",
      "Personalização a escolha",
      "Tirinha com 3 fotos polaroid",
      "Cartão personalizado",
      "Algo para beber",
      "Taça de vidro",
      "1 Chocolate"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na bolsa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p005",
    nome: "Mimo caneca + panetone + balão personalizado",
    categorias: ["natal", "canecas", "mimos"],
    preco: 84.9,
    imagens: [
      { src: "assets/img/produtos/005/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/005/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Caneca de cerâmica de Natal", "Panetone", "Balão personalizado"],
    atacado: { minimo: 5, preco: 74.9 },
    personalizacao: { campos: [{ id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }] }
  },
  {
    id: "p006",
    nome: "Cesta de Natal feliz natal",
    categorias: ["natal"],
    preco: 289.9,
    imagens: [
      { src: "assets/img/produtos/006/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/006/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/006/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô de Natal",
      "Panetone Bauducco grande",
      "Ferrero rocher com 8 bombom",
      "Reservado ou suco",
      "Bolinho Bauducco",
      "Torradas",
      "Enfeite de Natal",
      "Cartão personalizado de Natal"
    ],
    atacado: { minimo: 4, preco: 279.9 },
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Reservado", "Suco"] }],
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p007",
    nome: "Mimo Ferrero rocher",
    categorias: ["mimos"],
    preco: 89.9,
    imagens: [{ src: "assets/img/produtos/007/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa de ferrero rocher com 8 bombons",
      "Balão personalizado",
      "Cartão personalizado",
      "Saco salofane e laço"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p008",
    nome: "Mimo afetivo",
    categorias: ["romanticos", "mimos"],
    preco: 134.9,
    imagens: [
      { src: "assets/img/produtos/008/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/008/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Bolsa de acetato",
      "Personalização a escolha bolsa",
      "Tirinha com 3 fotos polaroid",
      "Espumante",
      "Taça de vidro",
      "Cartão personalizado",
      "Flores",
      "Chocolate"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na bolsa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p009",
    nome: "Cesta premium",
    categorias: ["personalizados"],
    preco: 219.9,
    imagens: [
      { src: "assets/img/produtos/009/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/009/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/009/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/009/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças de couro",
      "Personalização nome",
      "2 taças de cristal",
      "Cartão personalizado",
      "3 fotos polaroid G",
      "Algo para beber"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p010",
    nome: "Caixa revelação gravidez Papai",
    categorias: ["revelacao-gravidez"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/010/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/010/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca M",
      "Sapatinho de crochê",
      "Bory anunciando gravidez papai",
      "Fita de cetim",
      "Arte tampa a escolha"
    ],
    personalizacao: { campos: [{ id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }] }
  },
  {
    id: "p011",
    nome: "Caixa revelação Isis",
    categorias: ["revelacao-gravidez"],
    preco: 219.9,
    imagens: [
      { src: "assets/img/produtos/011/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/011/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/011/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/011/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/011/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/011/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca",
      "Nome personalizado Caixa",
      "Cartão personalizado",
      "Pelúcia",
      "4 Fotos polaroid",
      "Arte a escolha na tampa de dentro",
      "Roupinha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p012",
    nome: "Lembrancinha Ferrero rocher",
    categorias: ["mimos"],
    preco: 44.9,
    imagens: [
      { src: "assets/img/produtos/012/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/012/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/012/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de ferrero rocher com 4 bombom",
      "Cartão personalizado no papel fotográfico c/mini prendedor",
      "Saco salofane e laço"
    ],
    atacado: { minimo: 5, preco: 40 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p013",
    nome: "Loveflix",
    categorias: ["romanticos"],
    preco: 180,
    imagens: [
      { src: "assets/img/produtos/013/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/013/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/013/3.jpg", w: 720, h: 1559 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Arte love flix",
      "Doritos",
      "Nutella mini",
      "2 kit kat ou prestígio",
      "Coca coca ou energético"
    ],
    personalizacao: {
      variacoes: [
        { id: "chocolates", rotulo: "Chocolates (2 unidades)", opcoes: ["Kit Kat", "Prestígio"] },
        { id: "bebida", rotulo: "Bebida", opcoes: ["Coca-Cola", "Energético"] }
      ]
    }
  },
  {
    id: "p014",
    nome: "Mimo c/ursinho",
    categorias: ["mimos"],
    preco: 119.9,
    imagens: [
      { src: "assets/img/produtos/014/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/014/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/014/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim a escolha",
      "Personalização caixa a escolha",
      "1 Chocolate Trento",
      "2 chocolate bis e kit kat",
      "2 ouro branco",
      "Cartão personalizado",
      "Ursinho",
      "2 fotos polaroid G"
    ],
    personalizacao: {
      campos: [
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p015",
    nome: "Cesta envelope c/ balão personalizado",
    categorias: ["para-elas"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/015/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/015/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/015/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/015/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope",
      "Balão personalizado",
      "Porta joias personalizado",
      "1 Foto polaroid g",
      "Cappuccino gelado",
      "Caixa de ferrero rocher c/4 bombons",
      "1 Chocolate Trento",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "portaJoias", rotulo: "Nome no porta-joias", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p016",
    nome: "Caixa P revelação de gravidez",
    categorias: ["revelacao-gravidez", "mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/016/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/016/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa de mdf na cor branca", "Sapatinho de crochê", "Personalização a escolha caixa", "Fita de cetim"],
    personalizacao: { campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }] }
  },
  {
    id: "p017",
    nome: "Cesta de café da manhã/tarde",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 219.9,
    imagens: [{ src: "assets/img/produtos/017/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização caixa",
      "Palito de queijo",
      "Bolo",
      "Cartão personalizado no papel fotográfico c/mini prendedor",
      "2 vasilhas de quitandas variadas",
      "Biscoitos amanteigados",
      "Sashê cappuccino",
      "Sashê café",
      "Suco",
      "Caneca de vidro",
      "Balão personalizado"
    ],
    informacoes: [
      "Para adicionar foto polaroid, apenas R$5,00 reais a unidade.",
      "Para adicionar porta retrato consulte valores."
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "polaroid", rotulo: "Foto polaroid extra", preco: 5, max: 10 }]
    },
    enviarFotos: true
  },
  {
    id: "p018",
    nome: "Cesta de café da manhã na bandeja pinnus P",
    categorias: ["cafe-da-manha"],
    preco: 219.9,
    imagens: [{ src: "assets/img/produtos/018/1.jpg", w: 590, h: 1280 }],
    itens: [
      "Cesta pinnus",
      "Suco de uva",
      "Cappuccino",
      "Chocolate",
      "Cartão personalizado",
      "2 Fotos polaroid",
      "3 tipos de quitandas variadas",
      "Balão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p019",
    nome: "Box maternidade",
    categorias: ["maternidade"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/019/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/019/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada redonda M",
      "Pelúcia",
      "Cartão personalizado no papel fotográfico",
      "Arranjo de flores",
      "Balão bubble",
      "Personalização balão a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p020",
    nome: "Cesta de café da manhã /tarde romântica",
    categorias: ["cafe-da-manha", "romanticos"],
    preco: 374.9,
    imagens: [
      { src: "assets/img/produtos/020/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/020/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/020/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de papel com fita de cetim",
      "Personalização caixa a escolha",
      "Suco de laranja natural",
      "Iorgurte",
      "Bolo",
      "5 vasilhas com quitandas variadas",
      "Sashê café",
      "Sashê cappuccino",
      "Palito de queijo",
      "Cartão personalizado",
      "1 Foto polaroid G",
      "Balão modelo coração c/personalização a escolha"
    ],
    informacoes: ["Croissant (conferir disponibilidade)"],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p021",
    nome: "Cesta pinnus G café da manhã",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 229.9,
    imagens: [
      { src: "assets/img/produtos/021/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/021/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/021/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/021/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Bandeja pinnus",
      "Balão personalizado",
      "Suco uva",
      "4 tipos de quitandas",
      "Sashê cappuccino",
      "Cookie",
      "Xícara",
      "Chocolate Ferrero rocher",
      "2 Fotos polaroid",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p022",
    nome: "Box Premium c/foto",
    categorias: ["personalizados"],
    preco: 234.9,
    precoOriginal: 265,
    imagens: [
      { src: "assets/img/produtos/022/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/022/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/022/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/022/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/022/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/022/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Personalização (nome )na caixa incluso",
      "Energético",
      "Petisco",
      "Amendoim",
      "Algo para beber 375 ml",
      "Copo de vidro grande",
      "Chocolate bis",
      "1 Foto polaroid G",
      "Cartão personalizado"
    ],
    informacoes: [
      "Caixa cartonada com alças de couro (consulte cores disponíveis)",
      "Balão com nome ou frase personalizado (consulte cores disponíveis)"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "corCaixa", rotulo: "Cor preferida da caixa", tipo: "texto", dica: "Consulte as cores disponíveis" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p023",
    nome: "Caixa envelope c/balão e flores",
    categorias: ["canecas"],
    preco: 164.9,
    imagens: [
      { src: "assets/img/produtos/023/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/023/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/023/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope c/fita de cetim",
      "Biscoitos amanteigados",
      "Sashê café",
      "Chocolate",
      "Flores artificial",
      "Caneca de cerâmica",
      "Balão com personalização (nome ou frase a escolha )",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p024",
    nome: "Box c/ pelúcia e balão bubble",
    categorias: ["personalizados"],
    preco: 229.9,
    imagens: [
      { src: "assets/img/produtos/024/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/024/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/024/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/024/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/024/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização a escolha",
      "Pelúcia",
      "Caixa de chocolate Ferrero rocher c/4 bombons",
      "Cartão personalizado",
      "Tirinha com 3 fotos polaroid",
      "Balão bubble com balões dentro e personalização a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p025",
    nome: "Cachepô c/kit caneca e calculadora e caneta",
    categorias: ["canecas"],
    preco: 140,
    precoOriginal: 174.9,
    imagens: [
      { src: "assets/img/produtos/025/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/025/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/025/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com laço",
      "Caneca de cerâmica",
      "Kit caneta e calculadora",
      "Ferrero rocher c/3 bombom",
      "Sashê café",
      "Balão com personalização a escolha"
    ],
    personalizacao: { campos: [{ id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }] }
  },
  {
    id: "p026",
    nome: "Cesta romântica c/foto",
    categorias: ["romanticos", "canecas"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/026/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/026/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/026/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/026/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Pelúcia G",
      "Balão personalizado (personalização a escolha )",
      "Xícara romântica",
      "Cartão personalizado",
      "1 Foto polaroid",
      "Chocolate Ferrero rocher com 3 bombons"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p027",
    nome: "Kit love flix",
    categorias: ["romanticos"],
    preco: 229.9,
    imagens: [
      { src: "assets/img/produtos/027/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/027/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/027/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/027/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com tampa solta",
      "Arte love flix",
      "Personalização caixa",
      "Batata",
      "Energético grande extra power",
      "Salaminho",
      "2 chocolates kit kat",
      "Nutella mini",
      "Coca cola",
      "Cartão personalizado"
    ],
    informacoes: [
      "A foto pode mostrar itens extras escolhidos por outro cliente (Balão personalizado coração R$34,00 e pelúcia flork R$34,90)."
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [
        { id: "balaoCoracao", rotulo: "Balão personalizado coração", preco: 34, max: 1 },
        { id: "peluciaFlork", rotulo: "Pelúcia Flork", preco: 34.9, max: 1 }
      ]
    }
  },
  {
    id: "p028",
    nome: "Caixa revelação de gravidez Papai",
    categorias: ["revelacao-gravidez"],
    preco: 124.9,
    imagens: [
      { src: "assets/img/produtos/028/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/028/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/028/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/028/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/028/5.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa cartonada redonda", "Sapatinho de crochê", "Cartão personalizado", "Personalização a escolha"],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p029",
    nome: "Box maternidade c/pelucia",
    categorias: ["maternidade"],
    preco: 229.9,
    imagens: [
      { src: "assets/img/produtos/029/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/029/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/029/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/029/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/029/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Foto polaroid G",
      "Boneca Matteo e se for menino pelúcia masculina",
      "Balão encapsulado na cor que a cliente escolher",
      "Itens de higiene pessoal para o bebê",
      "Sabonete,pomada bepantol,caixa de cotonete",
      "Cartão personalizado",
      "Frase ou nome personalizado a escolha no balão"
    ],
    personalizacao: {
      variacoes: [{ id: "pelucia", rotulo: "Pelúcia", opcoes: ["Boneca Matteo (menina)", "Pelúcia masculina (menino)"] }],
      campos: [
        { id: "corBalao", rotulo: "Cor do balão", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p030",
    nome: "Cesta de café da manhã /tarde",
    categorias: ["cafe-da-manha"],
    preco: 198.9,
    imagens: [
      { src: "assets/img/produtos/030/1.jpg", w: 720, h: 827 },
      { src: "assets/img/produtos/030/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/030/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/030/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/030/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/030/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização",
      "Balão personalizado",
      "Suco",
      "Bolo",
      "Quitandas variadas (padaria padá)",
      "Bolinho Bauducco",
      "Sashê café",
      "Cartão personalizado"
    ],
    informacoes: ["A foto pode mostrar itens extras escolhidos por outro cliente (Cartão personalizado e foto polaroid.)."],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p031",
    nome: "Caixa c/varal de fotos",
    categorias: ["romanticos"],
    preco: 159.9,
    imagens: [
      { src: "assets/img/produtos/031/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/031/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/031/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/031/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada c/fita de cetim a escolha",
      "Personalização te amo ou outra a escolha",
      "Varal com 2 fotos polaroid papel fotográfico",
      "1 Caixa de bombom de chocolates",
      "1 Chocolate kit kat",
      "Cartão personalizado c/mini prendedor",
      "Personalização caixa nome"
    ],
    personalizacao: {
      campos: [
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p032",
    nome: "Cesta de café da manhã na bandeja pinnus",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 269.9,
    imagens: [
      { src: "assets/img/produtos/032/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/032/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Balão com personalização a escolha",
      "Cesta de mdf pinnus",
      "Sashe café",
      "Sashê cappuccino",
      "Palito de queijo",
      "Bolo grande",
      "3 tipos de Quitandas frescas e do dia da padaria padá",
      "Caneca vidro",
      "Bolinho Bauducco"
    ],
    personalizacao: { campos: [{ id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }] }
  },
  {
    id: "p033",
    nome: "Presente melhor Pai do Mundo",
    categorias: ["para-eles", "canecas"],
    preco: 174.9,
    precoOriginal: 185,
    imagens: [
      { src: "assets/img/produtos/033/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/033/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/033/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/033/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/033/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/033/6.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/033/7.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada Com personalização",
      "Energético red bull",
      "1 algo para beber",
      "Caneca especial Pais",
      "Amendoim",
      "Cartão personalizado",
      "Tirinha com 3 fotos polaroid"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p034",
    nome: "Box legendários",
    categorias: ["legendarios", "para-eles"],
    preco: 229.9,
    imagens: [
      { src: "assets/img/produtos/034/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/034/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/034/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/034/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/034/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/034/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças",
      "Personalização nome de quem vai receber e logo legendários na caixa",
      "Energético",
      "Doritos",
      "3 Barra de chocolates",
      "2 pacote de amendoim",
      "Cartão personalizado",
      "Balão bubble com personalização nome e frase a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p035",
    nome: "Box Flamengo",
    categorias: ["para-eles"],
    preco: 189.9,
    imagens: [
      { src: "assets/img/produtos/035/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/035/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada redonda",
      "Balão de time",
      "Copo Stanley",
      "Caixa de raffaello 100 gramas",
      "Doritos",
      "Petisco",
      "Coca cola"
    ]
  },
  {
    id: "p036",
    nome: "Cachepô + Balão bubble e pelúcia",
    categorias: ["personalizados"],
    preco: 189.9,
    imagens: [
      { src: "assets/img/produtos/036/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/036/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/036/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com nome personalizado",
      "Balão bubble",
      "Personalização no balão nome ou frase a escolha",
      "2 pacote de finis ou chocolates"
    ],
    informacoes: ["Pelúcia Metteo ou outra disponível (conferir disponíveis)"],
    personalizacao: {
      variacoes: [{ id: "doces", rotulo: "Doces (2 pacotes)", opcoes: ["Finis", "Chocolates"] }],
      substituicoes: [
        {
          id: "pelucia",
          item: "Pelúcia Matteo",
          opcoes: ["Pelúcia Matteo", "Outra pelúcia disponível (a confirmar)"]
        }
      ],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    }
  },
  {
    id: "p037",
    nome: "Cesta de Natal Papai noel",
    categorias: ["natal"],
    preco: 124.9,
    imagens: [
      { src: "assets/img/produtos/037/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/037/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/037/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope de natal e fita de cetim",
      "Lata de metal de Natal",
      "Batata Pringles",
      "Panetone pequeno",
      "Pacote de cookie",
      "Cartão personalizado"
    ],
    atacado: { minimo: 4, preco: 120 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p038",
    nome: "Cesta de Natal c/panetone G",
    categorias: ["natal"],
    preco: 224.9,
    imagens: [{ src: "assets/img/produtos/038/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa de Natal c/fita de Natal",
      "Caixa de panetone trufado G",
      "Caixa de bombom Nestlé",
      "Cartão personalizado de Natal c/mini prendedor no papel fotográfico",
      "Algo para beber"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p039",
    nome: "Cesta na caixa envelope",
    categorias: ["personalizados"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/039/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/039/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope",
      "Copo térmico",
      "Batata",
      "Stella algo para beber",
      "Cartão personalizado",
      "1 Chocolate bis",
      "Abridor",
      "Balão",
      "Personalização"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p040",
    nome: "Cesta de palha café da manhã",
    categorias: ["cafe-da-manha"],
    preco: 189.9,
    imagens: [
      { src: "assets/img/produtos/040/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/040/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/040/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/040/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/040/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cesta de palha",
      "Balão personalizado (Personalização a escolha)",
      "Suco ou cappucino",
      "2 Vasilhas variadas de quitandas da padaria padá",
      "Biscoitos amanteigados",
      "Chocolate",
      "Cartão Personalizado no papel fotográfico",
      "2 Fotos polaroid",
      "Cappuccino Sashê"
    ],
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Suco", "Cappuccino"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p041",
    nome: "Box formatura",
    categorias: ["formatura"],
    preco: 144.9,
    imagens: [
      { src: "assets/img/produtos/041/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/041/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/041/3.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa cartonada com personalização nome", "Balão com personalização", "Cartão personalizado", "Finis"],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p042",
    nome: "Natal corporativo2026",
    categorias: ["natal"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/042/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/042/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/042/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/042/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/042/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/042/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope Natal",
      "Mini panetone Bauducco",
      "Caixa de ferrero rocher com 4 bombom",
      "Reservado ou suco",
      "Lata natalina de metal com amendoim",
      "Cartão personalizado Natal",
      "Saco salofane e laço"
    ],
    atacado: { minimo: 5, preco: 175 },
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Reservado", "Suco"] }],
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p043",
    nome: "Cesta eu te amo",
    categorias: ["romanticos"],
    preco: 144.9,
    imagens: [
      { src: "assets/img/produtos/043/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/043/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope romântica",
      "Balão personalizado",
      "Chaveiro flork",
      "Caixa de chocolate raffaello 100 gramas",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p044",
    nome: "Cesta natalina",
    categorias: ["natal"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/044/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/044/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/044/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com fita de Natal e enfeite",
      "Suco de uva integral",
      "Panetone mini",
      "Cookie",
      "Biscoitos Bauducco de Natal",
      "Balão personalizado",
      "Cartão personalizado"
    ],
    atacado: { minimo: 5, preco: 144.9 },
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p045",
    nome: "Mimo Ferrero rocher",
    categorias: ["mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/045/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/045/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/045/3.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa Ferrero rocher 100 gramas", "Balão personalizado", "Cartão personalizado", "Saco salofane e laço"],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p046",
    nome: "Cesta de café da manhã /tarde c/ balão bubble e foto",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 279.9,
    imagens: [
      { src: "assets/img/produtos/046/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/046/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/046/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/046/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de papel com fita de cetim",
      "Balão bubble",
      "Personalização nome ou frase a escolha",
      "1 foto polaroid g",
      "Bolo de cenoura",
      "Sashê cappuccino",
      "Suco",
      "Ferrero rocher",
      "Pão de mel",
      "Palito de queijo",
      "4 opções de quitandas variadas (em 3 vasilhas )",
      "Caneca de cerâmica lisa"
    ],
    personalizacao: { campos: [{ id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }] },
    enviarFotos: true
  },
  {
    id: "p047",
    nome: "Cesta c/porta retrato",
    categorias: ["canecas"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/047/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/047/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/047/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/047/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/047/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa g",
      "Porta retrato pai",
      "Energético",
      "Kit caneta e calculadora",
      "Chocolate Ferrero rocher com 3 bombons",
      "Caneca especial dia dos pais",
      "Balão dia dos pais",
      "Abridor de cerveja"
    ],
    enviarFotos: true
  },
  {
    id: "p048",
    nome: "Caixa revelação de gravidez",
    categorias: ["revelacao-gravidez"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/048/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/048/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/048/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/048/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca ou marrom",
      "Body Papai estou chegando",
      "Sapatinho",
      "Ursinho",
      "Ferrero rocher com 3 bombons",
      "Arte na tampa",
      "Cartão personalizado"
    ],
    personalizacao: {
      variacoes: [{ id: "corCaixa", rotulo: "Cor da caixa de MDF", opcoes: ["Branca", "Marrom"] }],
      campos: [
        { id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p049",
    nome: "Kit especial Premium",
    categorias: ["para-eles"],
    preco: 299.9,
    precoOriginal: 400,
    imagens: [
      { src: "assets/img/produtos/049/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/6.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/7.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/049/8.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças de couro",
      "Balão personalizado",
      "Cartão personalizado especial dia dos pais no papel fotográfico c/mini prendedor",
      "Cinto",
      "Carteira",
      "Abridor de cerveja com ímã",
      "Energético extra power",
      "2 H",
      "Petiscos",
      "1 Chocolate kit kat e 1 Bis",
      "Copo térmico personalizado",
      "Chaveiro especial dia dos Pais"
    ],
    informacoes: ["Se quiser com saco salofane e laço colocamos."],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "copo", rotulo: "Nome no copo", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "celofane", rotulo: "Embalar com saco celofane e laço", preco: 0, max: 1 }]
    },
    enviarFotos: true
  },
  {
    id: "p050",
    nome: "Cesta c/ balão bubble",
    categorias: ["canecas"],
    preco: 294.9,
    imagens: [{ src: "assets/img/produtos/050/1.jpg", w: 720, h: 960 }],
    itens: [
      "Salaminho",
      "Caixa cartonada g com fita de cetim",
      "Cartão personalizado",
      "Personalização caixa a escolha",
      "Amendoim",
      "Ferrero rocher com 3 bombons",
      "Caneca de vidro",
      "Batata sensação",
      "3 algo para beber",
      "Balão bubble com balões dentro",
      "Personalização a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p051",
    nome: "Box masculina",
    categorias: ["para-eles"],
    preco: 234.9,
    imagens: [
      { src: "assets/img/produtos/051/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/051/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/051/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização (nome ou frase a escolha )",
      "Batatinha",
      "Amendoim",
      "Chocolate bis",
      "Copo de vidro",
      "Algo para beber",
      "Energético red bull",
      "Cartão personalizado no",
      "Papel fotográfico c/mini prendedor"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p052",
    nome: "Mimo de natal",
    categorias: ["natal", "canecas", "mimos"],
    preco: 74.9,
    imagens: [
      { src: "assets/img/produtos/052/1.jpg", w: 720, h: 1280 },
      { src: "assets/img/produtos/052/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/052/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caneca de cerâmica de Natal",
      "Panetone Bauducco",
      "Cartão personalizado papel fotográfico c/mini prendedor",
      "Saco salofane e fita de cetim"
    ],
    atacado: { minimo: 6, preco: 70 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p053",
    nome: "Mimo te amo!",
    categorias: ["romanticos", "mimos"],
    preco: 115,
    imagens: [{ src: "assets/img/produtos/053/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa cartonada c/fita de cetim",
      "Personalização (nome,frase a escolha )",
      "4 Fotos polaroid no papel fotográfico",
      "Ursinho",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p054",
    nome: "Cesta de café da manhã/tarde c/xicara",
    categorias: ["cafe-da-manha", "romanticos", "canecas"],
    preco: 210,
    imagens: [
      { src: "assets/img/produtos/054/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/054/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/054/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/054/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/054/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Balão personalizado",
      "Cartão personalizado",
      "Caixa cartonada com personalização",
      "Xícara amor",
      "1 Foto polaroid G",
      "2 vasilhas de quitandas variadas",
      "Suco",
      "Bolo",
      "Sashê cappuccino"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p055",
    nome: "Box maternidade Augusto",
    categorias: ["maternidade"],
    preco: 214.9,
    imagens: [
      { src: "assets/img/produtos/055/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/055/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/055/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/055/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Balão encapsulado com personalização",
      "Caixa cartonada M com personalização a escolha",
      "Pelúcia",
      "Sabonete granado",
      "Caixa de cotonetes",
      "Pomada bepantol",
      "2 Fotos polaroid",
      "Cartão personalizado",
      "Lenço umedecido"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p056",
    nome: "Box c/ alças",
    categorias: ["personalizados"],
    preco: 164.9,
    precoOriginal: 190,
    imagens: [
      { src: "assets/img/produtos/056/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/056/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/056/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/056/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças de couro",
      "Personalização caixa",
      "Cartão personalizado no papel fotográfico c/mini prendedor",
      "Petisco",
      "Amendoim",
      "2 Chocolate bis",
      "2 Sol ou suco /refrigerante/energetico",
      "Abridor com ímã",
      "Batata",
      "Saco salofane e laço para transportar"
    ],
    personalizacao: {
      variacoes: [{ id: "bebidas", rotulo: "Bebidas (2 unidades)", opcoes: ["Sol", "Suco", "Refrigerante", "Energético"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p057",
    nome: "Mimo romântico",
    categorias: ["romanticos", "mimos"],
    preco: 98.9,
    imagens: [
      { src: "assets/img/produtos/057/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/057/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/057/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/057/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope love you",
      "Petisco",
      "Amendoim",
      "Energético ou suco",
      "1 Foto polaroid G c/legenda",
      "Cartão personalizado"
    ],
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Energético", "Suco"] }],
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p058",
    nome: "Kit timão",
    categorias: ["para-eles"],
    preco: 235,
    precoOriginal: 300,
    imagens: [
      { src: "assets/img/produtos/058/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/058/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "Balão metalizado do time escolhido",
      "Doritos ou batata",
      "Copo",
      "Cartão especial Pais",
      "1 Chocolate bis",
      "Algo para beber Jack 375 ml"
    ],
    personalizacao: {
      variacoes: [{ id: "salgadinho", rotulo: "Salgadinho", opcoes: ["Doritos", "Batata"] }],
      campos: [
        { id: "time", rotulo: "Time do coração", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p059",
    nome: "Box com balão bubble masculina",
    categorias: ["para-eles"],
    preco: 189.9,
    imagens: [
      { src: "assets/img/produtos/059/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/059/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/059/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização a escolha",
      "Fita de cetim e cor do balão a escolha",
      "Balão bubble com balões dentro",
      "Personalização balão a escolha",
      "Nutella mini",
      "Bolacha ou amendoim",
      "Cartão personalizado",
      "Copo personalizado"
    ],
    personalizacao: {
      variacoes: [{ id: "petisco", rotulo: "Petisco", opcoes: ["Bolacha", "Amendoim"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "corBalao", rotulo: "Cor do balão", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "copo", rotulo: "Nome no copo", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p060",
    nome: "Porta retrato em madeira pinus",
    categorias: ["mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/060/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/060/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/060/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/060/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/060/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/060/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Porta retrato em madeira de pinus para •foto na medida 10x15",
      "Texto a escolha",
      "Foto 10x 15 no papel fotográfico"
    ],
    atacado: { minimo: 4, preco: 85 },
    personalizacao: { campos: [{ id: "texto", rotulo: "Texto do porta-retrato", tipo: "texto", dica: "" }] },
    enviarFotos: true
  },
  {
    id: "p061",
    nome: "Caixa revelação de gravidez",
    categorias: ["revelacao-gravidez"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/061/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/061/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca",
      "Sapatinho de crochê",
      "Luva de crochê",
      "Toquinha de crochê",
      "Personalização a escolha nome ou frase"
    ],
    personalizacao: { campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }] }
  },
  {
    id: "p062",
    nome: "Cesta legendários",
    categorias: ["legendarios", "para-eles"],
    preco: 210,
    imagens: [
      { src: "assets/img/produtos/062/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/062/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/062/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/062/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "2 cachepô com logo legendários",
      "Balão bubble com personalização legendários",
      "Batata",
      "Fanta",
      "Energético red bull",
      "3 Chocolates Trento",
      "MM",
      "2 Barra de chocolate",
      "Todos os itens na cor laranja"
    ]
  },
  {
    id: "p063",
    nome: "Box formatura infantil",
    categorias: ["formatura", "kids"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/063/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/063/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/063/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/063/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/063/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "Ursinho",
      "Ferrero rocher c/3 bombom",
      "Cartão personalizado",
      "Tirinha com 3 fotos polaroid",
      "Balão personalizado",
      "Caixa cartonada personalizada"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p064",
    nome: "Mimo de Natal",
    categorias: ["natal", "canecas", "mimos"],
    preco: 84.9,
    imagens: [
      { src: "assets/img/produtos/064/1.jpg", w: 720, h: 720 },
      { src: "assets/img/produtos/064/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Caneca de Natal papai noel", "2 cookie", "Cartão personalizado de Natal"],
    atacado: { minimo: 3, preco: 80 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p065",
    nome: "Cesta de chocolate",
    categorias: ["romanticos", "canecas"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/065/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/065/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/065/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/065/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de papel",
      "Personalização nome ou frase a escolha",
      "Cartão personalizado c/mini prendedor",
      "Xícara romântica",
      "7 Chocolates",
      "Balão modelo coração",
      "Personalização nome ou frase balão"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p066",
    nome: "Box luxo",
    categorias: ["para-eles"],
    preco: 244.9,
    imagens: [
      { src: "assets/img/produtos/066/1.jpg", w: 720, h: 1164 },
      { src: "assets/img/produtos/066/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/066/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/066/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/066/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/066/6.jpg", w: 720, h: 957 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Chocolate Ferrero rocher",
      "Batata",
      "Energético red bull ou extra power",
      "Cartão Personalizado",
      "Personalização a escolha caixa",
      "Algo para beber 375 ml J D"
    ],
    informacoes: ["Para adicionar foto polaroid apenas R$5,00 a unidade."],
    personalizacao: {
      variacoes: [{ id: "energetico", rotulo: "Energético", opcoes: ["Red Bull", "Extra Power"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "polaroid", rotulo: "Foto polaroid extra", preco: 5, max: 10 }]
    },
    enviarFotos: true
  },
  {
    id: "p067",
    nome: "Box afetiva P",
    categorias: ["romanticos", "canecas"],
    preco: 164.9,
    imagens: [
      { src: "assets/img/produtos/067/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/067/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/067/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Balão personalizado modelo coração ou estrela",
      "Personalização balão a escolha",
      "Cartão personalizado",
      "Caixa com ferrero rocher c/4 bombons",
      "Ursinho",
      "Tirinha com 3 fotos polaroid",
      "Caneca"
    ],
    personalizacao: {
      variacoes: [{ id: "modeloBalao", rotulo: "Modelo do balão", opcoes: ["Coração", "Estrela"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p068",
    nome: "Mimo caixa envelope",
    categorias: ["mimos"],
    preco: 99.9,
    imagens: [
      { src: "assets/img/produtos/068/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/068/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/068/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope dia dos Pais",
      "Petisco",
      "Energético ou suco",
      "Amendoim",
      "Cartão personalizado",
      "Chaveiro dia dos Pais",
      "Saco salofane e laço"
    ],
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Energético", "Suco"] }],
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p069",
    nome: "Box P c/balão e pelúcia",
    categorias: ["personalizados"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/069/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/069/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/069/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Balão bubble com balões dentro",
      "Personalização a escolha balão",
      "Pelúcia feminina ou masculina",
      "Sabonete",
      "Lenço umedecido",
      "Cartão personalizado"
    ],
    personalizacao: {
      variacoes: [{ id: "pelucia", rotulo: "Pelúcia", opcoes: ["Feminina", "Masculina"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p070",
    nome: "Cesta feliz aniversário amiga",
    categorias: ["romanticos", "para-elas"],
    preco: 174.9,
    imagens: [{ src: "assets/img/produtos/070/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa envelope",
      "Balão personalizado",
      "Ursinho",
      "Caixa Ferrero rocher com 8 bombons",
      "1 Foto polaroid G",
      "Cartão personalizado",
      "Personalização balão a escolha",
      "Nome personalizado na caixa"
    ],
    informacoes: ["A foto pode mostrar itens extras escolhidos por outro cliente (Foto polaroid P de R$4.50)."],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "polaroidP", rotulo: "Foto polaroid P extra", preco: 4.5, max: 10 }]
    },
    enviarFotos: true
  },
  {
    id: "p071",
    nome: "Mimo natalino P",
    categorias: ["natal", "mimos"],
    preco: 45,
    imagens: [
      { src: "assets/img/produtos/071/1.jpg", w: 720, h: 1280 },
      { src: "assets/img/produtos/071/2.jpg", w: 720, h: 900 },
      { src: "assets/img/produtos/071/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/071/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/071/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Sacola de Natal",
      "Cartão personalizado de Natal no papel fotográfico c/mini prendedor",
      "Um delicioso panetone"
    ],
    atacado: { minimo: 6, preco: 40 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p072",
    nome: "Cesta kids c/pelúcia",
    categorias: ["kids"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/072/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/072/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "Personalização a escolha",
      "Pelúcia",
      "Finis",
      "3 Chocolates",
      "Cartão personalizado",
      "Balão metalizado personagem"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p073",
    nome: "Box apaixonante",
    categorias: ["romanticos"],
    preco: 174.9,
    imagens: [
      { src: "assets/img/produtos/073/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/073/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada M",
      "Cartão personalizado",
      "Foto polaroid G",
      "Tirinha com 3 fotos",
      "2 Chocolate raffaello",
      "1 Chocolate Ferrero rocher",
      "Energético extra power",
      "Amendoim"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p074",
    nome: "Cesta love",
    categorias: ["romanticos"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/074/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/074/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/074/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/074/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/074/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope",
      "Pelúcia flork",
      "1 Foto g polaroid",
      "Toalha de rosto romântica y love you",
      "Cartão personalizado",
      "Caixa de chocolate Ferrero rocher c/8 bombons"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p075",
    nome: "Café da manhã na box",
    categorias: ["cafe-da-manha"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/075/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/075/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com nome personalizado a escolha",
      "Suco de uva",
      "Quitandas de padaria frescas e do dia",
      "Balão bubble com personalização a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    }
  },
  {
    id: "p076",
    nome: "Cesta de café da manhã na bandeja cartonada de alças",
    categorias: ["cafe-da-manha"],
    preco: 279.9,
    imagens: [
      { src: "assets/img/produtos/076/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/076/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças de couro",
      "Personalização com alças de couro",
      "Cartão personalizado",
      "Balão personalizado",
      "3 fotos polaroid",
      "4 tipos de quitandas variadas",
      "Bolo",
      "Suco",
      "Urso"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p077",
    nome: "Cesta de mdf de time",
    categorias: ["para-eles"],
    preco: 159.9,
    imagens: [
      { src: "assets/img/produtos/077/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/077/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cesta de mdf com alças de couro",
      "4 Skol",
      "Batatinha",
      "Amendoim",
      "Petisco",
      "Logo do time escolhido e cor da fita de cetim",
      "Cartão personalizado",
      "Saco salofane e laço"
    ],
    personalizacao: {
      campos: [
        { id: "time", rotulo: "Time do coração", tipo: "texto", dica: "" },
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p078",
    nome: "Cesta maternidade c/Foto",
    categorias: ["maternidade"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/078/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/078/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/078/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/078/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Balão encapsulado",
      "Personalização a escolha balão",
      "Caixa de cotonetes",
      "Cartão personalizado",
      "Creme assadura bepantol",
      "Sabonete granado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p079",
    nome: "Box luxo c/balão",
    categorias: ["personalizados"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/079/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/079/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim a escolha",
      "Personalização a escolha",
      "Suco",
      "Batata",
      "3 Chocolates ouro branco ou sonho",
      "De valsa",
      "2 kit kat",
      "2 bis",
      "Cartão",
      "Personalização",
      "Tirinha com 3 fotos polaroid"
    ],
    personalizacao: {
      variacoes: [{ id: "chocolates", rotulo: "Chocolates (3 unidades)", opcoes: ["Ouro Branco", "Sonho de Valsa"] }],
      campos: [
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p080",
    nome: "Cesta pinnus",
    categorias: ["natal", "canecas"],
    preco: 189.9,
    precoOriginal: 215,
    imagens: [
      { src: "assets/img/produtos/080/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/080/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/080/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cesta pinnus",
      "Lata de biscoitos",
      "Caneca de Natal",
      "Sashê cappuccino",
      "Petisco",
      "Geleia mini",
      "Cartão de Natal"
    ],
    atacado: { minimo: 5, preco: 180 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p081",
    nome: "Caixa com varal de fotos",
    categorias: ["personalizados"],
    preco: 189.9,
    imagens: [
      { src: "assets/img/produtos/081/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/081/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/081/3.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa cartonada com varal de fotos", "Placa Spotify", "Personalização a escolha", "2 Chocolates kit kat"],
    personalizacao: {
      campos: [
        { id: "spotify", rotulo: "Música para a placa (nome e artista)", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p082",
    nome: "Cesta natalina",
    categorias: ["natal", "canecas"],
    preco: 164.9,
    imagens: [
      { src: "assets/img/produtos/082/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/082/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/082/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com tag de acrílico estrela",
      "Amendoim",
      "Coca cola",
      "Caneca de cerâmica natalina",
      "Batata Pringles",
      "Cartão personalizado"
    ],
    informacoes: ["Obs : Pressente vai embalado com saco salofane e laço."],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p083",
    nome: "Cesta c/ balão personalizado",
    categorias: ["personalizados"],
    preco: 144.9,
    imagens: [
      { src: "assets/img/produtos/083/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/083/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/083/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa com personalização (nome,frase a escolha )",
      "Balão personalizado (nome e frase a escolha )",
      "Cartão personalizado",
      "Escolha o conteúdo de dentro da cesta conforme as fotos do catálogo."
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        {
          id: "conteudo",
          rotulo: "Conteúdo da cesta",
          tipo: "area",
          dica: "Escolha os itens conforme as fotos do catálogo"
        },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p084",
    nome: "Box c/balão e fotos",
    categorias: ["personalizados"],
    preco: 179.9,
    imagens: [{ src: "assets/img/produtos/084/1.jpg", w: 720, h: 964 }],
    itens: [
      "Caixa cartonada com fita de cetim a escolha",
      "Balão Personalizado",
      "Tirinha com 3 fotos polaroid",
      "Chocolate ouro branco e raffaello",
      "Cartão personalizado",
      "Amendoim",
      "Algo para beber"
    ],
    personalizacao: {
      campos: [
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p085",
    nome: "Foto polaroid G",
    categorias: ["mimos"],
    preco: 5,
    imagens: [{ src: "assets/img/produtos/085/1.jpg", w: 720, h: 960 }],
    itens: ["Papel fotográfico", "Mini prendedor", "Papel alto adesivo"],
    informacoes: ["Para adicionar legenda apenas R$1,00 real."],
    personalizacao: { adicionais: [{ id: "legenda", rotulo: "Legenda na foto", preco: 1, max: 1 }] },
    enviarFotos: true
  },
  {
    id: "p086",
    nome: "Box formando (a)",
    categorias: ["formatura", "para-elas"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/086/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/086/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/086/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças",
      "Personalização nome caixa",
      "Balão com personalização a escolha",
      "Girassol ou outra flor disponível",
      "Energético",
      "8 chocolates",
      "Foto polaroid g"
    ],
    personalizacao: {
      substituicoes: [{ id: "flor", item: "Girassol", opcoes: ["Girassol", "Outra flor disponível (a confirmar)"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p087",
    nome: "Cesta Premium feliz natal",
    categorias: ["natal"],
    preco: 284.9,
    imagens: [{ src: "assets/img/produtos/087/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa feliz natal",
      "Tag acrílico estrela",
      "Taça de cristal",
      "Potiche de cristal 12 cm, com castanhas",
      "Algo para beber",
      "Lata com biscoitos natalinos",
      "Caixa de chocolate",
      "Cartão personalizado de Natal"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p088",
    nome: "Caixa revelação de gravidez",
    categorias: ["revelacao-gravidez"],
    preco: 169.9,
    imagens: [
      { src: "assets/img/produtos/088/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/088/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/088/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/088/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/088/5.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa de mdf na cor branca com fita de cetim", "Sapatinho de crochê", "Bory", "Arte na tampa"],
    personalizacao: { campos: [{ id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }] }
  },
  {
    id: "p089",
    nome: "Caixa da saudade",
    categorias: ["personalizados"],
    preco: 139.9,
    imagens: [
      { src: "assets/img/produtos/089/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/089/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/089/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/089/4.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa cartonada com 2 personalização e fita de cetim", "Varal com 3 fotos polaroid", "5 fotos polaroid P"],
    personalizacao: { campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }] },
    enviarFotos: true
  },
  {
    id: "p090",
    nome: "Cesta de café da manhã especial mãe",
    categorias: ["cafe-da-manha", "para-elas", "canecas"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/090/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/090/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/090/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/090/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/090/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/090/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Nutella",
      "Suco de uva",
      "Torradas",
      "Chaveiro de acrílico modelo coração mãe",
      "Cartão personalizado",
      "Bolinho Bauducco",
      "Caneca de vidro",
      "Biscoitos amanteigados",
      "Caixa especial mãe"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p091",
    nome: "Box Verdão G",
    categorias: ["para-eles"],
    preco: 214.9,
    imagens: [
      { src: "assets/img/produtos/091/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/091/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada G com fita de cetim",
      "Balão de time",
      "Amendoim",
      "2 Algo para beber verde",
      "Caixa de ferrero rocher com 8 bombons",
      "Copo térmico",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p092",
    nome: "Mimo girassol",
    categorias: ["para-elas", "canecas", "mimos"],
    preco: 164.9,
    imagens: [
      { src: "assets/img/produtos/092/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/6.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/7.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/8.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/092/9.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf com fita de cetim",
      "Caneca personalizada",
      "Girassol permanente",
      "Cartão personalizado",
      "2 Chocolates ouro branco",
      "Cappuccino gelado"
    ],
    personalizacao: {
      campos: [
        { id: "caneca", rotulo: "Nome ou frase na caneca", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p093",
    nome: "Caixa revelação para titia e titio",
    categorias: ["revelacao-gravidez"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/093/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/093/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/093/3.jpg", w: 720, h: 960 }
    ],
    itens: []
  },
  {
    id: "p094",
    nome: "Lembrancinha de Natal",
    categorias: ["natal", "mimos"],
    preco: 64.9,
    imagens: [
      { src: "assets/img/produtos/094/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/094/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/094/3.jpg", w: 720, h: 960 }
    ],
    itens: ["Cachepô mais fita de cetim", "Tag de Natal", "Panetone mini Bauducco"],
    atacado: { minimo: 5, preco: 59.9 }
  },
  {
    id: "p095",
    nome: "Box maternidade",
    categorias: ["maternidade"],
    preco: 199.9,
    imagens: [{ src: "assets/img/produtos/095/1.jpg", w: 720, h: 960 }],
    itens: [
      "Cachepô branco ou preto",
      "Nome personalizado na caixa",
      "Pelúcia feminina ou masculina",
      "1 Foto polaroid G no papel fotográfico c/mini prendedor",
      "1 cartão personalizado com tema maternidade no papel fotográfico",
      "Pomada bepantol",
      "Sabonete granado",
      "Balão bubble c/balões dentro",
      "Personalização no balão a escolha"
    ],
    informacoes: ["Obs : Se quiser adicionar biscoitos amanteigados,temos por apenas 20 reais."],
    personalizacao: {
      variacoes: [
        { id: "corCachepo", rotulo: "Cor do cachepô", opcoes: ["Branco", "Preto"] },
        { id: "pelucia", rotulo: "Pelúcia", opcoes: ["Feminina", "Masculina"] }
      ],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "biscoitos", rotulo: "Biscoitos amanteigados", preco: 20, max: 1 }]
    },
    enviarFotos: true
  },
  {
    id: "p096",
    nome: "Mini rosa bubble",
    categorias: ["para-elas"],
    preco: 134.9,
    imagens: [{ src: "assets/img/produtos/096/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Cor da fita de cetim a escolha",
      "5 Chocolates sonho de valsa ou ouro branco",
      "Personalização no balão a escolha!",
      "Rosa artificial aveludada",
      "Balão bubble"
    ],
    personalizacao: {
      variacoes: [{ id: "chocolates", rotulo: "Chocolates (5 unidades)", opcoes: ["Sonho de Valsa", "Ouro Branco"] }],
      campos: [
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    }
  },
  {
    id: "p097",
    nome: "Box redonda M c/ balão coração",
    categorias: ["romanticos", "canecas"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/097/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/097/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/097/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/097/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/097/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada redonda tamanho M",
      "Personalização caixa a escolha",
      "Balão modelo coração",
      "Personalização balão a escolha",
      "Fita de cetim a escolha",
      "Chocolate Trento",
      "Chocolate raffaello",
      "Cartão personalizado",
      "Xícara amor",
      "Tirinha com 3 fotos polaroid c/mini prendedor",
      "1 Foto polaroid G no papel fotográfico"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p098",
    nome: "Presente aniversário namoro/casamento",
    categorias: ["romanticos"],
    preco: 159.9,
    imagens: [
      { src: "assets/img/produtos/098/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/098/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada c/fita de cetim",
      "Balão modelo coração c/personalização a escolha",
      "Tirinha com 3 fotos polaroid",
      "Cartão personalizado",
      "Chocolate raffaello",
      "Foto polaroid G",
      "Amendoim"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p099",
    nome: "Cesta de café da manhã /tarde na bandeja de mdf pinus G",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 259.9,
    imagens: [
      { src: "assets/img/produtos/099/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/099/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cesta de mdf pinus G",
      "Xícara",
      "Suco",
      "Cookie",
      "Chocolate Ferrero rocher",
      "Cartão personalizado c/foto",
      "Sashê cappuccino",
      "3 tipo de quitandas variadas nas 3 vasilhas",
      "Biscoitos amanteigados",
      "Bolo",
      "Balão Personalizado",
      "Escolha a cor do balão e da fita de cetim"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "corBalao", rotulo: "Cor do balão", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p100",
    nome: "Box c/balão bubble e fotos",
    categorias: ["personalizados"],
    preco: 239.9,
    imagens: [
      { src: "assets/img/produtos/100/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/100/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/100/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/100/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/100/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Balão bubble com balões dentro",
      "Personalização balão a escolha",
      "Caixa cartonada com personalização a escolha",
      "Fita de cetim com cores a escolha",
      "Pelúcia a escolha",
      "Tirinha com 3 fotos polaroid",
      "Cartão personalizado",
      "Fini",
      "2 Chocolate sonho de valsa ou ouro branco",
      "Nutella mini"
    ],
    personalizacao: {
      variacoes: [{ id: "chocolates", rotulo: "Chocolates (2 unidades)", opcoes: ["Sonho de Valsa", "Ouro Branco"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "pelucia", rotulo: "Pelúcia desejada", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p101",
    nome: "Cesta c/bento cake e pelúcia",
    categorias: ["personalizados"],
    preco: 294.9,
    imagens: [
      { src: "assets/img/produtos/101/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/101/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa com personalização nome",
      "1 Foto polaroid no mini prendedor",
      "3 Fotos polaroid",
      "2 iorgurte",
      "Bolo Bento cake com velinha",
      "Balão bubble com personalização a escolha"
    ],
    informacoes: ["Boneca Matteo (conferir disponibilidade)"],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p102",
    nome: "Caixa revelação para avós",
    categorias: ["revelacao-gravidez"],
    preco: 159.9,
    imagens: [
      { src: "assets/img/produtos/102/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/102/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf branca ou marrom com laço",
      "Naninha",
      "Sapatinho de crochê",
      "Ursinho",
      "Arte na tampa revelando gravidez"
    ],
    personalizacao: {
      variacoes: [{ id: "corCaixa", rotulo: "Cor da caixa de MDF", opcoes: ["Branca", "Marrom"] }],
      campos: [{ id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }]
    }
  },
  {
    id: "p103",
    nome: "Box maternidade aurora",
    categorias: ["maternidade"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/103/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/103/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/103/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/103/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/103/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/103/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Fazemos para menina ou menino",
      "Caixa cartonada com fita de cetim",
      "Personalização (nome ) Caixa",
      "Balão encapsulado c/ personalização a escolha",
      "Sabonete granado",
      "Pomada bepantol",
      "Cartão personalizado",
      "Cotonete para bebê"
    ],
    personalizacao: {
      variacoes: [{ id: "tema", rotulo: "Para", opcoes: ["Menina", "Menino"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p104",
    nome: "Cesta premium love you",
    categorias: ["romanticos", "para-elas"],
    preco: 299.9,
    precoOriginal: 350,
    imagens: [{ src: "assets/img/produtos/104/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa love you",
      "Pelúcia grande",
      "Flor permanente",
      "Taça de cristal",
      "Chocolate raffaello com 3 unidades",
      "Cartão personalizado",
      "Algo para beber"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p105",
    nome: "Mimo na caneca",
    categorias: ["canecas", "mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/105/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/105/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Balão modelo coração",
      "Personalização (nome ou frase balão )",
      "3 chocolates : 1 Ferrero rocher 1 bis 1 ouro branco",
      "Foto polaroid",
      "Saco salofane e laço"
    ],
    informacoes: ["Caneca de cerâmica (conferir cores disponíveis)"],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "corCaneca", rotulo: "Cor preferida da caneca", tipo: "texto", dica: "Consulte as cores disponíveis" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p106",
    nome: "Box c/ balão,Porta retrato,flores",
    categorias: ["personalizados"],
    preco: 274.9,
    imagens: [
      { src: "assets/img/produtos/106/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/106/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/106/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/106/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/106/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização (nome e frase a escolha )",
      "Balão com personalização a escolha",
      "Flores artificiais",
      "Porta retrato c/foto",
      "2 Barra de chocolate cacau show",
      "(Pode escolher o sabor )",
      "Caixa de ferrero rocher com 8 bombons",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "sabor", rotulo: "Sabor das barras Cacau Show", tipo: "texto", dica: "Você pode escolher o sabor" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p107",
    nome: "Presente masculino",
    categorias: ["para-eles"],
    preco: 494.9,
    imagens: [
      { src: "assets/img/produtos/107/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/107/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada tamanho G",
      "Fita de cetim",
      "Personalização nome a escolha",
      "Algo para beber",
      "Caixa de ferrero rocher 100 gramas"
    ],
    personalizacao: { campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }] }
  },
  {
    id: "p108",
    nome: "Presente formatura",
    categorias: ["formatura"],
    preco: 144.9,
    imagens: [{ src: "assets/img/produtos/108/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa cartonada com personalização nome",
      "Balão com personalização a escolha",
      "3 Pacote de finis",
      "Cartão personalizado no papel fotográfico"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p109",
    nome: "Mimo de Natal M c/ferrero rocher e suco",
    categorias: ["natal", "mimos"],
    preco: 105,
    imagens: [
      { src: "assets/img/produtos/109/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/109/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Sacola de Natal",
      "Cartão personalizado no papel fotográfico",
      "Caixa de ferrero rocher com 8 bombons",
      "Suco aurora",
      "Tag Estrela de acrílico no dourado"
    ],
    atacado: { minimo: 5, preco: 95 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p110",
    nome: "Cesta c/ placa Spotify",
    categorias: ["personalizados"],
    preco: 194.9,
    imagens: [{ src: "assets/img/produtos/110/1.jpg", w: 720, h: 960 }],
    itens: [
      "Cachepô",
      "Personalização",
      "Placa Spotify",
      "Caixa de ferrero rocher com 4 bombons",
      "Ursinho",
      "Balão encapsulado personalizado",
      "Escolha a cor da fita de cetim"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "spotify", rotulo: "Música para a placa (nome e artista)", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" }
      ]
    }
  },
  {
    id: "p111",
    nome: "Presente rosa bubble c/Porta joias",
    categorias: ["para-elas"],
    preco: 154.9,
    imagens: [
      { src: "assets/img/produtos/111/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/111/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/111/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/111/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com personalização",
      "Cor da fita de cetim a escolha",
      "Porta joias Personalizado",
      "Cartão personalizado",
      "3 Chocolates",
      "Balão bubble com rosa permanente e Led"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "fita", rotulo: "Cor da fita de cetim", tipo: "texto", dica: "Sujeito à disponibilidade" },
        { id: "portaJoias", rotulo: "Nome no porta-joias", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p112",
    nome: "Mimo romântico",
    categorias: ["romanticos", "mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/112/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/112/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Ferrero rocher com 8 bombons", "Balão personalizado", "Cartão personalizado", "Saco salofane e laço"],
    informacoes: ["A foto pode mostrar itens extras escolhidos por outro cliente (Foto polaroid por apenas + R$5,00)."],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "polaroid", rotulo: "Foto polaroid extra", preco: 5, max: 10 }]
    },
    enviarFotos: true
  },
  {
    id: "p113",
    nome: "Caixa revelação de gravidez M",
    categorias: ["revelacao-gravidez"],
    preco: 190,
    imagens: [
      { src: "assets/img/produtos/113/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/113/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/113/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/113/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf branca com fita de cetim",
      "Sapatinho de crochê",
      "Body anunciando gravidez",
      "Ursinho",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p114",
    nome: "Mimo na caixa M",
    categorias: ["mimos"],
    preco: 110,
    imagens: [
      { src: "assets/img/produtos/114/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/114/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/114/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/114/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada M com fita de cetim",
      "2 foto polaroid com legenda",
      "Suco",
      "Amendoim",
      "2 Chocolate kit kat",
      "Saco salofane e laço"
    ],
    informacoes: ["Para personalizar a caixa apenas R$15,00 reais."],
    personalizacao: {
      campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }],
      adicionais: [{ id: "personalizarCaixa", rotulo: "Personalizar a caixa", preco: 15, max: 1 }]
    },
    enviarFotos: true
  },
  {
    id: "p115",
    nome: "Cesta de café da manhã c/bento cake",
    categorias: ["cafe-da-manha"],
    preco: 359.9,
    imagens: [
      { src: "assets/img/produtos/115/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/115/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/115/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/115/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/115/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/115/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de papel",
      "Personalização (nome ) a escolha",
      "Balão bubble com personalização",
      "Bolo de padaria",
      "Bolo Bento cake c/vela",
      "Suco ou refrigerante",
      "Palito de queijo",
      "3 vasilhas com 3 tipos de quitandas variadas",
      "Cappuccino",
      "Chocolate Trento",
      "Ursinho chaveirinho",
      "Cartão personalizado",
      "1 foto polaroid"
    ],
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Suco", "Refrigerante"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p116",
    nome: "Box c/led + Placa Spotify",
    categorias: ["personalizados"],
    preco: 279.9,
    imagens: [
      { src: "assets/img/produtos/116/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/116/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização a escolha",
      "6 Fotos polaroid g no varal de Led",
      "Cartão personalizado",
      "Placa Spotify",
      "1 Nutella",
      "15 Chocolates"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "spotify", rotulo: "Música para a placa (nome e artista)", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p117",
    nome: "Box masculina",
    categorias: ["para-eles"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/117/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/117/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa com fita de cetim",
      "Personalização a escolha",
      "3 Chocolates bis ou kit kat",
      "1 Energético Extra power",
      "2 Fotos Polaroid g",
      "1 Cartão Personalizado",
      "Balão encapsulado",
      "1 Personalização balão a escolha",
      "Amendoim"
    ],
    informacoes: ["A foto pode mostrar itens extras escolhidos por outro cliente (H.)."],
    personalizacao: {
      variacoes: [{ id: "chocolates", rotulo: "Chocolates (3 unidades)", opcoes: ["Bis", "Kit Kat"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p118",
    nome: "Box Verdão",
    categorias: ["para-eles"],
    preco: 189.9,
    imagens: [{ src: "assets/img/produtos/118/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa cartonada de luxo com fita de cetim e logo verdão",
      "Energético extra power",
      "Pote de amendoim",
      "3 Fotos Polaroid",
      "Cartão personalizado",
      "Abridor com ímã",
      "3 Chocolates bis",
      "Balão com Personalização a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p119",
    nome: "Box c/ balão personalizado",
    categorias: ["personalizados"],
    preco: 159.9,
    imagens: [
      { src: "assets/img/produtos/119/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/119/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/119/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Balão com personalização a escolha",
      "Caixa de ferrero rocher c/4 bombons",
      "Tirinha com 3 fotos polaroid",
      "Cartão personalizado",
      "Caixa cartonada com fita de cetim"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p120",
    nome: "Mimo",
    categorias: ["para-eles", "mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/120/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/120/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/120/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/120/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "Energético red bull ou extra power",
      "2 Chocolate bis",
      "Amendoim",
      "Cartão personalizado",
      "Caixa cartonada com fita de cetim"
    ],
    informacoes: ["Para adicionar foto polaroid 5 a unidade."],
    personalizacao: {
      variacoes: [{ id: "energetico", rotulo: "Energético", opcoes: ["Red Bull", "Extra Power"] }],
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }],
      adicionais: [{ id: "polaroid", rotulo: "Foto polaroid extra", preco: 5, max: 10 }]
    },
    enviarFotos: true
  },
  {
    id: "p121",
    nome: "Cesta café com afeto",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 159.9,
    imagens: [{ src: "assets/img/produtos/121/1.jpg", w: 720, h: 960 }],
    itens: [
      "Balão Personalizado",
      "Caixa envelope",
      "Caneca vidro",
      "Biscoitos amanteigados",
      "Sashê café",
      "Chocolate Trento",
      "Cappuccino gelado",
      "Cartão personalizado c/mini prendedor"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p122",
    nome: "Presente p/ mãe",
    categorias: ["para-elas"],
    preco: 149.9,
    imagens: [
      { src: "assets/img/produtos/122/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/122/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/122/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa especial mãe",
      "Porta joias c/nome personalizado de quem vai receber",
      "Caixa de ferrero rocher com 8 bombons",
      "Amendoim",
      "Suco",
      "Cartão personalizado",
      "Chaveiro para mãe no acrílico"
    ],
    personalizacao: {
      campos: [
        { id: "portaJoias", rotulo: "Nome no porta-joias", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p123",
    nome: "Cesta afetiva",
    categorias: ["romanticos"],
    preco: 174.9,
    imagens: [{ src: "assets/img/produtos/123/1.jpg", w: 720, h: 960 }],
    itens: [
      "Cachepô envelope",
      "Pelúcia feminina ou masculina",
      "Cartão personalizado",
      "1 Foto polaroid g",
      "Balão personalizado",
      "Caixa com 8 chocolates Ferrero rocher"
    ],
    personalizacao: {
      variacoes: [{ id: "pelucia", rotulo: "Pelúcia", opcoes: ["Feminina", "Masculina"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p124",
    nome: "Presente c/ cinto,carteira e copo térmico",
    categorias: ["para-eles"],
    preco: 139.9,
    imagens: [
      { src: "assets/img/produtos/124/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/124/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/124/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/124/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope dia dos Pais",
      "Balão personalizado",
      "Carteira",
      "Cinto",
      "Copo térmico personalizado",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "copo", rotulo: "Nome no copo", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p125",
    nome: "Cesta de Natal Caixa pinnus caneca +biscoitos",
    categorias: ["natal", "canecas"],
    preco: 169.9,
    precoOriginal: 195,
    imagens: [
      { src: "assets/img/produtos/125/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/125/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa de mdf pinus", "Caneca de Natal de cerâmica", "Cookie", "Lata de biscoitos", "Cartão personalizado"],
    atacado: { minimo: 5, preco: 164.9 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p126",
    nome: "Caixa convite padrinhos (a) noivos (a)",
    categorias: ["canecas"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/126/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/6.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/7.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/8.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/126/9.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca mais fita de cetim",
      "2 Canecas personalizadas",
      "Urso",
      "Flor sempre viva",
      "Arte tampa de dentro"
    ],
    personalizacao: {
      campos: [
        { id: "caneca", rotulo: "Nome ou frase na caneca", tipo: "texto", dica: "" },
        { id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }
      ]
    }
  },
  {
    id: "p127",
    nome: "Caixa revelação de gravidez vovó e vovô",
    categorias: ["revelacao-gravidez", "mimos"],
    preco: 89.9,
    imagens: [
      { src: "assets/img/produtos/127/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/127/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/127/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/127/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/127/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa mdf na cor branca com fita de cetim",
      "Sapatinho",
      "2 cartões personalizado 1 para vovó e 1 vovô",
      "Arte na tampa de dentro no papel fotográfico anunciando gravidez"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p128",
    nome: "Café da manhã fitness e saudável",
    categorias: ["cafe-da-manha", "canecas"],
    preco: 249.9,
    imagens: [
      { src: "assets/img/produtos/128/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/128/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/128/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/128/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/128/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/128/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Sanduíche natural do dia é fresco",
      "Suco do caldo da laranja natural",
      "2 Barra de cereal bold",
      "Caixa de barra de cereal com 3 barras",
      "Torrada integral",
      "Whey",
      "Xícara",
      "2 Castanhas",
      "Cartão personalizado",
      "Balão com personalização a escolha",
      "Bandeja de mdf pinnus"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p129",
    nome: "Box girassol",
    categorias: ["para-elas"],
    preco: 144.9,
    imagens: [
      { src: "assets/img/produtos/129/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/129/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/129/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Balão bubble",
      "Personalização a escolha",
      "Girassol permanente",
      "Tirinha com 3 fotos polaroid",
      "Cartão personalizado",
      "5 Chocolates ouro branco"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p130",
    nome: "Cesta Hellou kitty",
    categorias: ["kids", "para-elas"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/130/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/130/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/130/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/130/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/130/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização (nome) a escolha",
      "Tirinha com 3 fotos polaroid",
      "Ferrero rocher com 3 bombom",
      "Chocolate kit kat",
      "Pelúcia Hellou kitty",
      "Balão bubble com personalização (nome,frase a escolha )"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p131",
    nome: "Cachepô aniversário",
    categorias: ["personalizados"],
    preco: 179.9,
    imagens: [
      { src: "assets/img/produtos/131/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/131/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Cachepô com personalização", "Balão personalizado", "Bolo Bento cake"],
    informacoes: ["Obs:Ter que ser encomendado com antecedência."],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    }
  },
  {
    id: "p132",
    nome: "Cesta de café da manhã c/ balão bubble",
    categorias: ["cafe-da-manha"],
    preco: 289.9,
    imagens: [
      { src: "assets/img/produtos/132/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/132/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/132/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Bolo grande",
      "Cartão personalizado",
      "3 tipos de quitandas variadas nas vasilhas",
      "Suco",
      "Varal de Led com 6 fotos polaroid",
      "1 Chocolate bis",
      "Cappuccino Sashê",
      "Caixa cartonada com personalização e fita de cetim"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p133",
    nome: "Caixa de mdf P revelação de gravidez",
    categorias: ["revelacao-gravidez"],
    preco: 135,
    imagens: [
      { src: "assets/img/produtos/133/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/133/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf branca com fita de cetim",
      "Arte tampa",
      "Ursinho",
      "Chocolate Ferrero rocher com 3 bombons",
      "Sapatinho crochê"
    ],
    personalizacao: { campos: [{ id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }] }
  },
  {
    id: "p134",
    nome: "Presente kids",
    categorias: ["kids"],
    preco: 169.9,
    imagens: [
      { src: "assets/img/produtos/134/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/134/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada para colorir bobbie goods",
      "Caixa de kinder ovo",
      "Cartão personalizado",
      "MM",
      "Livro para colorir",
      "Balão personalizado modelo estrela ou coração",
      "Bolsa de canetinhas"
    ],
    personalizacao: {
      variacoes: [{ id: "modeloBalao", rotulo: "Modelo do balão", opcoes: ["Estrela", "Coração"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p135",
    nome: "Box com Led",
    categorias: ["personalizados"],
    preco: 214.9,
    imagens: [
      { src: "assets/img/produtos/135/1.jpg", w: 720, h: 1559 },
      { src: "assets/img/produtos/135/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/135/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/135/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/135/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "6 Fotos polaroid no papel fotográfico",
      "No varal Led",
      "15 Chocolates",
      "Nutella",
      "Personalização a escolha"
    ],
    informacoes: ["Se quiser alterar os itens consulte valores."],
    personalizacao: { campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }] },
    enviarFotos: true
  },
  {
    id: "p136",
    nome: "Cesta com caixote de mdf",
    categorias: ["kids"],
    preco: 145,
    imagens: [{ src: "assets/img/produtos/136/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caixa de mdf",
      "Balão bubble com balões dentro e Glitter com personalização a escolha",
      "Ursinho",
      "Pirakids",
      "Bolacha Oreo mini",
      "Kinder ovo",
      "3 Chocolates",
      "Finis"
    ],
    personalizacao: { campos: [{ id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }] }
  },
  {
    id: "p137",
    nome: "Box flowers",
    categorias: ["para-elas"],
    preco: 249.9,
    imagens: [
      { src: "assets/img/produtos/137/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/137/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "1 Foto grande",
      "4 flores permanente",
      "4 Fererro rocher",
      "Cartão personalizado",
      "Personalização (nome,frase) a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p138",
    nome: "Cesta te amo",
    categorias: ["romanticos", "canecas"],
    preco: 169.9,
    imagens: [
      { src: "assets/img/produtos/138/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/138/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô love",
      "Pelúcia flork",
      "Xícara amor",
      "1 Foto polaroid g",
      "Balão personalizado",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p139",
    nome: "Cesta de café da manhã /tarde afetiva",
    categorias: ["cafe-da-manha", "romanticos"],
    preco: 379.9,
    imagens: [
      { src: "assets/img/produtos/139/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/139/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/139/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de papel com fita de cetim",
      "Balão bubble",
      "Personalização nome ou frase no balão a escolha",
      "Personalização nome na caixa",
      "1 Foto polaroid",
      "Cartão personalizado",
      "Suco de laranja natural",
      "Iorgurte",
      "4 tipos de quitandas em 4 embalagens",
      "Sashe Cappuccino",
      "Sashe café",
      "Bolo",
      "Palito de queijo"
    ],
    informacoes: ["Croissant (conferir disponibilidade)"],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p140",
    nome: "Cesta de café da manhã romântica",
    categorias: ["cafe-da-manha", "romanticos"],
    preco: 275,
    imagens: [
      { src: "assets/img/produtos/140/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/140/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/140/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/140/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Uva verde",
      "Bolo",
      "Ferrero rocher",
      "4 tipos de quitandas variadas nas vasilhas",
      "Varal com 2 fotos",
      "Caixa cartonada com personalização a escolha",
      "Cartão personalizado"
    ],
    informacoes: ["Obs: Para adicionar mix de frutas fica apenas + R$30,00 para adicionar"],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [{ id: "frutas", rotulo: "Mix de frutas", preco: 30, max: 1 }]
    },
    enviarFotos: true
  },
  {
    id: "p141",
    nome: "Box maternidade",
    categorias: ["maternidade"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/141/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/141/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/141/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/141/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças",
      "Personalização “nome”a escolha na caixa",
      "Balão bubble com balões dentro",
      "Personalização a escolha",
      "Pote de vidro com biscoitos amanteigados",
      "Cartão personalizado",
      "Foto polaroid G",
      "Pelúcia feminina ou masculino",
      "Lenço umedecido",
      "Sabonete para bebê"
    ],
    personalizacao: {
      variacoes: [{ id: "pelucia", rotulo: "Pelúcia", opcoes: ["Feminina", "Masculina"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p142",
    nome: "Kit Spotify",
    categorias: ["personalizados"],
    preco: 199.9,
    imagens: [
      { src: "assets/img/produtos/142/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/142/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/142/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/142/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização a escolha",
      "Placa de acrílico",
      "3 cubos de acrílico com finis e fotos",
      "Cartão personalizado",
      "Caixa de chocolate raffaello 100 gramas"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "spotify", rotulo: "Música para a placa (nome e artista)", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p143",
    nome: "Box c/ placa Spotify e pelúcia",
    categorias: ["romanticos"],
    preco: 219.9,
    imagens: [
      { src: "assets/img/produtos/143/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/143/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/143/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/143/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/143/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/143/6.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/143/7.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização caixa a escolha",
      "Pelúcia flork",
      "Placa Spotify",
      "Balão modelo coração personalizado",
      "2 Algo para beber",
      "1 kit kat chocolate"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "spotify", rotulo: "Música para a placa (nome e artista)", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    }
  },
  {
    id: "p144",
    nome: "Caixa envelope c/urso e Led",
    categorias: ["personalizados"],
    preco: 189.9,
    imagens: [
      { src: "assets/img/produtos/144/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/144/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/144/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/144/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope",
      "Caixa de ferrero rocher com 8 bombom",
      "Balão",
      "Ursinho",
      "Cartão personalizado",
      "Led",
      "1 Chocolate kit kat",
      "Personalização nome ou frase caixa"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p145",
    nome: "Caixa envelope c/balão",
    categorias: ["para-elas"],
    preco: 274.9,
    imagens: [
      { src: "assets/img/produtos/145/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/145/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/145/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "Porta joias personalizado",
      "Taça de cristal",
      "Caixa de ferrero rocher 100 gramas",
      "Chocolate Trento",
      "Raffaello trio",
      "Algo para beber",
      "Cartão personalizado",
      "Balão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "portaJoias", rotulo: "Nome no porta-joias", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p146",
    nome: "Cesta c/balão e cosméticos",
    categorias: ["para-elas"],
    preco: 144.9,
    imagens: [
      { src: "assets/img/produtos/146/1.jpg", w: 720, h: 1280 },
      { src: "assets/img/produtos/146/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/146/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/146/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/146/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/146/6.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cachepô com personalização nome é fita de cetim",
      "Balão com personalização a escolha",
      "Cartão personalizado no papel fotográfico",
      "Creme para mãos",
      "Creme corporal",
      "Hidratante para lábios",
      "Chocolate Trento"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase no cachepô", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p147",
    nome: "Mimo romântico",
    categorias: ["romanticos", "mimos"],
    preco: 119.9,
    imagens: [
      { src: "assets/img/produtos/147/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/147/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/147/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/147/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização a escolha caixa",
      "2 Fotos polaroid papel fotográfico",
      "Cartão personalizado",
      "1 Chocolate Trento",
      "2 Chocolate Kit kat",
      "2 Chocolate ouro branco ou sonho de valsa"
    ],
    personalizacao: {
      variacoes: [{ id: "chocolates", rotulo: "Chocolates (2 unidades)", opcoes: ["Ouro Branco", "Sonho de Valsa"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p148",
    nome: "Presente romântico na caixa de mdf",
    categorias: ["romanticos", "canecas"],
    preco: 219.9,
    imagens: [
      { src: "assets/img/produtos/148/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/148/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/148/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf com fita de cetim",
      "Pelúcia flork",
      "Caneca personalizada",
      "Caixa de ferrero rocher com 8 bombons",
      "Arte na tampa"
    ],
    personalizacao: {
      campos: [
        { id: "caneca", rotulo: "Nome ou frase na caneca", tipo: "texto", dica: "" },
        { id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }
      ]
    }
  },
  {
    id: "p149",
    nome: "Caixa para formatura /caixa da saudade",
    categorias: ["formatura", "canecas"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/149/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/149/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/149/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/149/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/149/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/149/6.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa com arte Netflix para formandos (a)", "Caneca Personalizada", "Sashê cappuccino", "Suco", "Cookie"],
    personalizacao: { campos: [{ id: "caneca", rotulo: "Nome ou frase na caneca", tipo: "texto", dica: "" }] }
  },
  {
    id: "p150",
    nome: "Placa Spotify",
    categorias: ["mimos"],
    preco: 84.9,
    imagens: [
      { src: "assets/img/produtos/150/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/150/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/150/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Escolhe sua música favorita e sua foto,abra o aplicativo Spotify leia o qr code da placa e a música escolhida começará a tocar!"
    ],
    personalizacao: {
      campos: [
        { id: "spotify", rotulo: "Música para a placa (nome e artista)", tipo: "texto", dica: "" },
        { id: "foto", rotulo: "Foto escolhida", tipo: "texto", dica: "Envie a foto pelo WhatsApp depois do pedido" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p151",
    nome: "Cesta com balão bubble",
    categorias: ["para-elas"],
    preco: 274.9,
    imagens: [
      { src: "assets/img/produtos/151/1.jpg", w: 720, h: 957 },
      { src: "assets/img/produtos/151/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/151/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/151/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/151/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com fita de cetim",
      "Personalização a escolha",
      "Balão bubble com balões dentro",
      "Personalização a escolha no balão",
      "Cartão personalizado",
      "2 Fotos polaroid",
      "Espelho",
      "Rímel",
      "Bory sprash",
      "Creme corporal",
      "Hidratante labial",
      "Lenço demaquilante",
      "Gloss",
      "Creme para mãos"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p152",
    nome: "Mimo na caixa de mdf",
    categorias: ["natal", "canecas", "mimos"],
    preco: 135,
    precoOriginal: 139.9,
    imagens: [
      { src: "assets/img/produtos/152/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/152/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/152/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf",
      "Caneca de Natal",
      "Suco",
      "Panetone Bauducco",
      "Cartão personalizado",
      "Saco salofane e laço"
    ],
    informacoes: ["A partir de 5 unidades desconto especial de atacado", "Apenas cada R$135,00"],
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    }
  },
  {
    id: "p153",
    nome: "Kit feliz natal",
    categorias: ["natal"],
    preco: 114.9,
    imagens: [
      { src: "assets/img/produtos/153/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/153/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Sacola de Natal",
      "Cartão personalizado no papel fotográfico",
      "Caixa de ferrero rocher 100 gramas",
      "Algo para beber",
      "Tag de acrílico modelo estrela"
    ],
    atacado: { minimo: 4, preco: 110 },
    personalizacao: {
      campos: [{ id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }]
    },
    enviarFotos: true
  },
  {
    id: "p154",
    nome: "Kit especial Pais!",
    categorias: ["para-eles"],
    preco: 124.9,
    imagens: [
      { src: "assets/img/produtos/154/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/154/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/154/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope especial dia dos Pais",
      "Balão personalizado",
      "Cartão personalizado especial pais",
      "Chaveiro dia dos Pais",
      "Amendoim",
      "Petisco",
      "Energético",
      "1 Chocolate bis"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    }
  },
  {
    id: "p155",
    nome: "Box com balão metalizado",
    categorias: ["personalizados"],
    preco: 165,
    imagens: [
      { src: "assets/img/produtos/155/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/155/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/155/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização (nome )",
      "E fita de cetim",
      "Balão metalizado coração",
      "Personalização a escolha balão",
      "Ursinho",
      "Chocolate Ferrero rocher c/3 bombons",
      "3 Chocolates Trento",
      "Cartão personalizado",
      "1 Foto polaroid g"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p156",
    nome: "Box formando",
    categorias: ["formatura"],
    preco: 154.9,
    imagens: [
      { src: "assets/img/produtos/156/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/156/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/156/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/156/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada",
      "Balão personalizado",
      "Chocolate trio Ferrero rocher",
      "Chocolate Trento",
      "Cartão personalizado",
      "Tirinha com 3 fotos polaroid"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p157",
    nome: "Cesta romântica c/foto polaroid",
    categorias: ["romanticos", "canecas"],
    preco: 159.9,
    imagens: [
      { src: "assets/img/produtos/157/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/157/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/157/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa envelope romântica",
      "Balão c/personalização a escolha",
      "Pelúcia flork",
      "Xícara amor",
      "Foto polaroid G",
      "Cartão personalizado"
    ],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p158",
    nome: "Caixa mdf revelação gravidez",
    categorias: ["revelacao-gravidez", "mimos"],
    preco: 94.9,
    imagens: [
      { src: "assets/img/produtos/158/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/158/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/158/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/158/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/158/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa de mdf na cor branca",
      "Fita de cetim",
      "Cartão personalizado no papel fotográfico",
      "Sapatinho de pano",
      "Personalização de vinil na caixa a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p159",
    nome: "Café da manhã afetivo",
    categorias: ["cafe-da-manha", "romanticos"],
    preco: 194.9,
    imagens: [
      { src: "assets/img/produtos/159/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/159/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/159/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/159/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/159/5.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com alças de couro",
      "Nome personalizado na caixa",
      "Balão personalizado",
      "Cartão personalizado no papel fotográfico",
      "Suco ou refrigerante",
      "Biscoitos amanteigados",
      "Sashê de cappuccino",
      "2 Tipos de quitandas variadas",
      "Bolo",
      "Chocolate Trento"
    ],
    personalizacao: {
      variacoes: [{ id: "bebida", rotulo: "Bebida", opcoes: ["Suco", "Refrigerante"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p160",
    nome: "Box c / balão bubble",
    categorias: ["romanticos", "canecas"],
    preco: 215,
    imagens: [
      { src: "assets/img/produtos/160/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/160/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/160/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização",
      "Balão bubble com personalização",
      "Pelúcia flork",
      "Tirinha com 3 fotos",
      "Caixa chocolate raffaello 100 gramas",
      "Caneca de cerâmica"
    ],
    personalizacao: {
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p161",
    nome: "Presente hello kitty",
    categorias: ["kids", "para-elas"],
    preco: 244.9,
    imagens: [
      { src: "assets/img/produtos/161/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/4.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/5.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/6.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/7.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/161/8.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada c/fita de cetim",
      "Personalização nome na caixa",
      "Pelúcia Hellou kitty G ou outro personagem",
      "Balão bubble com balões dentro",
      "Personalização a escolha",
      "Cartão personalizado",
      "Tirinha com 3 fotos polaroids no papel fotográfico",
      "1 chocolate Ferrero rocher com 3 bombom",
      "1 Chocolate bis"
    ],
    personalizacao: {
      substituicoes: [
        {
          id: "pelucia",
          item: "Pelúcia Hello Kitty G",
          opcoes: ["Pelúcia Hello Kitty G", "Outro personagem (a confirmar)"]
        }
      ],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p162",
    nome: "Cesta de café da manhã/tarde",
    categorias: ["cafe-da-manha"],
    preco: 210,
    imagens: [
      { src: "assets/img/produtos/162/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/162/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/162/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Cesta de pinnus",
      "Suco Bento integral",
      "2 vasilhas com quitandas de padaria",
      "1 vasilha de biscoitos amanteigados",
      "Bolo",
      "1 Sashê cappuccino",
      "1 Chocolate Trento",
      "Balão com personalização a escolha"
    ],
    informacoes: ["Por apenas + R$6,00 adicione cartão personalizado ou foto polaroid"],
    personalizacao: {
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ],
      adicionais: [
        { id: "cartao", rotulo: "Cartão personalizado", preco: 6, max: 1 },
        { id: "polaroid", rotulo: "Foto polaroid", preco: 6, max: 10 }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p163",
    nome: "Caixa revelação de gravidez",
    categorias: ["revelacao-gravidez"],
    preco: 120,
    imagens: [
      { src: "assets/img/produtos/163/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/163/2.jpg", w: 720, h: 960 }
    ],
    itens: ["Caixa de mdf na cor branca", "Arte na tampa", "Ursinho", "Sapatinho de crochê"],
    personalizacao: { campos: [{ id: "tampa", rotulo: "Texto ou ideia para a arte da tampa", tipo: "area", dica: "" }] }
  },
  {
    id: "p164",
    nome: "Mimo na bolsinha de acetato",
    categorias: ["para-elas", "mimos"],
    preco: 129.9,
    imagens: [
      { src: "assets/img/produtos/164/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/164/2.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Bolsa de Plástico com acetato",
      "Tirinha com 3 fotos polaroid",
      "Porta joia personalizado",
      "Cartão personalizado",
      "Ferrero rocher com 3 bombons",
      "Personalização na bolsa a escolha"
    ],
    personalizacao: {
      campos: [
        { id: "portaJoias", rotulo: "Nome no porta-joias", tipo: "texto", dica: "" },
        { id: "caixa", rotulo: "Nome ou frase na bolsa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p165",
    nome: "Box luxo",
    categorias: ["para-eles"],
    preco: 184.9,
    imagens: [
      { src: "assets/img/produtos/165/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/165/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/165/3.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/165/4.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa cartonada com personalização a escolha",
      "Cartão personalizado",
      "Energético red bull ou extra power",
      "Suco",
      "2 Chocolate kit kat",
      "2 Chocolate bis",
      "Amendoim",
      "Batatinha",
      "Tirinha com 3 fotos polaroid",
      "Chaveiro especial dia dos Pais"
    ],
    personalizacao: {
      variacoes: [{ id: "energetico", rotulo: "Energético", opcoes: ["Red Bull", "Extra Power"] }],
      campos: [
        { id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  },
  {
    id: "p166",
    nome: "Caixa revelação de gravidez",
    categorias: ["revelacao-gravidez", "mimos"],
    preco: 79.9,
    imagens: [
      { src: "assets/img/produtos/166/1.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/166/2.jpg", w: 720, h: 960 },
      { src: "assets/img/produtos/166/3.jpg", w: 720, h: 960 }
    ],
    itens: [
      "Caixa mdf P na cor branca",
      "Laço de cetim",
      "Sapatinho de pano com detalhes de botão",
      "Personalização caixa com",
      "Nome ou frase a escolha"
    ],
    personalizacao: { campos: [{ id: "caixa", rotulo: "Nome ou frase na caixa", tipo: "texto", dica: "" }] }
  },
  {
    id: "p167",
    nome: "Mimo com caneca",
    categorias: ["canecas", "mimos"],
    preco: 94.9,
    imagens: [{ src: "assets/img/produtos/167/1.jpg", w: 720, h: 960 }],
    itens: [
      "Caneca de cerâmica",
      "Balão com personalização",
      "3 Chocolates",
      "1 Foto polaroid ou cartão personalizado",
      "Saco salofane e laço"
    ],
    personalizacao: {
      variacoes: [{ id: "complemento", rotulo: "Complemento", opcoes: ["Foto polaroid", "Cartão personalizado"] }],
      campos: [
        { id: "balao", rotulo: "Nome ou frase no balão", tipo: "texto", dica: "" },
        { id: "cartao", rotulo: "Mensagem do cartão", tipo: "area", dica: "Escreva a mensagem que vai no cartão" }
      ]
    },
    enviarFotos: true
  }
];
