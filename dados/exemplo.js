export const generos = [
  { id: 1, nome: "Romance" },
  { id: 2, nome: "Ficção Científica" },
  { id: 3, nome: "Fantasia" },
  { id: 4, nome: "Técnico" },
];

export const livros = [
  {
    id: 1,
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899,
    isbn: "9788535911664",
    sinopse:
      "Bentinho, já mais velho, revisita a juventude e a dúvida que marcou sua vida: Capitu o traiu ou não?",
    capa_url: "https://covers.openlibrary.org/b/isbn/9788535911664-L.jpg",
    disponivel: true,
    genero_id: 1,
    genero: "Romance",
  },
  {
    id: 2,
    titulo: "Memórias Póstumas de Brás Cubas",
    autor: "Machado de Assis",
    ano: 1881,
    isbn: "9788535908770",
    sinopse:
      "Um defunto autor narra a própria vida com ironia e humor ácido.",
    capa_url: "https://covers.openlibrary.org/b/isbn/9788535908770-L.jpg",
    disponivel: false,
    genero_id: 1,
    genero: "Romance",
  },
  {
    id: 3,
    titulo: "Duna",
    autor: "Frank Herbert",
    ano: 1965,
    isbn: "9788576573135",
    sinopse:
      "Em um planeta desértico, uma família nobre se envolve em uma disputa pela especiaria mais valiosa do universo.",
    capa_url: "https://covers.openlibrary.org/b/isbn/9788576573135-L.jpg",
    disponivel: true,
    genero_id: 2,
    genero: "Ficção Científica",
  },
  {
    id: 4,
    titulo: "Fundação",
    autor: "Isaac Asimov",
    ano: 1951,
    isbn: "9788576572800",
    sinopse:
      "Um matemático prevê a queda do Império Galáctico e cria um plano para reduzir a era de trevas.",
    capa_url: "https://covers.openlibrary.org/b/isbn/9788576572800-L.jpg",
    disponivel: true,
    genero_id: 2,
    genero: "Ficção Científica",
  },
  {
    id: 5,
    titulo: "O Hobbit",
    autor: "J. R. R. Tolkien",
    ano: 1937,
    isbn: "9788595084742",
    sinopse:
      "Bilbo Bolseiro é arrastado para uma aventura com anões em busca de um tesouro guardado por um dragão.",
    capa_url: "https://covers.openlibrary.org/b/isbn/9788595084742-L.jpg",
    disponivel: false,
    genero_id: 3,
    genero: "Fantasia",
  },
  {
    id: 6,
    titulo: "Código Limpo",
    autor: "Robert C. Martin",
    ano: 2008,
    isbn: "9788576082675",
    sinopse:
      "Princípios e boas práticas para escrever código legível e fácil de manter.",
    capa_url: "",
    disponivel: true,
    genero_id: 4,
    genero: "Técnico",
  },
];