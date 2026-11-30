import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Na Régua — Grooming masculino testado na cadeira";
const description =
  "Pomadas, óleos, balms, pentes e acessórios masculinos escolhidos por barbeiro. Compre pela Shopee ou pelo Mercado Livre.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["pomada modeladora", "óleo para barba", "balm", "barbearia", "grooming masculino", "Na Régua"],
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: "Na Régua" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
