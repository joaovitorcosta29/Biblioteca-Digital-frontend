import styles from "./Mensagem.module.css";

// tipo: "info" | "erro" | "sucesso"
export default function Mensagem({ tipo = "info", texto }) {
  if (!texto) return null;
  return (
    <p className={`${styles.mensagem} ${styles[tipo]}`} role="status">
      {texto}
    </p>
  );
}