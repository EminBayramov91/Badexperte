"use client";

import { useMemo, useRef, useState } from "react";

import { flaeche, menge, raummass, stueckliste, type Modell, type Zeile } from "@/lib/katalog";
import { KATEGORIEN } from "@/lib/produkte";
import { zeichne, type P2, type Planform, type Zeichnung } from "@/lib/raum";

import { Raumbild, punkte } from "./Raumbild";
import { Foto, KONTUR } from "./Teile";

/* ---------------------------------------------------------------------------
   Das begehbare Musterbad: Raumansicht mit nummerierten Punkten, Grundriss,
   Produktkarte und die sortierte Übersicht. Alles hängt an einer Auswahl:
   Punkt, Grundriss und Liste zeigen immer dasselbe Produkt.

   Hat ein Bad eine Visualisierung, sitzen die Punkte darauf. Sonst steht
   hier das gezeichnete Raummodell.
--------------------------------------------------------------------------- */

function Form({ f }: { f: Planform }) {
  const stil = { stroke: f.linie ?? "#6b6459", strokeWidth: f.staerke ?? 1 };
  return f.offen ? <polyline fill="none" points={punkte(f.p)} {...stil} /> : <polygon fill={f.farbe} points={punkte(f.p)} {...stil} />;
}

function Grundriss({ m, z, zeilen, aktiv, waehle }: { m: Modell; z: Zeichnung; zeilen: Zeile[]; aktiv: number; waehle: (nr: number) => void }) {
  const { b, t, tuer, fenster } = m.raum;
  const breite = tuer[1] - tuer[0];
  const d = 12;
  const meter = (cm: number) => `${(cm / 100).toLocaleString("de-DE", { minimumFractionDigits: 2 })} m`;
  return (
    <svg aria-label={`Grundriss von Bad ${m.name}, ${raummass(m)}, Tür vorn`} className="block h-auto w-full" role="img" viewBox={`${-d - 4} ${-d - 30} ${b + 2 * d + 42} ${t + d + breite + 42}`}>
      <rect fill="#3a3c3d" height={t + 2 * d} width={b + 2 * d} x={-d} y={-d} />
      <rect fill="#fbf9f5" height={t} width={b} />
      {z.bewegung.map((p, i) => (
        <polygon fill="none" key={i} points={punkte(p)} stroke="#a89d8c" strokeDasharray="4 4" strokeWidth="1" />
      ))}
      {z.plan.map((f, i) => (
        <Form f={f} key={i} />
      ))}
      {/* Fenster und Tür */}
      {fenster.wand === "H" ? (
        <rect fill="#e3eef2" height={d} stroke="#fff" strokeWidth="2" width={fenster.bis - fenster.von} x={fenster.von} y={-d} />
      ) : (
        <rect fill="#e3eef2" height={fenster.bis - fenster.von} stroke="#fff" strokeWidth="2" width={d} x={-d} y={fenster.von} />
      )}
      <rect fill="#fbf9f5" height={d + 1} width={breite} x={tuer[0]} y={t} />
      <path d={`M${tuer[0]} ${t + d} V${t + d + breite} A${breite} ${breite} 0 0 0 ${tuer[1]} ${t + d}`} fill="none" stroke="#6b6459" strokeWidth="1.2" />
      {/* Maße */}
      <g fill="#2b2d2e" fontSize="13" fontWeight="600" textAnchor="middle">
        <text x={b / 2} y={-d - 10}>
          {meter(b)}
        </text>
        <text transform={`translate(${b + d + 17} ${t / 2}) rotate(90)`}>{meter(t)}</text>
      </g>
      {zeilen
        .filter((p) => p.plan)
        .map((p) => {
          const an = p.nr === aktiv;
          return (
            <g className="cursor-pointer" key={p.nr} onClick={() => waehle(p.nr)}>
              <circle cx={p.plan![0]} cy={p.plan![1]} fill={an ? "#b8e632" : "#fff"} r={an ? 12 : 9.5} stroke="#2b2d2e" strokeWidth="1.4" />
              <text fill="#2b2d2e" fontSize="11" fontWeight="700" textAnchor="middle" x={p.plan![0]} y={p.plan![1] + 4}>
                {p.nr}
              </text>
            </g>
          );
        })}
    </svg>
  );
}

function Produktkarte({ p, anzahl, waehle }: { p: Zeile; anzahl: number; waehle: (nr: number) => void }) {
  const x = p.produkt;
  const daten = (
    [
      ["KBN", x?.kbn],
      ["Maße", p.masse],
      ["Farbe", x?.farbe],
      ["Menge", menge(p)],
    ] as [string, string | undefined][]
  ).filter(([, w]) => w);
  return (
    <div className="flex flex-col rounded-foto border border-linie bg-white p-5">
      <div aria-live="polite" className="lg:min-h-[19rem]">
        <p className="flex items-center gap-2.5 text-sm font-semibold text-leise">
          <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-lime px-1.5 text-anthrazit">{p.nr}</span>
          {p.kategorie}
        </p>
        <h4 className="kopf mt-3 text-[1.35rem]">{p.name}</h4>
        {p.extra && <p className="mt-1.5 text-sm font-semibold">{p.extra}</p>}
        <dl className="mt-3 text-[0.95rem]">
          {daten.map(([t, w]) => (
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] border-t border-linie py-1.5" key={t}>
              <dt className="text-leise">{t}</dt>
              <dd className="font-medium break-words">{w}</dd>
            </div>
          ))}
        </dl>
        {x ? (
          <a className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={x.url} rel="noopener nofollow" target="_blank">
            Produktfoto und Datenblatt bei ELEMENTS
          </a>
        ) : (
          <p className="mt-3 text-sm text-leise">{p.ersatz?.hinweis}</p>
        )}
      </div>
      <div className="mt-3 flex gap-2">
        <button className={`${KONTUR} flex-1`} onClick={() => waehle(p.nr === 1 ? anzahl : p.nr - 1)} type="button">
          Zurück
        </button>
        <button className={`${KONTUR} flex-1`} onClick={() => waehle(p.nr === anzahl ? 1 : p.nr + 1)} type="button">
          Weiter
        </button>
      </div>
    </div>
  );
}

export function Badraum({ m }: { m: Modell }) {
  const z = useMemo(() => zeichne(m.raum), [m]);
  const zeilen = useMemo(() => stueckliste(m), [m]);
  const [aktiv, setAktiv] = useState(1);
  const buehne = useRef<HTMLDivElement>(null);
  const { x, y, b, h } = z.rahmen;
  const bild = m.bild;
  const verhaeltnis = bild ? 1.5 * bild.schnitt : b / h;

  /** Stelle eines Punkts im sichtbaren Ausschnitt, in Prozent */
  const stelle = (p: Zeile): P2 => {
    if (bild && p.foto) return [(p.foto[0] - 50) / bild.schnitt + 50, p.foto[1]];
    const [px, py] = z.projiziere(p.punkt);
    return [((px - x) / b) * 100, ((py - y) / h) * 100];
  };

  const ausListe = (nr: number) => {
    setAktiv(nr);
    buehne.current?.scrollIntoView({ block: "start" });
    /* der Tastaturfokus geht mit nach oben, sonst springt die nächste Taste zurück */
    buehne.current?.querySelector<HTMLButtonElement>(`[data-punkt="${nr}"]`)?.focus({ preventScroll: true });
  };

  return (
    <div>
      <div className="grid scroll-mt-[84px] gap-5 lg:grid-cols-[minmax(0,1fr)_360px]" ref={buehne}>
        <figure className={`flex flex-col rounded-foto bg-buehne lg:sticky lg:top-[84px] lg:self-start ${bild ? "overflow-hidden" : "p-3 sm:p-6"}`}>
          <div className="relative m-auto w-full" style={{ aspectRatio: verhaeltnis, maxWidth: Math.round(720 * verhaeltnis) }}>
            {bild ? <Foto bild={bild} sizes="(min-width: 1280px) 900px, 130vw" /> : <Raumbild titel={`Raummodell von Bad ${m.name}: ${m.text}`} z={z} />}
            {zeilen.map((p) => {
              const [links, oben] = stelle(p);
              const an = p.nr === aktiv;
              return (
                <button
                  aria-label={`${p.nr}: ${p.name}`}
                  aria-pressed={an}
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-anthrazit text-[0.8rem] font-bold text-anthrazit transition-transform after:absolute after:-inset-1.5 hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit ${an ? "z-10 h-7 w-7 bg-lime shadow-[0_0_0_2px_#fff] sm:h-9 sm:w-9 sm:shadow-[0_0_0_4px_rgb(255_255_255/0.75)]" : "h-6 w-6 bg-white min-[400px]:h-7 min-[400px]:w-7"}`}
                  data-punkt={p.nr}
                  key={p.nr}
                  onClick={() => setAktiv(p.nr)}
                  style={{ left: `${links}%`, top: `${oben}%` }}
                  type="button"
                >
                  {p.nr}
                </button>
              );
            })}
          </div>
          <figcaption className={`text-sm text-leise ${bild ? "bg-white pt-3" : "mt-3"}`}>
            {bild ? "Visualisierung eines Musterbads, kein Foto. Einzelne Produkte können leicht abweichen, es gilt die Liste. " : "Musterbad als Raummodell, maßstäblich gezeichnet. Kein Foto. "}
            Tippe auf eine Nummer.
          </figcaption>
        </figure>

        <div className="flex flex-col gap-5">
          <Produktkarte anzahl={zeilen.length} p={zeilen[aktiv - 1]} waehle={setAktiv} />
          <figure className="rounded-foto bg-hell p-5">
            <div className="mx-auto" style={{ maxWidth: m.raum.b > 200 ? 320 : 240 }}>
              <Grundriss aktiv={aktiv} m={m} waehle={setAktiv} z={z} zeilen={zeilen} />
            </div>
            <figcaption className="mt-2 text-sm text-leise">
              Grundriss {raummass(m)}, {flaeche(m)}. Gestrichelt: freie Fläche vor WC und Waschplatz.
            </figcaption>
          </figure>
        </div>
      </div>

      {m.ansichten && (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {m.ansichten.map((a) => (
            <li key={a.src}>
              <figure>
                <div className="relative aspect-[3/2] overflow-hidden rounded-foto bg-buehne">
                  <Foto bild={a} sizes="(min-width: 1280px) 620px, (min-width: 640px) 50vw, 100vw" />
                </div>
                <figcaption className="mt-2.5 text-sm text-leise">
                  <span className="font-bold text-anthrazit">{a.titel}</span> · Visualisierung
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      <h3 className="kopf mt-10 text-[1.6rem]">Alles in Bad {m.name}</h3>
      <div className="mt-4 gap-x-10 md:columns-2 xl:columns-3">
        {KATEGORIEN.map((k) => {
          const teil = zeilen.filter((p) => p.kategorie === k);
          if (!teil.length) return null;
          return (
            <section className="mb-6 break-inside-avoid" key={k}>
              <h4 className="border-b-2 border-anthrazit pb-1.5 font-bold">{k}</h4>
              <ul>
                {teil.map((p) => (
                  <li className="border-b border-linie" key={p.nr}>
                    <button
                      aria-label={`${p.name} im Raum zeigen`}
                      aria-pressed={p.nr === aktiv}
                      className="group flex min-h-14 w-full items-start gap-3 py-2.5 text-left focus-visible:outline-3 focus-visible:outline-anthrazit"
                      onClick={() => ausListe(p.nr)}
                      type="button"
                    >
                      <span className="mt-0.5 flex h-7 min-w-7 items-center justify-center rounded-full border-[1.5px] border-anthrazit text-[0.8rem] font-bold group-hover:bg-hell group-aria-pressed:bg-lime">{p.nr}</span>
                      <span className="min-w-0">
                        <span className="block font-semibold leading-snug group-hover:underline">
                          {p.menge > 1 && !p.einheit ? `${p.menge} × ` : ""}
                          {p.name}
                        </span>
                        <span className="block text-sm text-leise">
                          {p.masse}
                          {p.einheit && `, ${menge(p)}`}
                        </span>
                        {p.extra && <strong className="block text-sm font-semibold">{p.extra}</strong>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
