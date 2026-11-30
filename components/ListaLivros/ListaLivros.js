import CardLivro from "@/components/CardLivro/CardLivro";
import Mensagem from "@/components/Mensagem/Mensagem";
import styles from "./ListaLivros.module.css";

export default function ListaLivros({ livros }) {
  if (livros.length === 0) {
    return <Mensagem texto="Nenhum livro encontrado." />;
  }

  return (
    <div className={styles.lista}>
      {livros.map((livro) => (
        <CardLivro key={livro.id} livro={livro} />
      ))}
    </div>
  );
}