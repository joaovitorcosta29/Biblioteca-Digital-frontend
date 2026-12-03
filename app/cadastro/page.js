"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Mensagem from "@/components/Mensagem/Mensagem";
import { chamarApi } from "@/lib/api";
import styles from "./page.module.css";

function validar({ nome, email, senha, confirmar }) {
  const erros = {};
  if (!nome.trim()) erros.nome = "O nome é obrigatório.";
  if (!email.trim()) erros.email = "O e-mail é obrigatório.";
  else if (!/^\S+@\S+\.\S+$/.test(email.trim())) erros.email = "Informe um e-mail válido.";
  if (!senha) erros.senha = "A senha é obrigatória.";
  else if (senha.length < 6) erros.senha = "A senha deve ter pelo menos 6 caracteres.";
  if (confirmar !== senha) erros.confirmar = "As senhas não são iguais.";
  return erros;
}

export default function Cadastro() {
  const router = useRouter();
  const [valores, setValores] = useState({ nome: "", email: "", senha: "", confirmar: "" });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [enviando, setEnviando] = useState(false);

  function alterar(e) {
    setValores({ ...valores, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setErroGeral("");

    const novosErros = validar(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    setEnviando(true);
    try {
      // envia só { nome, email, senha }: o "confirmar" fica no front
      await chamarApi("/usuarios", {
        method: "POST",
        body: {
          nome: valores.nome.trim(),
          email: valores.email.trim(),
          senha: valores.senha,
        },
      });
      setSucesso("Conta criada com sucesso! Redirecionando para o login...");
      setTimeout(() => router.push("/login"), 1200);
    } catch (e) {
      setErroGeral(e.message); // ex.: 409 "Este e-mail já está cadastrado"
      setEnviando(false);
    }
  }

  const classe = (campo) => `${styles.input} ${erros[campo] ? styles.invalido : ""}`;

  return (
    <div className={styles.pagina}>
      <h2 className={styles.titulo}>Criar conta</h2>

      <form className={styles.form} onSubmit={enviar} noValidate>
        <label className={styles.campo}>
          <span className={styles.rotulo}>Nome</span>
          <input name="nome" className={classe("nome")} value={valores.nome} onChange={alterar} />
          {erros.nome && <span className={styles.erro}>{erros.nome}</span>}
        </label>

        <label className={styles.campo}>
          <span className={styles.rotulo}>E-mail</span>
          <input name="email" type="email" className={classe("email")} value={valores.email} onChange={alterar} />
          {erros.email && <span className={styles.erro}>{erros.email}</span>}
        </label>

        <label className={styles.campo}>
          <span className={styles.rotulo}>Senha</span>
          <input name="senha" type="password" className={classe("senha")} value={valores.senha} onChange={alterar} />
          {erros.senha && <span className={styles.erro}>{erros.senha}</span>}
        </label>

        <label className={styles.campo}>
          <span className={styles.rotulo}>Confirmar senha</span>
          <input name="confirmar" type="password" className={classe("confirmar")} value={valores.confirmar} onChange={alterar} />
          {erros.confirmar && <span className={styles.erro}>{erros.confirmar}</span>}
        </label>

        <Mensagem tipo="erro" texto={erroGeral} />
        <Mensagem tipo="sucesso" texto={sucesso} />

        <button type="submit" className={styles.botao} disabled={enviando}>
          {enviando ? "Criando..." : "Criar conta"}
        </button>
      </form>

      <p className={styles.rodape}>
        Já tem conta? <Link href="/login">Entrar</Link>
      </p>
    </div>
  );
}