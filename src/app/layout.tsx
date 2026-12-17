import type { Metadata, Viewport } from "next";
import { Gabarito, Instrument_Sans } from "next/font/google";

import { Anker } from "@/components/Anker";
import { MausZiehen } from "@/components/MausZiehen";
import { NurWebsite } from "@/components/NurWebsite";
import { Projektfenster } from "@/components/Projektfenster";
import { Fusszeile, Kopfzeile } from "@/components/Rahmen";
import { SanfteKlappen } from "@/components/SanfteKlappen";
import { Vergleichsleiste } from "@/components/Vergleich";
import { BAEDERZAHL } from "@/lib/katalog";

import "./globals.css";

const titel = Gabarito({ variable: "--font-titel", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const text = Instrument_Sans({ variable: "--font-text", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

/* Entwürfe werden nicht indexiert: erst nach Freigabe von Sortiment,
   Preisen und Domain SITE_INDEX=1 setzen. */
const indexieren = process.env.SITE_INDEX === "1";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://badexperte.vercel.app"),
  title: { default: "Badexperte Frankfurt | Wunschbad auswählen und anfragen", template: "%s | Badexperte Frankfurt" },
  description: "Entdecke passende Badezimmer, Ausstattung und individuelle Erweiterungen. Unverbindlich anfragen und Machbarkeit prüfen lassen.",
  robots: indexieren ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: `${BAEDERZAHL}. Ein Lieblingsbad.`,
    description: "Aussuchen. Anpassen. Anfragen. Dein neues Badezimmer in Frankfurt.",
    images: ["/bilder/musterbad/isabella.webp"],
    locale: "de_DE",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#2B2D2E" };

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${titel.variable} ${text.variable}`} data-scroll-behavior="smooth" lang="de">
      <body className="antialiased">
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3 focus:font-bold" href="#inhalt">
          Zum Inhalt springen
        </a>
        <NurWebsite>
          <Kopfzeile />
        </NurWebsite>
        {children}
        <NurWebsite>
          <Fusszeile />
          <Vergleichsleiste />
          <Projektfenster />
          <Anker />
          <MausZiehen />
        </NurWebsite>
        <SanfteKlappen />
      </body>
    </html>
  );
}
