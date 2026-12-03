// A API usa generoId, capaUrl e status ("disponivel", "emprestado", "indisponivel").
// As telas usam genero_id, capa_url e disponivel (true/false).
// Este arquivo converte um formato no outro, para as telas não precisarem mudar.

// livro que vem da API → livro como as telas esperam
export function deApiLivro(livro) {
  return {
    id: livro.id,
    titulo: livro.titulo,
    autor: livro.autor,
    ano: livro.ano,
    isbn: livro.isbn,
    sinopse: livro.sinopse,
    capa_url: livro.capaUrl,
    disponivel: livro.status === "disponivel",
    status: livro.status,
    genero_id: livro.generoId,
    genero: livro.genero?.nome,
  };
}

// dados do formulário → corpo que a API espera
// statusAtual: o status que o livro já tem (só na edição), para não perder o "indisponivel"
export function paraApiLivro(dados, statusAtual) {
  let status = "disponivel";
  if (!dados.disponivel) {
    status = statusAtual === "indisponivel" ? "indisponivel" : "emprestado";
  }
  return {
    titulo: dados.titulo,
    autor: dados.autor,
    ano: dados.ano,
    isbn: dados.isbn,
    sinopse: dados.sinopse,
    capaUrl: dados.capa_url,
    generoId: dados.genero_id,
    status,
  };
}