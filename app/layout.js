import { Suspense } from "react";
import Cabecalho from "@/components/Cabecalho/Cabecalho";
import Carregando from "@/components/Carregando/Carregando";
import "./globals.css";

export const metadata = {
  title: "Biblioteca Digital",
  description: "Catálogo de livros da biblioteca da escola",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Suspense fallback={<Carregando />}>
          <Cabecalho />
          <main>{children}</main>
        </Suspense>
      </body>
    </html>
  );
}