"use client";

import { useState } from "react";
import Link from "next/link";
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

// A API pode devolver null em campos opcionais; o formulário usa "" no lugar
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

function Campo({ rotulo, erro, children }) {
  return (
    <label className={styles.campo}>
      <span className={styles.rotulo}>{rotulo}</span>
      {children}
      {erro && <span className={styles.erro}>{erro}</span>}
    </label>
  );
}

export default function FormLivro({
  titulo,
  valoresIniciais,
  generos,
  onSalvar,
  textoBotao = "Salvar",
  enviando = false,
  erroGeral = "",
  sucesso = "",
}) {
  const [valores, setValores] = useState(prepararInicial(valoresIniciais));
  const [erros, setErros] = useState({});

  function alterar(e) {
    const { name, value, type, checked } = e.target;
    setValores({ ...valores, [name]: type === "checkbox" ? checked : value });
  }

  function enviar(e) {
    e.preventDefault();
    const novosErros = validar(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    onSalvar({
      titulo: valores.titulo.trim(),
      autor: valores.autor.trim(),
      ano: valores.ano === "" ? null : Number(valores.ano),
      isbn: valores.isbn.replace(/[-\s]/g, "") || null,
      sinopse: valores.sinopse.trim() || null,
      capa_url: valores.capa_url.trim() || null,
      genero_id: valores.genero_id === "" ? null : Number(valores.genero_id),
      disponivel: valores.disponivel,
    });
  }

  const classe = (campo) =>
    `${styles.input} ${erros[campo] ? styles.invalido : ""}`;

  return (
    <div className={styles.pagina}>
      <h2 className={styles.titulo}>{titulo}</h2>

      <form className={styles.form} onSubmit={enviar} noValidate>
        <Campo rotulo="Título *" erro={erros.titulo}>
          <input name="titulo" className={classe("titulo")} value={valores.titulo} onChange={alterar} />
        </Campo>

        <Campo rotulo="Autor *" erro={erros.autor}>
          <input name="autor" className={classe("autor")} value={valores.autor} onChange={alterar} />
        </Campo>

        <Campo rotulo="Gênero">
          <select name="genero_id" className={styles.input} value={valores.genero_id} onChange={alterar}>
            <option value="">Sem gênero</option>
            {generos.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nome}
              </option>
            ))}
          </select>
        </Campo>

        <Campo rotulo="Ano" erro={erros.ano}>
          <input name="ano" type="number" className={classe("ano")} value={valores.ano} onChange={alterar} />
        </Campo>

        <Campo rotulo="ISBN (10 ou 13 dígitos)" erro={erros.isbn}>
          <input name="isbn" className={classe("isbn")} value={valores.isbn} onChange={alterar} />
        </Campo>

        <Campo rotulo="Endereço da capa (URL)">
          <input name="capa_url" className={styles.input} value={valores.capa_url} onChange={alterar} />
        </Campo>

        <Campo rotulo="Sinopse">
          <textarea name="sinopse" rows={4} className={styles.input} value={valores.sinopse} onChange={alterar} />
        </Campo>

        <label className={styles.checkbox}>
          <input type="checkbox" name="disponivel" checked={valores.disponivel} onChange={alterar} />
          Disponível para empréstimo
        </label>

        <Mensagem tipo="erro" texto={erroGeral} />
        <Mensagem tipo="sucesso" texto={sucesso} />

        <div className={styles.acoes}>
          <button type="submit" className={styles.botao} disabled={enviando}>
            {enviando ? "Salvando..." : textoBotao}
          </button>
          <Link href="/" className={styles.cancelar}>
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}