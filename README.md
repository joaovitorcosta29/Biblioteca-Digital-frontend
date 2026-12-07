# Biblioteca Digital · Front-end

Site da Biblioteca Digital: o usuário se cadastra, faz login e consulta o catálogo de livros, organizados por gênero, com o status de cada um (disponível ou não).

Projeto final do Curso Técnico em Desenvolvimento de Sistemas · SENAI.

Site publicado: https://biblioteca-digital-gestao.vercel.app

## Tecnologias

Next.js · React · JavaScript · Vercel

## Estrutura das pastas

| Pasta | O que tem |
|---|---|
| app | páginas e rotas do site (Next.js App Router) |
| components | componentes reutilizáveis da interface |
| lib | funções de apoio, como a comunicação com a API |
| public | imagens e arquivos estáticos |

## Funcionalidades

- Cadastro e login de usuários
- Lista de livros com filtro por gênero
- Cadastro, edição e exclusão de livros (com login)
- Alteração do status do livro

## Variável de ambiente

| Nome | Para que serve |
|---|---|
| NEXT_PUBLIC_API_URL | endereço da API, sem barra no final |

No computador, crie o arquivo `.env.local` na raiz do projeto:

```
NEXT_PUBLIC_API_URL=http://localhost:3333
```

## Como rodar no computador ou no codespace

O back-end precisa estar rodando (ou use o link do Render em `NEXT_PUBLIC_API_URL`).

```
npm install
npm run dev
```

Abra http://localhost:3000 no navegador.
