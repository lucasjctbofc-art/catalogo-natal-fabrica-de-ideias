/*
 * BANNER PRINCIPAL (carrossel)
 * Cada slide: título, texto, botão (rótulo + link) e as fotos de produtos que aparecem ao lado.
 * Links internos: "#/categoria/<id>" ou "#/produto/<id>". Filtro opcional: "?atacado=1".
 * "tema" muda a cor de fundo do slide: "pinheiro", "cranberry" ou "noite".
 */
window.CATALOGO = window.CATALOGO || {};
window.CATALOGO.banners = [
  {
    titulo: "Um Natal com o nome de quem você ama",
    texto: "Cestas, boxes e mimos montados à mão, com balão, cartão e embalagem personalizados.",
    botao: { rotulo: "Ver presentes de Natal", link: "#/categoria/natal" },
    fotos: ["assets/img/produtos/006/1.jpg", "assets/img/produtos/087/1.jpg"],
    tema: "pinheiro",
  },
  {
    titulo: "Presenteie a equipe inteira",
    texto: "Kits natalinos com preço de atacado a partir de 3 a 6 unidades, conforme o kit.",
    botao: { rotulo: "Ver kits com atacado", link: "#/categoria/natal?atacado=1" },
    fotos: ["assets/img/produtos/042/1.jpg", "assets/img/produtos/109/1.jpg"],
    tema: "cranberry",
  },
  {
    titulo: "Café da manhã que vira lembrança",
    texto: "Quitandas frescas da padaria, bolo, suco e um balão com a frase que você escolher.",
    botao: { rotulo: "Ver cestas de café", link: "#/categoria/cafe-da-manha" },
    fotos: ["assets/img/produtos/099/1.jpg", "assets/img/produtos/046/1.jpg"],
    tema: "noite",
  },
];
