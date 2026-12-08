/*
 * CATEGORIAS
 * A ordem aqui é a ordem em que aparecem no site.
 * "imagem" usa a foto de um produto real do catálogo.
 * "ilustracao" escolhe o desenho do banner da categoria (estrela, presente, arvore, rena, noel, enfeite).
 * Os produtos indicam suas categorias em data/produtos.js (campo "categorias").
 */
window.CATALOGO = window.CATALOGO || {};
window.CATALOGO.categorias = [
  {
    id: "natal",
    nome: "Natal",
    descricao: "Cestas, kits e mimos natalinos. Muitos têm preço de atacado para presentear a equipe ou a família toda.",
    imagem: "assets/img/produtos/042/1.jpg",
    ilustracao: "arvore",
  },
  {
    id: "cafe-da-manha",
    nome: "Café da manhã",
    descricao: "Cestas de café da manhã e da tarde com quitandas frescas, bolo, suco e balão personalizado.",
    imagem: "assets/img/produtos/032/1.jpg",
    ilustracao: "estrela",
  },
  {
    id: "romanticos",
    nome: "Românticos",
    descricao: "Boxes e cestas para quem você ama, com fotos, pelúcias, chocolates e personalização.",
    imagem: "assets/img/produtos/013/1.jpg",
    ilustracao: "enfeite",
  },
  {
    id: "para-elas",
    nome: "Para elas",
    descricao: "Flores permanentes, porta-joias, cosméticos e mimos delicados.",
    imagem: "assets/img/produtos/092/1.jpg",
    ilustracao: "presente",
  },
  {
    id: "para-eles",
    nome: "Para eles",
    descricao: "Boxes masculinas, kits de time, presentes para o pai e petiscos.",
    imagem: "assets/img/produtos/051/1.jpg",
    ilustracao: "rena",
  },
  {
    id: "mimos",
    nome: "Mimos",
    descricao: "Lembrancinhas e mimos com preço acessível para surpreender sem ocasião especial.",
    imagem: "assets/img/produtos/007/1.jpg",
    ilustracao: "presente",
  },
  {
    id: "canecas",
    nome: "Com caneca",
    descricao: "Presentes que acompanham caneca ou xícara, de cerâmica ou de vidro.",
    imagem: "assets/img/produtos/105/1.jpg",
    ilustracao: "estrela",
  },
  {
    id: "formatura",
    nome: "Formatura",
    descricao: "Boxes e caixas para celebrar formandos e formandas.",
    imagem: "assets/img/produtos/149/1.jpg",
    ilustracao: "estrela",
  },
  {
    id: "revelacao-gravidez",
    nome: "Revelação de gravidez",
    descricao: "Caixas de MDF com arte na tampa, sapatinhos de crochê e cartões para contar a novidade.",
    imagem: "assets/img/produtos/011/1.jpg",
    ilustracao: "presente",
  },
  {
    id: "maternidade",
    nome: "Maternidade",
    descricao: "Boxes para a mamãe e o bebê com pelúcia, itens de cuidado e balão personalizado.",
    imagem: "assets/img/produtos/019/1.jpg",
    ilustracao: "enfeite",
  },
  {
    id: "kids",
    nome: "Kids",
    descricao: "Presentes para os pequenos: pelúcias, personagens, doces e livros para colorir.",
    imagem: "assets/img/produtos/134/1.jpg",
    ilustracao: "noel",
  },
  {
    id: "legendarios",
    nome: "Legendários",
    descricao: "Box e cesta com a identidade Legendários.",
    imagem: "assets/img/produtos/034/1.jpg",
    ilustracao: "rena",
  },
  {
    id: "personalizados",
    nome: "Boxes especiais",
    descricao: "Boxes com balão bubble, LED, placa Spotify e outras composições personalizadas.",
    imagem: "assets/img/produtos/116/1.jpg",
    ilustracao: "enfeite",
  },
];
