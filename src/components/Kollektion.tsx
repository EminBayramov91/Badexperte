"use client";

import Link from "next/link";

import { ARTEN, KLASSEN, MODELLE, PREISGRENZEN, PREISZUSATZ, RAUMGROESSEN, STILE, euro, passtArt, passtRaum, type Klasse, type Modell, type Stil } from "@/lib/katalog";
import { FILTER_LEER, VERGLEICH_MAX, favorit, filtere, useProjekt, vergleichen } from "@/lib/projekt";

import { CHIP, FELD, Foto, Herz, KNOPF, KONTUR, Schild } from "./Teile";

export function Herzknopf({ m, className = "" }: { m: Modell; className?: string }) {
  const { favoriten } = useProjekt();
  const drin = favoriten.includes(m.slug);
  return (
    <button
      aria-label={drin ? `Bad ${m.name} aus Favoriten entfernen` : `Bad ${m.name} als Favorit merken`}
      aria-pressed={drin}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy transition-colors hover:bg-lime focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy ${className}`}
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
      <input checked={drin} className="h-5 w-5 accent-navy" disabled={voll} onChange={() => vergleichen(m.slug)} type="checkbox" />
      {voll ? `Höchstens ${VERGLEICH_MAX} vergleichen` : "Vergleichen"}
    </label>
  );
}

export function Karte({ m, sizes = "(min-width: 1024px) 420px, (min-width: 480px) 50vw, 100vw" }: { m: Modell; sizes?: string }) {
  return (
    <article className="group relative flex flex-col" data-modell={m.slug}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-foto bg-linie">
        <Foto bild={m.bild} sizes={sizes} />
        <span className="absolute left-2.5 top-2.5 rounded bg-navy/85 px-2 py-1 text-xs font-medium text-white">Beispielfoto</span>
      </div>
      <Herzknopf className="absolute right-2.5 top-2.5 z-10" m={m} />
      {/* Schild hängt über der Fotokante */}
      <div className="relative -mt-9 pl-3">
        <Schild frei={m.status === "freigegeben"} name={`Bad ${m.name}`} preis={m.preis} />
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <h3 className="sr-only">Bad {m.name}</h3>
        <p className="font-semibold">
          {m.klasse}, {m.raum}, {m.art}
        </p>
        <p className="text-sm text-leise">
          {PREISZUSATZ} · <span className="whitespace-nowrap">{m.id}</span>
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-3">
          <Link aria-label={`Bad ${m.name} ansehen`} className={`${KNOPF} max-[480px]:w-full`} href={`/bad/${m.slug}`}>
            Bad ansehen
          </Link>
          <Vergleichshaken m={m} />
        </div>
      </div>
    </article>
  );
}

export function Klassenkarten() {
  return (
    <ul className="mt-9 grid gap-x-6 gap-y-10 md:grid-cols-3">
      {KLASSEN.map((k) => {
        const m = MODELLE.find((x) => x.slug === k.modell)!;
        return (
          <li className="flex flex-col" key={k.name}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-foto bg-linie">
              <Foto bild={m.bild} sizes="(min-width: 768px) 440px, 100vw" />
              <span className="absolute left-2.5 top-2.5 rounded bg-navy/85 px-2 py-1 text-xs font-medium text-white">Beispielfoto</span>
            </div>
            <div className="relative -mt-9 pl-3">
              <Schild ab preis={k.ab} />
            </div>
            <h3 className="kopf mt-4 text-[1.9rem]">{k.name}</h3>
            <p className="mt-1">{k.text}</p>
            <p className="mt-2 text-sm text-leise">
              {k.geplant} geplante Wunschbäder · {PREISZUSATZ}
            </p>
            <div className="mt-auto pt-4">
              <Link className={`${KNOPF} w-full sm:w-auto`} href="/#kollektion" onClick={() => filtere({ ...FILTER_LEER, klasse: k.name })}>
                {k.name} entdecken
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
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
      (!f.preis || m.preis <= f.preis) &&
      (!f.raum || passtRaum(m, f.raum)) &&
      passtArt(m, f.art) &&
      (!f.stil || m.stil === f.stil) &&
      (!f.nurFavoriten || favoriten.includes(m.slug)),
  );
  const aktiv = !!(f.klasse || f.preis || f.raum || f.art || f.stil || f.nurFavoriten);
  const klassen: (Klasse | "")[] = ["", ...KLASSEN.map((k) => k.name)];
  /* ein Höchstpreis aus dem Berater kann zwischen den festen Stufen liegen */
  const grenzen = [...new Set([...PREISGRENZEN, ...(f.preis ? [f.preis] : [])])].sort((a, b) => a - b);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Ausstattungsklasse">
        {klassen.map((k) => (
          <button aria-pressed={f.klasse === k} className={CHIP} key={k || "alle"} onClick={() => filtere({ klasse: k })} type="button">
            {k || "Alle Bäder"}
          </button>
        ))}
        <button aria-pressed={f.nurFavoriten} className={`${CHIP} gap-2`} onClick={() => filtere({ nurFavoriten: !f.nurFavoriten })} type="button">
          <Herz className="h-5 w-5" voll={f.nurFavoriten} /> Favoriten ({favoriten.length})
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Auswahl label="Max. Beispielpreis" onWert={(w) => filtere({ preis: Number(w) })} wert={String(f.preis)}>
          <option value="0">Alle</option>
          {grenzen.map((p) => (
            <option key={p} value={p}>
              {euro(p)}
            </option>
          ))}
        </Auswahl>
        <Auswahl label="Raumgröße" onWert={(w) => filtere({ raum: w })} wert={f.raum}>
          <option value="">Alle</option>
          {RAUMGROESSEN.map((r) => (
            <option key={r.label}>{r.label}</option>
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
          <button className="min-h-11 font-semibold underline underline-offset-4 hover:decoration-lime hover:decoration-2" onClick={() => filtere(FILTER_LEER)} type="button">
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
