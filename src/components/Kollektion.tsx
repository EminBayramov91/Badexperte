"use client";

import Link from "next/link";

import { ARTEN, KOLLEKTIONEN, MODELLE, PREISGRENZEN, STILE, euro, flaeche, groesse, kollektion, passtArt, preis, type Klasse, type Modell, type Stil } from "@/lib/katalog";
import { FILTER_LEER, VERGLEICH_MAX, favorit, filtere, useProjekt, vergleichen } from "@/lib/projekt";

import { Badbild } from "./Raumbild";
import { CHIP, FELD, Herz, KONTUR, Schild } from "./Teile";

export function Herzknopf({ m, className = "" }: { m: Modell; className?: string }) {
  const { favoriten } = useProjekt();
  const drin = favoriten.includes(m.slug);
  return (
    <button
      aria-label={drin ? `Bad ${m.name} aus Favoriten entfernen` : `Bad ${m.name} als Favorit merken`}
      aria-pressed={drin}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-anthrazit transition-colors hover:bg-hell focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit ${className}`}
      onClick={() => favorit(m.slug)}
      type="button"
    >
      <Herz voll={drin} />
    </button>
  );
}

export function Vergleichshaken({ m }: { m: Modell }) {
  const { vergleich } = useProjekt();
  const drin = vergleich.includes(m.slug);
  const voll = !drin && vergleich.length >= VERGLEICH_MAX;
  return (
    <label className={`inline-flex min-h-11 items-center gap-2.5 text-[0.95rem] font-medium ${voll ? "text-leise" : ""}`}>
      <input checked={drin} className="h-5 w-5 accent-anthrazit" disabled={voll} onChange={() => vergleichen(m.slug)} type="checkbox" />
      {voll ? `Höchstens ${VERGLEICH_MAX} vergleichen` : "Vergleichen"}
    </label>
  );
}

export function Karte({ m, sizes = "(min-width: 1024px) 420px, (min-width: 480px) 50vw, 100vw" }: { m: Modell; sizes?: string }) {
  return (
    <article className="group relative flex flex-col" data-modell={m.slug}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-foto bg-linie">
        <Badbild m={m} rand="px-[6%] pb-14 pt-3" sizes={sizes} />
        <span className="absolute left-2.5 top-2.5 rounded bg-anthrazit px-2 py-1 text-xs font-medium text-white">{m.bild ? "Visualisierung" : "Raummodell"}</span>
      </div>
      <Herzknopf className="absolute right-2.5 top-2.5 z-10" m={m} />
      {/* Schild hängt über der Fotokante */}
      <div className="relative -mt-14 pl-3">
        <Schild m={m} />
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <h3 className="sr-only">Bad {m.name}</h3>
        <p className="font-semibold">
          {kollektion(m.klasse).name}, {groesse(m)}
        </p>
        <p className="text-sm text-leise">
          {m.art}, Musterraum {flaeche(m)}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-3">
          <Link aria-label={`Bad ${m.name} ansehen`} className={`${KONTUR} max-[480px]:w-full`} href={`/bad/${m.slug}`}>
            Bad ansehen
          </Link>
          <Vergleichshaken m={m} />
        </div>
      </div>
    </article>
  );
}

function Auswahl({ label, wert, onWert, children }: { label: string; wert: string; onWert: (w: string) => void; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <select className={`${FELD} mt-1 text-base font-medium`} onChange={(e) => onWert(e.target.value)} value={wert}>
        {children}
      </select>
    </label>
  );
}

export function Kollektion() {
  const { filter: f, favoriten, vergleich } = useProjekt();
  const treffer = MODELLE.filter(
    (m) =>
      (!f.klasse || m.klasse === f.klasse) &&
      (!f.preis || preis(m) <= f.preis) &&
      passtArt(m, f.art) &&
      (!f.stil || m.stil === f.stil) &&
      (!f.nurFavoriten || favoriten.includes(m.slug)),
  );
  const aktiv = !!(f.klasse || f.preis || f.art || f.stil || f.nurFavoriten);
  const klassen: (Klasse | "")[] = ["", ...KOLLEKTIONEN.map((k) => k.klasse)];
  /* ein Höchstpreis aus dem Berater kann zwischen den festen Stufen liegen */
  const grenzen = [...new Set([...PREISGRENZEN, ...(f.preis ? [f.preis] : [])])].sort((a, b) => a - b);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Raumgröße">
        {klassen.map((k) => (
          <button aria-pressed={f.klasse === k} className={CHIP} key={k || "alle"} onClick={() => filtere({ klasse: k })} type="button">
            {k ? `${k}, ${kollektion(k).groesse}` : "Alle Bäder"}
          </button>
        ))}
        <button aria-pressed={f.nurFavoriten} className={`${CHIP} gap-2`} onClick={() => filtere({ nurFavoriten: !f.nurFavoriten })} type="button">
          <Herz className="h-5 w-5" voll={f.nurFavoriten} /> Favoriten ({favoriten.length})
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        <Auswahl label="Ausstattung bis" onWert={(w) => filtere({ preis: Number(w) })} wert={String(f.preis)}>
          <option value="0">Alle</option>
          {grenzen.map((p) => (
            <option key={p} value={p}>
              {euro(p)}
            </option>
          ))}
        </Auswahl>
        <Auswahl label="Dusche/Wanne" onWert={(w) => filtere({ art: w })} wert={f.art}>
          <option value="">Beides</option>
          {ARTEN.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </Auswahl>
        <Auswahl label="Stil" onWert={(w) => filtere({ stil: w as Stil | "" })} wert={f.stil}>
          <option value="">Alle</option>
          {STILE.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Auswahl>
      </div>

      <div className="mt-5 flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2">
        <p aria-live="polite" className="font-semibold">
          {treffer.length === 1 ? "1 Musterbad" : `${treffer.length} Musterbäder`}
        </p>
        {aktiv && (
          <button className="min-h-11 font-semibold underline underline-offset-4" onClick={() => filtere(FILTER_LEER)} type="button">
            Filter zurücksetzen
          </button>
        )}
        {vergleich.length === 0 && <p className="text-sm text-leise">Tipp: Markiere bis zu drei Bäder zum Vergleichen.</p>}
      </div>

      {treffer.length > 0 ? (
        <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-11 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {treffer.map((m) => (
            <li className="flex *:w-full" key={m.slug}>
              <Karte m={m} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-foto bg-white p-6 sm:p-8">
          <p className="kopf text-[1.4rem]">{f.nurFavoriten && favoriten.length === 0 ? "Noch keine Favoriten gemerkt." : "Keine passenden Musterbäder."}</p>
          <p className="mt-2 text-leise">
            {f.nurFavoriten && favoriten.length === 0
              ? "Tippe bei einem Bad auf das Herz, dann findest du es hier wieder."
              : "Nimm einen Filter heraus, oder frag uns direkt. Wir suchen mit dir."}
          </p>
          <button className={`${KONTUR} mt-4`} onClick={() => filtere(FILTER_LEER)} type="button">
            Alle Bäder zeigen
          </button>
        </div>
      )}
    </>
  );
}
