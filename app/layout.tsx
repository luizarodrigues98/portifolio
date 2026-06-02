import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luiza Rodrigues — Desenvolvedora de Software",
  description:
    "Portfólio de Luiza Rodrigues, desenvolvedora full stack com foco em Ruby on Rails, Next.js e APIs REST. Fortaleza, CE.",
  openGraph: {
    title: "Luiza Rodrigues — Desenvolvedora de Software",
    description: "Ruby on Rails · Next.js · APIs REST · Fortaleza, CE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
