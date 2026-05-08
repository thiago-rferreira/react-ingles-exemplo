import "./globals.css";

// O metadata ajuda o Next.js a definir informações básicas da página,
// como título exibido na aba do navegador e descrição do projeto.
export const metadata = {
  title: "Herois Universe",
  description: "Exemplo simples em Next com herois, API completa e suporte a portugues e ingles."
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      {/* Todo o conteúdo da aplicação será renderizado dentro do body. */}
      <body>{children}</body>
    </html>
  );
}
