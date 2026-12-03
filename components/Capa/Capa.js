"use client";

import { useState } from "react";
import styles from "./Capa.module.css";

// Pares de cores para as capas "de mentirinha" (livros sem imagem).
const CORES = [
  ["#1d4ed8", "#1e3a8a"],
  ["#7e22ce", "#4c1d95"],
  ["#0f766e", "#134e4a"],
  ["#b45309", "#78350f"],
  ["#be123c", "#881337"],
  ["#4d7c0f", "#365314"],
];

// Mostra a capa do livro. Sem capa_url (ou se a imagem não carregar),
// desenha uma capa colorida com o título e o autor.
export default function Capa({ livro }) {
  const [urlComErro, setUrlComErro] = useState(null);
  const temImagem = livro.capa_url && livro.capa_url !== urlComErro;

  if (temImagem) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={styles.imagem}
        src={livro.capa_url}
        alt={`Capa de ${livro.titulo}`}
        loading="lazy"
        onError={() => setUrlComErro(livro.capa_url)}
      />
    );
  }

  const [cor1, cor2] = CORES[livro.id % CORES.length];
  return (
    <div
      className={styles.semImagem}
      style={{ background: `linear-gradient(160deg, ${cor1}, ${cor2})` }}
      role="img"
      aria-label={`Capa de ${livro.titulo}`}
    >
      <span className={styles.tituloCapa}>{livro.titulo}</span>
      <span className={styles.autorCapa}>{livro.autor}</span>
    </div>
  );
}