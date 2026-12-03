"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSessao, sair } from "@/lib/sessao";
import styles from "./Cabecalho.module.css";

export default function Cabecalho() {
  const caminho = usePathname(); // a rota atual, ex.: "/generos"
  const router = useRouter();
  const { usuario } = useSessao();

  // "Novo livro" só aparece para quem está logado
  const links = [
    { href: "/", texto: "Livros" },
    { href: "/generos", texto: "Gêneros" },
    ...(usuario ? [{ href: "/livros/novo", texto: "Novo livro" }] : []),
  ];

  const fazerLogout = () => {
    sair();
    router.push("/");
  };

  return (
    <header className={styles.cabecalho}>
      <div className={styles.conteudo}>
        <Link href="/" className={styles.logo}>
          📚 Biblioteca Digital
        </Link>
        <nav className={styles.menu}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={caminho === link.href ? styles.ativo : styles.link}
            >
              {link.texto}
            </Link>
          ))}
          {usuario ? (
            <>
              <span className={styles.ola}>Olá, {usuario.nome}</span>
              <button type="button" className={styles.sair} onClick={fazerLogout}>
                Sair
              </button>
            </>
          ) : (
            <Link href="/login" className={styles.link}>
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}