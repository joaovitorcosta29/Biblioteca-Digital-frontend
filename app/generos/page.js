"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { chamarApi } from "@/lib/api";
import { useSessao } from "@/lib/sessao";
import styles from "./page.module.css";

// Rota "/generos": qualquer pessoa vê a lista; só quem está logado cadastra.
export default function Generos() {
  const { usuario } = useSessao();
  const [generos, setGeneros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroLista, setErroLista] = useState("");
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    chamarApi("/generos")
      .then((dados) => setGeneros(dados))
      .catch((e) => setErroLista(e.message))
      .finally(() => setCarregando(false));
  }, []);

  async function cadastrar(e) {
    e.preventDefault();
    setSucesso("");

    const nomeLimpo = nome.trim();
    if (!nomeLimpo) {
      setErro("O nome do gênero é obrigatório.");
      return;
    }

    setSalvando(true);
    setErro("");
    try {
      const novo = await chamarApi("/generos", { method: "POST", body: { nome: nomeLimpo } });
      setGeneros([...generos, novo]);
      setNome("");
      setSucesso("Gênero cadastrado com sucesso!");
    } catch (e) {
      setErro(e.message); // ex.: 409 "Esse gênero já existe"
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className={styles.pagina}>
      <h2 className={styles.titulo}>Gêneros</h2>

      {carregando && <Carregando texto="Carregando gêneros..." />}
      <Mensagem tipo="erro" texto={erroLista} />

      {!carregando && !erroLista && generos.length === 0 && (
        <Mensagem texto="Nenhum gênero cadastrado." />
      )}

      {generos.length > 0 && (
        <ul className={styles.lista}>
          {generos.map((g) => (
            <li key={g.id} className={styles.item}>
              {g.nome}
            </li>
          ))}
        </ul>
      )}

      {usuario ? (
        <form className={styles.form} onSubmit={cadastrar} noValidate>
          <h3 className={styles.subtitulo}>Novo gênero</h3>
          <div className={styles.linha}>
            <input
              className={`${styles.input} ${erro ? styles.invalido : ""}`}
              placeholder="Nome do gênero"
              aria-label="Nome do gênero"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
            <button type="submit" className={styles.botao} disabled={salvando}>
              {salvando ? "Cadastrando..." : "Cadastrar"}
            </button>
          </div>
          <Mensagem tipo="erro" texto={erro} />
          <Mensagem tipo="sucesso" texto={sucesso} />
        </form>
      ) : (
        <p className={styles.aviso}>
          <Link href="/login">Entre</Link> para cadastrar gêneros.
        </p>
      )}
    </div>
  );
}