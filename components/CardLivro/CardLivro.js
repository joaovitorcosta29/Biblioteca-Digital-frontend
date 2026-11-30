import Link from "next/link";
import styles from "./CardLivro.module.css";

export default function CardLivro({ livro }) {
  return (
    <Link href={`/livros/${livro.id}`} className={styles.card}>
      <div className={styles.capa}>
        {livro.capa_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={livro.capa_url} alt={`Capa de ${livro.titulo}`} />
        ) : (
          <span className={styles.semCapa}>Sem capa</span>
        )}
      </div>
      <div className={styles.info}>
        <h3 className={styles.titulo}>{livro.titulo}</h3>
        <p className={styles.autor}>{livro.autor}</p>
        {livro.genero && <p className={styles.genero}>{livro.genero}</p>}
        <span
          className={`${styles.etiqueta} ${
            livro.disponivel ? styles.disponivel : styles.emprestado
          }`}
        >
          {livro.disponivel ? "Disponível" : "Emprestado"}
        </span>
      </div>
    </Link>
  );
}