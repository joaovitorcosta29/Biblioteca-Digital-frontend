"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FormLivro from "@/components/FormLivro/FormLivro";
import { generos } from "@/dados/exemplo";

export default function NovoLivro() {
  const router = useRouter();
  const [sucesso, setSucesso] = useState("");

  function salvar(dados) {
    // Etapa 3: aqui vai o fetch com method POST
    console.log("Novo livro:", dados);
    setSucesso("Livro cadastrado com sucesso!");
    setTimeout(() => router.push("/"), 1000);
  }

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