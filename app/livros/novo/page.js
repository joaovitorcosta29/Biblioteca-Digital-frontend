"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FormLivro from "@/components/FormLivro/FormLivro";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { chamarApi } from "@/lib/api";

// Rota "/livros/novo". A pasta "novo" tem nome fixo, então ganha da pasta [id].
// RotaProtegida: sem login, manda para /login.
export default function NovoLivro() {
  return (
    <RotaProtegida>
      <Cadastro />
    </RotaProtegida>
  );
}

function Cadastro() {
  const router = useRouter();
  const [generos, setGeneros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    chamarApi("/generos")
      .then((dados) => setGeneros(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  // Se a API devolver erro (400, 409...), o FormLivro mostra a mensagem dela.
  const salvar = async (dados) => {
    await chamarApi("/livros", { method: "POST", body: dados });
    setSucesso("Livro cadastrado com sucesso!");
    setTimeout(() => router.push("/"), 1000);
  };

  if (carregando) return <Carregando texto="Carregando gêneros..." />;
  if (erro) return <Mensagem tipo="erro" texto={erro} />;

  return (
    <FormLivro
      titulo="Novo livro"
      generos={generos}
      onSalvar={salvar}
      textoBotao="Cadastrar"
      sucesso={sucesso}
    />
  );
}