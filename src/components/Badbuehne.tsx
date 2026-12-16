"use client";

import Link from "next/link";
import { useState } from "react";

import { AUSSTATTUNG_HINWEIS, KOLLEKTIONEN, MODELLE, euro, flaeche, kollektion, modell, type Modell } from "@/lib/katalog";
import { setze } from "@/lib/projekt";

import { Badraum } from "./Badraum";
import { CHIP, KNOPF, KONTUR } from "./Teile";

/** Preis der Ausstattung mit allem, was direkt daneben stehen muss */
export function Ausstattungspreis({ m }: { m: Modell }) {
  return (
    <div>
      <p className="text-sm font-semibold text-leise">{m.status === "freigegeben" ? "Ausstattungspaket" : "Ausstattungspaket, Beispielpreis"}</p>
      <p className="kopf text-[2.5rem] font-extrabold">{euro(kollektion(m.klasse).preis)}</p>
      <p className="font-bold">{AUSSTATTUNG_HINWEIS}</p>
      <p className="mt-1 text-sm text-leise">Inklusive Mehrwertsteuer. Fliesen und Lieferkosten stehen noch nicht fest und kommen im Angebot dazu.</p>
    </div>
  );
}

/** Die drei Kollektionen auf der Startseite: Größe wählen, Bad wählen, umsehen */
export function Badbuehne() {
  const [slug, setSlug] = useState(MODELLE[0].slug);
  const m = modell(slug)!;
  const k = kollektion(m.klasse);

  return (
    <div className="mt-9">
      <div aria-label="Kollektion nach Raumgröße" className="grid gap-2 sm:grid-cols-3 sm:gap-3" role="group">
        {KOLLEKTIONEN.map((x) => (
          <button
            aria-pressed={x.klasse === m.klasse}
            className="rounded-foto border-[1.5px] border-linie bg-white px-4 py-3 text-left transition-colors hover:border-anthrazit aria-pressed:border-anthrazit aria-pressed:bg-anthrazit aria-pressed:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit sm:px-5 sm:py-4"
            key={x.klasse}
            onClick={() => setSlug(MODELLE.find((y) => y.klasse === x.klasse)!.slug)}
            type="button"
          >
            <span className="kopf block text-[1.3rem] lg:text-[1.6rem]">{x.name}</span>
            <span className="block text-[0.95rem]">
              {x.klasse}, {x.groesse}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div className="max-w-[620px]">
          <p className="text-lg">{k.text}</p>
          <div aria-label="Musterbad" className="mt-4 flex flex-wrap gap-2" role="group">
            {MODELLE.filter((x) => x.klasse === m.klasse).map((x) => (
              <button aria-pressed={x.slug === slug} className={CHIP} key={x.slug} onClick={() => setSlug(x.slug)} type="button">
                Bad {x.name}
              </button>
            ))}
          </div>
          <p className="mt-3">
            {m.text} {flaeche(m)}.
          </p>
        </div>
        <Ausstattungspreis m={m} />
      </div>

      <div className="mt-6">
        <Badraum key={slug} m={m} />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Link className={KNOPF} href="/#anfrage" onClick={() => setze({ modell: slug })}>
          Bad {m.name} anfragen
        </Link>
        <Link className={KONTUR} href={`/bad/${slug}`}>
          Einbau und Wünsche ansehen
        </Link>
      </div>
    </div>
  );
}
