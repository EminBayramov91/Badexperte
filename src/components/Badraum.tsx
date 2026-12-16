"use client";

import { useId, useMemo, useRef, useState } from "react";

import { flaeche, raummass, stueckliste, type Modell, type Zeile } from "@/lib/katalog";
import { KATEGORIEN } from "@/lib/produkte";
import { zeichne, type Flaeche, type P2, type Planform, type Zeichnung } from "@/lib/raum";

import { KONTUR } from "./Teile";

/* ---------------------------------------------------------------------------
   Das begehbare Musterbad: Raumansicht mit nummerierten Punkten, Grundriss,
   Produktkarte und die sortierte Übersicht. Alles hängt an einer Auswahl:
   Punkt, Grundriss und Liste zeigen immer dasselbe Produkt.

   Sobald freigegebene Visualisierungen da sind, ersetzen sie die Zeichnung.
--------------------------------------------------------------------------- */

const punkte = (p: P2[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function Flaechen({ f, projiziere }: { f: Flaeche[]; projiziere: Zeichnung["projiziere"] }) {
  return f.map((x, i) => {
    const p = punkte(x.p.map(projiziere));
    const stil = { stroke: x.linie ?? "none", strokeWidth: x.staerke, opacity: x.deckkraft, strokeLinejoin: "round" as const };
    return x.offen ? <polyline fill="none" key={i} points={p} {...stil} /> : <polygon fill={x.farbe} key={i} points={p} {...stil} />;
  });
}

function Raumbild({ z, titel }: { z: Zeichnung; titel: string }) {
  const id = useId();
  const { x, y, b, h } = z.rahmen;
  const f = (liste: Flaeche[]) => <Flaechen f={liste} projiziere={z.projiziere} />;
  return (
    <svg aria-label={titel} className="block h-auto w-full" role="img" viewBox={`${x.toFixed(1)} ${y.toFixed(1)} ${b.toFixed(1)} ${h.toFixed(1)}`}>
      <filter height="140%" id={id} width="140%" x="-20%" y="-20%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      {f(z.huelle)}
      {f(z.fugen)}
      {f(z.wandbild)}
      <polygon fill="#fff" filter={`url(#${id})`} opacity="0.3" points={punkte(z.licht.map(z.projiziere))} />
      <g fill="#2a2622" filter={`url(#${id})`} opacity="0.26">
        {z.schatten.map((s, i) => (
          <polygon key={i} points={punkte(s.map(z.projiziere))} />
        ))}
      </g>
      {f(z.flaechen)}
      {f(z.schnitt)}
    </svg>
  );
}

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
      ["Menge", x && p.kategorie !== "Wand- und Bodenelemente" ? `${p.menge} Stück` : "nach Aufmaß"],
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
        {p.option && <p className="mt-1.5 text-sm font-semibold">Option, nicht im Preis enthalten</p>}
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
          <p className="mt-3 text-sm text-leise">Die Fliesen suchst du mit uns aus. Eine Artikelnummer gibt es deshalb noch nicht.</p>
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

  const ausListe = (nr: number) => {
    setAktiv(nr);
    buehne.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div>
      <div className="grid scroll-mt-[84px] gap-5 lg:grid-cols-[minmax(0,1fr)_360px]" ref={buehne}>
        <figure className="flex flex-col rounded-foto bg-buehne p-3 sm:p-6">
          <div className="relative m-auto w-full" style={{ maxWidth: Math.round((720 * b) / h) }}>
            <Raumbild titel={`Raummodell von Bad ${m.name}: ${m.text}`} z={z} />
            {zeilen.map((p) => {
              const [px, py] = z.projiziere(p.punkt);
              const an = p.nr === aktiv;
              return (
                <button
                  aria-label={`${p.nr}: ${p.name}`}
                  aria-pressed={an}
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-anthrazit text-[0.8rem] font-bold text-anthrazit transition-transform after:absolute after:-inset-1.5 hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit ${an ? "z-10 h-9 w-9 bg-lime shadow-[0_0_0_4px_rgb(255_255_255/0.75)]" : "h-6 w-6 bg-white min-[400px]:h-7 min-[400px]:w-7"}`}
                  data-punkt={p.nr}
                  key={p.nr}
                  onClick={() => setAktiv(p.nr)}
                  style={{ left: `${((px - x) / b) * 100}%`, top: `${((py - y) / h) * 100}%` }}
                  type="button"
                >
                  {p.nr}
                </button>
              );
            })}
          </div>
          <figcaption className="mt-3 text-sm text-leise">Musterbad als Raummodell, maßstäblich gezeichnet. Kein Foto. Tippe auf eine Nummer.</figcaption>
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
                          {p.menge > 1 && p.kategorie !== "Wand- und Bodenelemente" ? `${p.menge} × ` : ""}
                          {p.name}
                        </span>
                        <span className="block text-sm text-leise">
                          {p.masse}
                          {p.option && <strong className="text-anthrazit"> · Option, nicht im Preis</strong>}
                        </span>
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
