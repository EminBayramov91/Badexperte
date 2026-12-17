"use client";

import Link from "next/link";
import { useState } from "react";

import { DATENSCHUTZ, IMPRESSUM, TELEFON, TELEFON_LINK } from "@/lib/inhalt";
import { FILTER_LEER, filtere, useProjekt } from "@/lib/projekt";

import { TerminKnopf } from "./Knoepfe";
import { Herz, RAHMEN } from "./Teile";

const WEGE = [
  ["Badkollektion", "/#kollektion"],
  ["Leistungen", "/#technik"],
  ["LiveBeratung", "/#beratung"],
  ["Badwissen", "/#wissen"],
] as const;

export function Wortmarke({ className = "text-[1.75rem]" }: { className?: string }) {
  return (
    <span className={`kopf font-extrabold tracking-[-0.03em] ${className}`}>
      badexperte<span className="text-lime">.</span>
    </span>
  );
}

export function Kopfzeile() {
  const { favoriten } = useProjekt();
  const [menue, setMenue] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-anthrazit text-white" onKeyDown={(e) => e.key === "Escape" && setMenue(false)}>
      <div className={`${RAHMEN} flex h-[68px] items-center justify-between gap-4`}>
        <Link aria-label="badexperte. – zur Startseite" href="/" onClick={() => setMenue(false)}>
          <Wortmarke className="block text-[1.7rem]" />
          <span className="block text-[0.72rem] font-medium leading-tight text-white/85">Bad kann so einfach sein.</span>
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden gap-7 font-semibold xl:flex">
          {WEGE.map(([t, z]) => (
            <Link className="py-2 hover:underline hover:underline-offset-8" href={z} key={z}>
              {t}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            aria-label={`Favoriten anzeigen, ${favoriten.length} gespeichert`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 font-bold hover:underline hover:underline-offset-8"
            href="/#kollektion"
            onClick={() => filtere({ ...FILTER_LEER, nurFavoriten: favoriten.length > 0 })}
          >
            <Herz voll={favoriten.length > 0} />
            {favoriten.length}
          </Link>
          <div className="hidden lg:block">
            <TerminKnopf />
          </div>
          <button
            aria-controls="menue"
            aria-expanded={menue}
            className="min-h-11 rounded-knopf border-[1.5px] border-white px-3.5 font-semibold max-[359px]:px-2 max-[359px]:text-sm xl:hidden"
            onClick={() => setMenue(!menue)}
            type="button"
          >
            {menue ? "Schließen" : "Menü"}
          </button>
        </div>
      </div>
      {menue && (
        <nav aria-label="Menü" className={`${RAHMEN} absolute inset-x-0 top-full bg-anthrazit pb-5 xl:hidden`} id="menue">
          {[...WEGE, ["Vor-Ort-Termin", "/#anfrage"] as const].map(([t, z]) => (
            <Link className="kopf flex min-h-14 items-center border-t border-white/20 text-[1.35rem] hover:underline hover:underline-offset-8" href={z} key={z} onClick={() => setMenue(false)}>
              {t}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Fusszeile() {
  return (
    <footer className="bg-anthrazit pb-28 pt-14 text-white lg:pb-16">
      <div className={`${RAHMEN} grid gap-10 md:grid-cols-[1.5fr_1fr]`}>
        <div>
          <p className="kopf text-[2.2rem] sm:text-[3rem]">
            Bad kann so einfach sein<span className="text-lime">.</span>
          </p>
          <p className="mt-4 text-white/85">Ein Angebot der RADEX Objektmanagement GmbH</p>
          <p className="mt-6 max-w-[520px] text-sm text-white/75">
            Vorschau: geplantes Sortiment, Beispielpreise nur für die Ausstattung, Musterbäder als Visualisierung. Verbindlich ist erst das schriftliche Gesamtangebot.
          </p>
        </div>
        <div className="md:text-right">
          <a className="kopf inline-flex min-h-11 items-center text-[1.6rem]" href={TELEFON_LINK}>
            {TELEFON}
          </a>
          <nav aria-label="Rechtliches" className="mt-2 flex flex-wrap gap-x-6 font-semibold md:justify-end">
            <Link className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8" href="/#anfrage">
              Kontakt
            </Link>
            <a className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8" href={IMPRESSUM}>
              Impressum
            </a>
            <a className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8" href={DATENSCHUTZ}>
              Datenschutz
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
