"use client";

import { useState } from "react";

import { ARTEN, AUSSTATTUNG_HINWEIS, KOLLEKTIONEN, MODELLE, PREISGRENZEN, euro, raumlabel, type Klasse } from "@/lib/katalog";
import { FILTER_LEER, filtere, passtFilter, setze, zurKollektion } from "@/lib/projekt";

import { FELD, Foto, KNOPF } from "./Teile";

/** Suche im Kopf der Startseite: setzt die Filter der Kollektion */
export function Suche() {
  const [klasse, setKlasse] = useState<Klasse | "">("");
  const [art, setArt] = useState("");
  const [bis, setBis] = useState(0);
  const filter = { ...FILTER_LEER, klasse, art, preis: bis };
  const anzahl = MODELLE.filter((m) => passtFilter(m, filter, [])).length;

  const suchen = (e: React.FormEvent) => {
    e.preventDefault();
    /* die Antworten gelten auch in der LiveBeratung, dort fragt niemand noch einmal */
    setze((p) => ({
      filter,
      ...(klasse ? { raum: raumlabel(klasse) } : {}),
      beratung: { ...p.beratung, ...(klasse ? { raum: raumlabel(klasse) } : {}), ...(art ? { art } : {}), ...(bis ? { budget: bis } : {}) },
    }));
    zurKollektion();
  };

  return (
    <form className="rounded-foto bg-white p-4 shadow-[0_2px_14px_rgb(28_30_31/0.1)] sm:p-5" onSubmit={suchen}>
      <h2 className="kopf text-[1.35rem]">Finde dein Lieblingsbad.</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Wie groß ist dein Badezimmer?
          <select className={`${FELD} mt-1 text-base font-medium`} onChange={(e) => setKlasse(e.target.value as Klasse | "")} value={klasse}>
            <option value="">Weiß ich noch nicht</option>
            {KOLLEKTIONEN.map((k) => (
              <option key={k.klasse} value={k.klasse}>
                {raumlabel(k.klasse)}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Was wünschst du dir?
          <select className={`${FELD} mt-1 text-base font-medium`} onChange={(e) => setArt(e.target.value)} value={art}>
            <option value="">Noch offen</option>
            {ARTEN.map((a) => (
              <option key={a.wert} value={a.wert}>
                {a.label === "Beides" ? "Dusche und Wanne" : a.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Dein Budget für die Ausstattung (optional)
          <select className={`${FELD} mt-1 text-base font-medium`} onChange={(e) => setBis(Number(e.target.value))} value={bis}>
            <option value={0}>Offen</option>
            {PREISGRENZEN.map((p) => (
              <option key={p} value={p}>
                bis {euro(p)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button className={`${KNOPF} mt-4 w-full text-[1.05rem]`} type="submit">
        Passende Bäder entdecken
      </button>
      <p aria-live="polite" className="mt-2 text-sm text-leise">
        {anzahl ? `${anzahl} ${anzahl === 1 ? "Musterbad passt" : "Musterbäder passen"} gerade.` : "Dazu haben wir noch kein Musterbad. Wir beraten dich gerne persönlich."}
      </p>
    </form>
  );
}

/** Die drei Raumgrößen: setzen den Filter und führen zur Kollektion */
export function Klassen() {
  return (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-5">
      {KOLLEKTIONEN.map((k) => {
        const baeder = MODELLE.filter((m) => m.klasse === k.klasse);
        const m = baeder[1] ?? baeder[0];
        return (
          <li key={k.klasse}>
            <button
              className="group flex h-full w-full items-stretch overflow-hidden rounded-foto border-[1.5px] border-linie bg-white text-left transition-colors hover:border-anthrazit focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit"
              onClick={() => {
                filtere({ ...FILTER_LEER, klasse: k.klasse });
                zurKollektion();
              }}
              type="button"
            >
              <span className="relative block w-28 shrink-0 sm:w-36 md:w-28 xl:w-36">{m && <Foto bild={m.bild} sizes="150px" />}</span>
              <span className="min-w-0 flex-1 p-3.5">
                <span className="block text-sm font-semibold text-leise">
                  {k.klasse} · {k.groesse}
                </span>
                <span className="kopf block text-[1.3rem] group-hover:underline group-hover:underline-offset-4">{k.name}</span>
                <span className="mt-1 block text-[0.95rem] leading-snug">{k.text}</span>
                <span className="mt-2 block text-sm">
                  <strong className="text-base">{euro(k.preis)}</strong> Beispielpreis. {AUSSTATTUNG_HINWEIS}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
