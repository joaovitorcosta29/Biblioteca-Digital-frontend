import Link from "next/link";
import styles from "./Cabecalho.module.css";

export default function Cabecalho() {
  return (
    <header className={styles.cabecalho}>
      <div className={styles.conteudo}>
        <Link href="/" className={styles.logo}>
          📚 Biblioteca Digital
        </Link>
        <nav className={styles.menu}>
          <Link href="/">Livros</Link>
          <Link href="/generos">Gêneros</Link>
          <Link href="/login">Entrar</Link>
        </nav>
      </div>
    </header>
  );
}