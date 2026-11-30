"use client";

import { useState } from "react";
import Mensagem from "@/components/Mensagem/Mensagem";
import { generos as generosIniciais } from "@/dados/exemplo";
import styles from "./page.module.css";

export default function Generos() {
  const [generos, setGeneros] = useState(generosIniciais);
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function cadastrar(e) {
    e.preventDefault();
    setSucesso("");

    const nomeLimpo = nome.trim();
    if (!nomeLimpo) {
      setErro("O nome do gênero é obrigatório.");
      return;
    }
    if (generos.some((g) => g.nome.toLowerCase() === nomeLimpo.toLowerCase())) {
      setErro("Esse gênero já existe.");
      return;
    }

    // Etapa 3: aqui vai o fetch com method POST em /generos
    setGeneros([...generos, { id: Date.now(), nome: nomeLimpo }]);
    setNome("");
    setErro("");
    setSucesso("Gênero cadastrado com sucesso!");
  }

  return (
    <div className={styles.pagina}>
      <h2 className={styles.titulo}>Gêneros</h2>

      {generos.length === 0 ? (
        <Mensagem texto="Nenhum gênero cadastrado." />
      ) : (
        <ul className={styles.lista}>
          {generos.map((g) => (
            <li key={g.id} className={styles.item}>
              {g.nome}
            </li>
          ))}
        </ul>
      )}

      <form className={styles.form} onSubmit={cadastrar} noValidate>
        <h3 className={styles.subtitulo}>Novo gênero</h3>
        <div className={styles.linha}>
          <input
            className={`${styles.input} ${erro ? styles.invalido : ""}`}
            placeholder="Nome do gênero"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <button type="submit" className={styles.botao}>
            Cadastrar
          </button>
        </div>
        <Mensagem tipo="erro" texto={erro} />
        <Mensagem tipo="sucesso" texto={sucesso} />
      </form>
    </div>
  );
}