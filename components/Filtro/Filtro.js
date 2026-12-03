"use client";

import styles from "./Filtro.module.css";

// Não guarda nada: quem guarda é a página. O filtro só mostra e avisa.
// generoId: o id escolhido (0 = todos). aoMudarGenero / aoMudarBusca: funções da página.
export default function Filtro({ generos, generoId, aoMudarGenero, busca, aoMudarBusca }) {
  return (
    <div className={styles.filtro}>
      <input
        type="search"
        className={styles.busca}
        placeholder="Buscar por título ou autor"
        aria-label="Buscar por título ou autor"
        value={busca}
        onChange={(e) => aoMudarBusca(e.target.value)}
      />

      <div className={styles.generos}>
        <button
          type="button"
          className={generoId === 0 ? styles.ativo : styles.opcao}
          onClick={() => aoMudarGenero(0)}
        >
          Todos
        </button>
        {generos.map((g) => (
          <button
            key={g.id}
            type="button"
            className={generoId === g.id ? styles.ativo : styles.opcao}
            onClick={() => aoMudarGenero(g.id)}
          >
            {g.nome}
          </button>
        ))}
      </div>
    </div>
  );
}