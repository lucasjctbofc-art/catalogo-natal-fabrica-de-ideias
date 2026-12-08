/*
 * CONFIGURAÇÕES DA LOJA
 * Tudo o que pode mudar sem mexer na interface fica aqui.
 */
window.CATALOGO = window.CATALOGO || {};
window.CATALOGO.config = {
  loja: {
    nome: "Fábrica de Ideias",
    complemento: "Goiânia",
    slogan: "Presentes personalizados",
    // Logo redondo do cabeçalho (imagem quadrada). Vazio = usa a estrela desenhada.
    logo: "assets/img/logo.jpg", // deixe "" para voltar à estrela
    instagram: "", // ex.: "https://instagram.com/sua-loja" (deixe vazio para ocultar)
    // Informações do rodapé. Deixe vazio ("") para não aparecer no site.
    endereco: "",   // ex.: "Rua X, 123 - Setor Bueno, Goiânia" ou "Entregamos em toda Goiânia"
    horario: "",    // ex.: "Seg a sáb, das 8h às 18h"
    pagamento: "",  // ex.: "Pix, cartão de crédito e débito"
  },

  // Número do WhatsApp que recebe os pedidos: DDI + DDD + número, só dígitos.
  // PLACEHOLDER: troque pelo número correto antes de publicar.
  whatsapp: "5500000000000",

  // Valor fixo da entrega (em reais). Retirada não cobra frete.
  frete: 15.0,

  recebimento: {
    entrega: true,   // a loja entrega
    retirada: true,  // o cliente pode retirar
  },

  // Data desejada é obrigatória na finalização?
  exigirData: true,
  // Antecedência mínima (em dias) para a data desejada. 0 = permite hoje.
  antecedenciaMinimaDias: 1,

  // Quantos produtos aparecem por vez na vitrine antes do botão "Ver mais".
  produtosPorPagina: 24,

  // Edição temática ativa (controla textos e ilustrações da página inicial)
  edicao: "natal",
};
