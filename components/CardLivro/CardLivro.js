import Link from "next/link";
import Capa from "@/components/Capa/Capa";
import styles from "./CardLivro.module.css";

export default function CardLivro({ livro }) {
  return (
    <Link href={`/livros/${livro.id}`} className={styles.card}>
      <div className={styles.capa}>
        <Capa livro={livro} />
        <span
          className={`${styles.etiqueta} ${
            livro.disponivel ? styles.disponivel : styles.emprestado
          }`}
        >
          {livro.disponivel ? "Disponível" : "Emprestado"}
        </span>
      </div>
      <div className={styles.info}>
        <h3 className={styles.titulo}>{livro.titulo}</h3>
        <p className={styles.autor}>{livro.autor}</p>
        {livro.genero && <p className={styles.genero}>{livro.genero}</p>}
      </div>
    </Link>
  );
}