"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import FormLivro from "@/components/FormLivro/FormLivro";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { chamarApi } from "@/lib/api";

// Rota "/livros/[id]/editar": o MESMO formulário, agora começando preenchido.
export default function EditarLivro() {
  return (
    <RotaProtegida>
      <Edicao />
    </RotaProtegida>
  );
}

function Edicao() {
  const { id } = useParams();
  const router = useRouter();
  const [livro, setLivro] = useState(null);
  const [generos, setGeneros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    Promise.all([chamarApi(`/livros/${id}`), chamarApi("/generos")])
      .then(([dadosLivro, dadosGeneros]) => {
        setLivro(dadosLivro);
        setGeneros(dadosGeneros);
      })
      .catch((e) => setErro(e.status === 404 ? "Livro não encontrado." : e.message))
      .finally(() => setCarregando(false));
  }, [id]);

  const salvar = async (dados) => {
    await chamarApi(`/livros/${id}`, { method: "PUT", body: dados });
    setSucesso("Livro atualizado com sucesso!");
    setTimeout(() => router.push(`/livros/${id}`), 1000);
  };

  if (carregando) return <Carregando texto="Carregando livro..." />;

  if (erro) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: 16 }}>
        <Mensagem tipo="erro" texto={erro} />
        <Link href="/">← Voltar ao catálogo</Link>
      </div>
    );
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