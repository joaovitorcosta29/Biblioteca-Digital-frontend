import "./globals.css";
import Cabecalho from "@/components/Cabecalho/Cabecalho";

export const metadata = {
  title: "Biblioteca Digital",
  description: "Catálogo de livros da biblioteca da escola",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Cabecalho />
        <main>{children}</main>
      </body>
    </html>
  );
}