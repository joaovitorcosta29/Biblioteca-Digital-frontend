"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Botao from "@/components/Botao/Botao";
import Capa from "@/components/Capa/Capa";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import { chamarApi } from "@/lib/api";
import { useSessao } from "@/lib/sessao";
import styles from "./page.module.css";

// Rota "/livros/[id]": a pasta [id] aceita qualquer valor. /livros/3 → id = "3"
export default function DetalheLivro() {
  const { id } = useParams(); // sempre texto!
  const router = useRouter();
  const { usuario } = useSessao();

  const [livro, setLivro] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState({ tipo: "info", texto: "" }); // retorno das ações
  const [confirmando, setConfirmando] = useState(false);
  const [trabalhando, setTrabalhando] = useState(false);

  useEffect(() => {
    chamarApi(`/livros/${id}`)
      .then((dados) => setLivro(dados))
      .catch((e) => setErro(e.status === 404 ? "Livro não encontrado." : e.message))
      .finally(() => setCarregando(false));
  }, [id]);

  async function alternarDisponibilidade() {
    setTrabalhando(true);
    setAviso({ tipo: "info", texto: "" });
    try {
      const atualizado = await chamarApi(`/livros/${id}/status`, {
        method: "PATCH",
        body: { disponivel: !livro.disponivel },
      });
      setLivro(atualizado);
      setAviso({
        tipo: "sucesso",
        texto: atualizado.disponivel
          ? "Livro marcado como disponível."
          : "Livro marcado como emprestado.",
      });
    } catch (e) {
      setAviso({ tipo: "erro", texto: e.message });
    } finally {
      setTrabalhando(false);
    }
  }

  async function excluir() {
    setConfirmando(false);
    setTrabalhando(true);
    try {
      await chamarApi(`/livros/${id}`, { method: "DELETE" });
      router.push("/");
    } catch (e) {
      setAviso({ tipo: "erro", texto: e.message });
      setTrabalhando(false);
    }
  }

  if (carregando) return <Carregando texto="Carregando livro..." />;

  if (erro) {
    return (
      <div className={styles.pagina}>
        <Mensagem tipo="erro" texto={erro} />
        <Link href="/" className={styles.voltar}>
          ← Voltar ao catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.pagina}>
      <Link href="/" className={styles.voltar}>
        ← Voltar ao catálogo
      </Link>

      <article className={styles.livro}>
        <div className={styles.capa}>
          <Capa livro={livro} />
        </div>

        <div className={styles.info}>
          <h2 className={styles.titulo}>{livro.titulo}</h2>
          <p className={styles.dado}>por {livro.autor}</p>
          {livro.genero && <p className={styles.dado}>Gênero: {livro.genero}</p>}
          {livro.ano && <p className={styles.dado}>Ano: {livro.ano}</p>}
          {livro.isbn && <p className={styles.dado}>ISBN: {livro.isbn}</p>}

          <span
            className={`${styles.etiqueta} ${
              livro.disponivel ? styles.disponivel : styles.emprestado
            }`}
          >
            {livro.disponivel ? "Disponível" : "Emprestado"}
          </span>

          {livro.sinopse && <p className={styles.sinopse}>{livro.sinopse}</p>}

          <Mensagem tipo={aviso.tipo} texto={aviso.texto} />

          {usuario && (
            <div className={styles.acoes}>
              <Link href={`/livros/${livro.id}/editar`} className={styles.editar}>
                Editar
              </Link>
              <Botao
                variante="secundario"
                type="button"
                disabled={trabalhando}
                onClick={alternarDisponibilidade}
              >
                {livro.disponivel ? "Marcar como emprestado" : "Marcar como disponível"}
              </Botao>
              <Botao
                variante="perigo"
                type="button"
                disabled={trabalhando}
                onClick={() => setConfirmando(true)}
              >
                Excluir
              </Botao>
            </div>
          )}
        </div>
      </article>

      <ModalConfirmacao
        aberto={confirmando}
        titulo="Excluir livro?"
        aoConfirmar={excluir}
        aoCancelar={() => setConfirmando(false)}
      >
        <p>&quot;{livro.titulo}&quot; vai ser apagado. Não dá para desfazer.</p>
      </ModalConfirmacao>
    </div>
  );
}