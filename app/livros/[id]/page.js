"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Mensagem from "@/components/Mensagem/Mensagem";
import { livros } from "@/dados/exemplo";
import styles from "./page.module.css";

export default function DetalheLivro() {
  const { id } = useParams();
  const router = useRouter();

  const livro = livros.find((l) => l.id === Number(id));

  if (!livro) {
    return (
      <div className={styles.pagina}>
        <Mensagem tipo="erro" texto="Livro não encontrado." />
        <Link href="/" className={styles.voltar}>
          ← Voltar ao catálogo
        </Link>
      </div>
    );
  }

  function excluir() {
    if (confirm(`Deseja excluir "${livro.titulo}"?`)) {
      // Etapa 3: aqui vai o fetch com method DELETE
      router.push("/");
    }
  }

  return (
    <div className={styles.pagina}>
      <Link href="/" className={styles.voltar}>
        ← Voltar ao catálogo
      </Link>

      <article className={styles.livro}>
        <div className={styles.capa}>
          {livro.capa_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={livro.capa_url} alt={`Capa de ${livro.titulo}`} />
          ) : (
            <span>Sem capa</span>
          )}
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

          <div className={styles.acoes}>
            <Link href={`/livros/${livro.id}/editar`} className={styles.botao}>
              Editar
            </Link>
            <button className={`${styles.botao} ${styles.perigo}`} onClick={excluir}>
              Excluir
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}