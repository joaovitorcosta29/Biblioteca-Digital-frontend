"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import FormLivro from "@/components/FormLivro/FormLivro";
import Mensagem from "@/components/Mensagem/Mensagem";
import { livros, generos } from "@/dados/exemplo";

export default function EditarLivro() {
  const { id } = useParams();
  const router = useRouter();
  const [sucesso, setSucesso] = useState("");

  const livro = livros.find((l) => l.id === Number(id));

  if (!livro) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: 16 }}>
        <Mensagem tipo="erro" texto="Livro não encontrado." />
        <Link href="/">← Voltar ao catálogo</Link>
      </div>
    );
  }

  function salvar(dados) {
    // Etapa 3: aqui vai o fetch com method PUT
    console.log("Livro editado:", { id: livro.id, ...dados });
    setSucesso("Livro atualizado com sucesso!");
    setTimeout(() => router.push(`/livros/${livro.id}`), 1000);
  }

  return (
    <FormLivro
      titulo="Editar livro"
      valoresIniciais={livro}
      generos={generos}
      onSalvar={salvar}
      textoBotao="Salvar alterações"
      sucesso={sucesso}
    />
  );
}