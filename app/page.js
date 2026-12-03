"use client";

import { useEffect, useState } from "react";
import Filtro from "@/components/Filtro/Filtro";
import ListaLivros from "@/components/ListaLivros/ListaLivros";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { chamarApi } from "@/lib/api";
import styles from "./page.module.css";

// tira acentos e deixa minúsculo: "Código" e "codigo" passam a ser iguais na busca
const simplificar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Rota "/": o catálogo. A página guarda o estado; os componentes só mostram.
export default function PaginaInicial() {
  const [livros, setLivros] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [generoId, setGeneroId] = useState(0); // 0 = todos
  const [busca, setBusca] = useState("");

  useEffect(() => {
    Promise.all([chamarApi("/livros"), chamarApi("/generos")])
      .then(([listaLivros, listaGeneros]) => {
        setLivros(listaLivros);
        setGeneros(listaGeneros);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  // derivar em vez de guardar: a lista filtrada é calculada a cada render
  const termo = simplificar(busca.trim());
  const visiveis = livros.filter((livro) => {
    const noGenero = generoId === 0 || livro.genero_id === generoId;
    const naBusca =
      termo === "" ||
      simplificar(livro.titulo).includes(termo) ||
      simplificar(livro.autor).includes(termo);
    return noGenero && naBusca;
  });

  return (
    <div className={styles.pagina}>
      <h1 className={styles.titulo}>Catálogo de livros</h1>
      <p className={styles.subtitulo}>Encontre o próximo livro e veja se ele está disponível.</p>

      {carregando && <Carregando texto="Carregando livros..." />}
      <Mensagem tipo="erro" texto={erro} />

      {!carregando && !erro && (
        <>
          <Filtro
            generos={generos}
            generoId={generoId}
            aoMudarGenero={setGeneroId}
            busca={busca}
            aoMudarBusca={setBusca}
          />
          <ListaLivros livros={visiveis} />
        </>
      )}
    </div>
  );
}