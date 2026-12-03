"use client";

import { useState } from "react";
import Link from "next/link";
import Campo from "@/components/Campo/Campo";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import styles from "./FormLivro.module.css";

const vazio = {
  titulo: "",
  autor: "",
  ano: "",
  isbn: "",
  sinopse: "",
  capa_url: "",
  genero_id: "",
  disponivel: true,
};

function prepararInicial(livro) {
  if (!livro) return vazio;
  return {
    titulo: livro.titulo ?? "",
    autor: livro.autor ?? "",
    ano: livro.ano ?? "",
    isbn: livro.isbn ?? "",
    sinopse: livro.sinopse ?? "",
    capa_url: livro.capa_url ?? "",
    genero_id: livro.genero_id ?? "",
    disponivel: livro.disponivel ?? true,
  };
}

function validar(v) {
  const erros = {};
  const anoAtual = new Date().getFullYear();

  if (!v.titulo.trim()) erros.titulo = "O título é obrigatório.";
  if (!v.autor.trim()) erros.autor = "O autor é obrigatório.";
  if (v.genero_id === "") erros.genero_id = "Escolha um gênero.";

  if (v.ano !== "") {
    const ano = Number(v.ano);
    if (!Number.isInteger(ano) || ano < 1500 || ano > anoAtual) {
      erros.ano = `O ano deve estar entre 1500 e ${anoAtual}.`;
    }
  }

  if (v.isbn.trim() !== "") {
    const digitos = v.isbn.replace(/[-\s]/g, "");
    if (!/^(\d{10}|\d{13})$/.test(digitos)) {
      erros.isbn = "O ISBN deve ter 10 ou 13 dígitos.";
    }
  }

  return erros;
}

export default function FormLivro({
  titulo,
  valoresIniciais,
  generos,
  onSalvar,
  textoBotao = "Salvar",
  sucesso = "",
}) {
  const [valores, setValores] = useState(prepararInicial(valoresIniciais));
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  function alterar(e) {
    const { name, value, type, checked } = e.target;
    setValores({ ...valores, [name]: type === "checkbox" ? checked : value });
  }

  async function enviar(e) {
    e.preventDefault();
    const novosErros = validar(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    setSalvando(true);
    setMensagem("");
    try {
      await onSalvar({
        titulo: valores.titulo.trim(),
        autor: valores.autor.trim(),
        ano: valores.ano === "" ? null : Number(valores.ano),
        isbn: valores.isbn.replace(/[-\s]/g, "") || null,
        sinopse: valores.sinopse.trim() || null,
        capa_url: valores.capa_url.trim() || null,
        genero_id: Number(valores.genero_id),
        disponivel: valores.disponivel,
      });
    } catch (erro) {
      setMensagem(erro.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className={styles.pagina}>
      <h2 className={styles.titulo}>{titulo}</h2>

      <form className={styles.form} onSubmit={enviar} noValidate>
        <Campo
          rotulo="Título *"
          id="titulo"
          name="titulo"
          value={valores.titulo}
          onChange={alterar}
          erro={erros.titulo}
        />

        <Campo
          rotulo="Autor *"
          id="autor"
          name="autor"
          value={valores.autor}
          onChange={alterar}
          erro={erros.autor}
        />

        <Campo
          rotulo="Gênero *"
          id="genero_id"
          name="genero_id"
          value={valores.genero_id}
          onChange={alterar}
          erro={erros.genero_id}
        >
          <option value="">Escolha...</option>
          {generos.map((g) => (
            <option key={g.id} value={g.id}>
              {g.nome}
            </option>
          ))}
        </Campo>

        <Campo
          rotulo="Ano"
          id="ano"
          name="ano"
          type="number"
          value={valores.ano}
          onChange={alterar}
          erro={erros.ano}
        />

        <Campo
          rotulo="ISBN (10 ou 13 dígitos)"
          id="isbn"
          name="isbn"
          value={valores.isbn}
          onChange={alterar}
          erro={erros.isbn}
        />

        <Campo
          rotulo="Endereço da capa (URL)"
          id="capa_url"
          name="capa_url"
          value={valores.capa_url}
          onChange={alterar}
        />

        <Campo
          rotulo="Sinopse"
          id="sinopse"
          name="sinopse"
          multilinha
          value={valores.sinopse}
          onChange={alterar}
        />

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            name="disponivel"
            checked={valores.disponivel}
            onChange={alterar}
          />
          Disponível para empréstimo
        </label>

        <Mensagem tipo="erro" texto={mensagem} />
        <Mensagem tipo="sucesso" texto={sucesso} />

        <div className={styles.acoes}>
          <Botao type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : textoBotao}
          </Botao>
          <Link href="/" className={styles.cancelar}>
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
