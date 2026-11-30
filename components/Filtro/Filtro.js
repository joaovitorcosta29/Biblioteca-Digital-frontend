"use client";

import styles from "./Filtro.module.css";

export default function Filtro({ generos, generoId, onGenero, busca, onBusca }) {
  return (
    <div className={styles.filtro}>
      <input
        type="search"
        className={styles.campo}
        placeholder="Buscar por título ou autor"
        value={busca}
        onChange={(e) => onBusca(e.target.value)}
      />
      <select
        className={styles.campo}
        value={generoId}
        onChange={(e) => onGenero(e.target.value)}
      >
        <option value="">Todos os gêneros</option>
        {generos.map((g) => (
          <option key={g.id} value={g.id}>
            {g.nome}
          </option>
        ))}
      </select>
    </div>
  );
}