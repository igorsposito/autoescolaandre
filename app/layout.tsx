import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { site, siteUrl } from "@/lib/site";
import { jsonLd } from "@/lib/schema";

const titulo = "Autoescola em Ipatinga | CNH carro e moto | Autoescola André";
const descricao =
  "CNH de carro e moto em Ipatinga/MG: primeira habilitação, adição de categoria e renovação. Aulas teóricas e práticas na Av. Macapá, 655. Fale no WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: titulo,
  description: descricao,
  keywords: [
    "autoescola em Ipatinga",
    "CNH em Ipatinga",
    "habilitação carro e moto Ipatinga",
    "primeira habilitação Ipatinga",
    "adição de categoria Ipatinga",
    "renovação de CNH Ipatinga",
    "autoescola Veneza Ipatinga",
    "autoescola Canaã Ipatinga",
  ],
  applicationName: site.nome,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.nome,
    title: titulo,
    description: descricao,
    images: [{ url: site.og, width: 1200, height: 630, alt: "Autoescola André: CNH de carro e moto em Ipatinga/MG" }],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
    images: [site.og],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B3A8C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-lg bg-amarelo px-4 py-3 font-display font-semibold text-azul-escuro transition-transform focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  );
}
