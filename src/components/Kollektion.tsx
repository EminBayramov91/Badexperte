"use client";

import Link from "next/link";
import { useState } from "react";

import { ARTEN, KOLLEKTIONEN, MODELLE, PREISGRENZEN, SCHNITTE, STILE, euro, flaeche, groesse, kollektion, thema, type Klasse, type Merkmal, type Modell, type Schnitt, type Stil } from "@/lib/katalog";
import { FILTER_LEER, VERGLEICH_MAX, favorit, filtere, mitMerkmal, oeffne, passtFilter, useProjekt, vergleichen } from "@/lib/projekt";

import { LiveKnopf } from "./Knoepfe";
import { Badbild, CHIP, FELD, Herz, KNOPF, KONTUR, Klappenkopf, Kreuz, Marke, Schild, TEXTLINK } from "./Teile";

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

export function Karte({ m, sizes = "(min-width: 1024px) 410px, (min-width: 640px) 50vw, 82vw" }: { m: Modell; sizes?: string }) {
  return (
    <article className="group relative flex h-full flex-col" data-modell={m.slug}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-foto bg-linie">
        <Badbild m={m} sizes={sizes} />
        <Marke>Visualisierung</Marke>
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
          {m.art}, Musterraum {flaeche(m)}, Stil {m.stil}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-3">
          <Link aria-label={`Bad ${m.name} ansehen`} className={KONTUR} href={`/bad/${m.slug}`}>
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

const MERKMALE: { wert: Merkmal; label: string }[] = [
  { wert: "Hochschrank", label: "Mehr Stauraum (Hochschrank)" },
  { wert: "Bodengleiche Dusche", label: "Bodengleiche Dusche" },
  { wert: "Dusch-WC", label: "Dusch-WC" },
  { wert: "Doppelwaschplatz", label: "Doppelwaschplatz" },
];

/** So viele Karten stehen am Anfang da, egal wie groß der Katalog wird */
const ZUERST = 6;

export function Kollektion() {
  const { filter: f, favoriten, vergleich } = useProjekt();
  const kennung = JSON.stringify(f);
  /* „Alle ansehen“ gilt nur für die Auswahl, bei der es angetippt wurde */
  const [alleFuer, setAlleFuer] = useState("");
  const treffer = MODELLE.filter((m) => passtFilter(m, f, favoriten));
  const sichtbar = alleFuer === kennung ? treffer : treffer.slice(0, ZUERST);
  const aktiv = kennung !== JSON.stringify(FILTER_LEER);
  const weitere = f.merkmale.length + (f.schnitt ? 1 : 0);
  const t = thema(f.thema);
  const klassen: (Klasse | "")[] = ["", ...KOLLEKTIONEN.map((k) => k.klasse)];
  /* ein Höchstpreis aus der Beratung kann zwischen den festen Stufen liegen */
  const grenzen = [...new Set([...PREISGRENZEN, ...(f.preis ? [f.preis] : [])])].sort((a, b) => a - b);

  return (
    <>
      <div aria-label="Raumgröße" className="mt-6 flex flex-wrap gap-2" role="group">
        {klassen.map((k) => (
          <button aria-pressed={f.klasse === k} className={CHIP} key={k || "alle"} onClick={() => filtere({ klasse: k })} type="button">
            {k ? `${k}, ${kollektion(k).groesse}` : "Alle Größen"}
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
          <option value="">Egal</option>
          {ARTEN.map((a) => (
            <option key={a.wert} value={a.wert}>
              {a.label}
            </option>
          ))}
        </Auswahl>
        <div className="col-span-2 md:col-span-1">
          <Auswahl label="Stil" onWert={(w) => filtere({ stil: w as Stil | "" })} wert={f.stil}>
            <option value="">Alle</option>
            {STILE.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Auswahl>
        </div>
      </div>

      <details className="group/klappe mt-3">
        <Klappenkopf>
          <span className="font-semibold">Weitere Filter{weitere > 0 && ` (${weitere} aktiv)`}</span>
        </Klappenkopf>
        <div className="grid gap-x-8 gap-y-4 pb-4 md:grid-cols-[1fr_16rem]">
          <fieldset>
            <legend className="text-sm font-semibold">Ausstattung</legend>
            <div className="mt-1 flex flex-wrap gap-x-6">
              {MERKMALE.map((x) => (
                <label className="inline-flex min-h-11 items-center gap-2.5" key={x.wert}>
                  <input checked={f.merkmale.includes(x.wert)} className="h-5 w-5 accent-anthrazit" onChange={() => mitMerkmal(x.wert)} type="checkbox" />
                  {x.label}
                </label>
              ))}
            </div>
          </fieldset>
          <Auswahl label="Grundriss" onWert={(w) => filtere({ schnitt: w as Schnitt | "" })} wert={f.schnitt}>
            <option value="">Alle</option>
            {SCHNITTE.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Auswahl>
          <p className="text-[0.95rem] md:col-span-2">
            Dein Bad hat kein Fenster oder eine Dachschräge? Unsere Musterbäder haben ein Fenster und gerade Wände. Wir passen sie an deinen Raum an.{" "}
            <button className="font-semibold underline underline-offset-4" onClick={() => oeffne("live")} type="button">
              Frag uns in der LiveBeratung
            </button>
          </p>
        </div>
      </details>

      <div className="flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2" id="vergleich">
        <p aria-live="polite" className="font-semibold">
          {treffer.length === 1 ? "1 Musterbad" : `${treffer.length} Musterbäder`}
        </p>
        {t && (
          <button aria-label={`Thema ${t.titel} entfernen`} className="inline-flex min-h-11 items-center gap-2 rounded-knopf bg-white px-3 text-left text-sm font-semibold hover:bg-buehne" onClick={() => filtere({ thema: "" })} type="button">
            <span>
              {t.titel}: <span className="font-normal">{t.grund}</span>
            </span>
            <Kreuz className="h-4 w-4 shrink-0" />
          </button>
        )}
        {aktiv && treffer.length > 0 && (
          <button className={TEXTLINK} onClick={() => filtere(FILTER_LEER)} type="button">
            Filter zurücksetzen
          </button>
        )}
        {vergleich.length === 0 && treffer.length > 1 && <p className="text-sm text-leise">Tipp: Markiere bis zu drei Bäder zum Vergleichen.</p>}
      </div>

      {treffer.length > 0 ? (
        <>
          {/* auf dem Telefon zum Wischen, damit die Seite kurz bleibt */}
          <ul
            className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
            key={kennung}
          >
            {sichtbar.map((m) => (
              <li className="w-[82%] shrink-0 snap-start only:w-full sm:w-auto" key={m.slug}>
                <Karte m={m} />
              </li>
            ))}
          </ul>
          {treffer.length > sichtbar.length && (
            <div className="mt-8 text-center">
              <button className={KONTUR} onClick={() => setAlleFuer(kennung)} type="button">
                Alle passenden Bäder ansehen ({treffer.length})
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-4 rounded-foto bg-white p-6 sm:p-8">
          {f.nurFavoriten && favoriten.length === 0 ? (
            <>
              <p className="kopf text-[1.4rem]">Noch keine Favoriten gemerkt.</p>
              <p className="mt-2">Tippe bei einem Bad auf das Herz, dann findest du es hier wieder.</p>
            </>
          ) : (
            <p className="kopf text-[1.4rem]">Keine passenden Musterbäder? Wir beraten dich gerne persönlich.</p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <LiveKnopf className={KNOPF}>LiveBeratung starten</LiveKnopf>
            <button className={KONTUR} onClick={() => filtere(FILTER_LEER)} type="button">
              Filter zurücksetzen
            </button>
          </div>
        </div>
      )}
    </>
  );
}
