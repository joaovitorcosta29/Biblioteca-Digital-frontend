"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Mensagem from "@/components/Mensagem/Mensagem";
import styles from "./page.module.css";

function validar({ email, senha }) {
  const erros = {};
  if (!email.trim()) erros.email = "O e-mail é obrigatório.";
  else if (!/^\S+@\S+\.\S+$/.test(email.trim())) erros.email = "Informe um e-mail válido.";
  if (!senha) erros.senha = "A senha é obrigatória.";
  return erros;
}

export default function Login() {
  const router = useRouter();
  const [valores, setValores] = useState({ email: "", senha: "" });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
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
    // Etapa 3: aqui vai o fetch com POST em /login, guardar o token
    // no localStorage e mostrar em erroGeral a mensagem se der 401.
    console.log("Login:", valores.email);
    setEnviando(false);
    router.push("/");
  }

  return (
    <div className={styles.pagina}>
      <h2 className={styles.titulo}>Entrar</h2>

      <form className={styles.form} onSubmit={enviar} noValidate>
        <label className={styles.campo}>
          <span className={styles.rotulo}>E-mail</span>
          <input
            name="email"
            type="email"
            className={`${styles.input} ${erros.email ? styles.invalido : ""}`}
            value={valores.email}
            onChange={alterar}
          />
          {erros.email && <span className={styles.erro}>{erros.email}</span>}
        </label>

        <label className={styles.campo}>
          <span className={styles.rotulo}>Senha</span>
          <input
            name="senha"
            type="password"
            className={`${styles.input} ${erros.senha ? styles.invalido : ""}`}
            value={valores.senha}
            onChange={alterar}
          />
          {erros.senha && <span className={styles.erro}>{erros.senha}</span>}
        </label>

        <Mensagem tipo="erro" texto={erroGeral} />

        <button type="submit" className={styles.botao} disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className={styles.rodape}>
        Não tem conta? <Link href="/cadastro">Cadastre-se</Link>
      </p>
    </div>
  );
}