import { pegarToken, sair } from "@/lib/sessao";

// O endereço da API fica no .env.local (e na Vercel): NEXT_PUBLIC_API_URL=http://localhost:3333
// A barra no final, se existir, é tirada para não virar "//livros".
const URL_API = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

// chamarApi("/livros")                                  → GET
// chamarApi("/livros", { method: "POST", body: dados }) → POST com o token (se tiver login)
// Se der erro, lança um Error com a mensagem que a API mandou (e.status com o código HTTP).
export async function chamarApi(caminho, opcoes = {}) {
  if (!URL_API) {
    throw new Error("O endereço da API não foi configurado (NEXT_PUBLIC_API_URL).");
  }

  const token = pegarToken();

  let resposta;
  try {
    resposta = await fetch(URL_API + caminho, {
      method: opcoes.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
    });
  } catch {
    throw new Error("Não foi possível conectar ao servidor.");
  }

  if (resposta.status === 204) return null; // excluiu: não tem corpo

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    let mensagem = dados.mensagem || "Algo deu errado. Tente de novo.";
    // tinha token e a API disse 401: o login venceu. Apaga a sessão.
    if (resposta.status === 401 && token) {
      sair();
      mensagem = "Sua sessão expirou. Entre novamente.";
    }
    const erro = new Error(mensagem);
    erro.status = resposta.status;
    throw erro;
  }
  return dados;
}