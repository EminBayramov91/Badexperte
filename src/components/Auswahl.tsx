"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { ANGABEN, ARBEITEN, ARBEIT_HINWEIS, WUENSCHE, WUNSCH_HINWEIS, enthalten, type Angabe, type Arbeit, type Wunsch } from "@/lib/auswahl";
import { modell, type Bild, type Modell } from "@/lib/katalog";
import { arbeit, upgrade, useProjekt } from "@/lib/projekt";

import { Streifen } from "./Streifen";
import { Foto, Haken, KNOPF, KONTUR, Kreuz, TEXTLINK } from "./Teile";

/* ---------------------------------------------------------------------------
   Zwei Streifen mit Bildkarten: Ausstattung zum Vormerken und die sieben
   Arbeiten. Ein Tipp auf die Karte öffnet ein kurzes Detailfenster, auf dem
   Telefon von unten. Schließen mit X, Escape oder Tipp daneben; der Fokus
   geht zurück auf die Karte (macht der Browser bei showModal).

   Jede Wahl landet im gemeinsamen Stand und damit in der Projekttafel.
--------------------------------------------------------------------------- */

function Detailfenster({ titel, bild, offen, zu, children }: { titel: string; bild?: Bild; offen: boolean; zu: () => void; children: ReactNode }) {
  const d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const x = d.current;
    if (offen && x && !x.open) x.showModal();
    if (!offen && x?.open) x.close();
  }, [offen]);
  return (
    <dialog
      aria-label={titel}
      className="blatt m-auto max-h-[92dvh] w-[min(560px,100%)] overflow-auto overscroll-contain rounded-[14px] bg-white p-0 text-anthrazit max-sm:mb-0 max-sm:max-w-none max-sm:rounded-b-none"
      onClick={(e) => e.target === e.currentTarget && zu()}
      onClose={zu}
      ref={d}
    >
      {offen && bild && (
        <div>
          <div className="relative aspect-[3/2] bg-buehne">
            <Foto bild={bild} sizes="560px" />
            <button
              aria-label="Schließen"
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white hover:bg-hell focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit"
              onClick={zu}
              type="button"
            >
              <Kreuz />
            </button>
          </div>
          <div className="p-5 sm:p-7">
            <h3 className="kopf text-[1.6rem]">{titel}</h3>
            {children}
          </div>
        </div>
      )}
    </dialog>
  );
}

const KARTE =
  "group flex h-full w-full flex-col overflow-hidden rounded-foto border-[1.5px] bg-white text-left transition-colors hover:border-anthrazit focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit";

function Gemerkt() {
  return (
    <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-anthrazit text-white">
      <Haken />
    </span>
  );
}

/** Auf der Badseite zählt das gezeigte Bad, sonst das gewählte Wunschbad */
export function Erweiterungen({ slug }: { slug?: string }) {
  const p = useProjekt();
  const m: Modell | undefined = modell(slug ?? p.modell);
  const [alle, setAlle] = useState(false);
  const [offen, setOffen] = useState<Wunsch | null>(null);
  const liste = useRef<HTMLDivElement>(null);
  const gemerkt = WUENSCHE.filter((w) => p.upgrades.includes(w.label) && !enthalten(m, w.label));
  const drin = offen ? enthalten(m, offen.label) : false;
  const an = !!offen && p.upgrades.includes(offen.label);

  /* die neuen Karten stehen rechts außerhalb: hinrollen und den Fokus mitnehmen */
  useEffect(() => {
    if (alle) liste.current?.querySelectorAll<HTMLButtonElement>("li > button")[6]?.focus();
  }, [alle]);

  return (
    <div className="mt-7" ref={liste}>
      <Streifen
        name="Ausstattung zum Vormerken"
        unten={
          !alle && (
            <button className={KONTUR} onClick={() => setAlle(true)} type="button">
              Weitere Möglichkeiten ({WUENSCHE.length - 6})
            </button>
          )
        }
      >
        {(alle ? WUENSCHE : WUENSCHE.slice(0, 6)).map((w) => {
          const hat = enthalten(m, w.label);
          const gewaehlt = !hat && p.upgrades.includes(w.label);
          return (
            <li className="w-[43%] shrink-0 snap-start sm:w-[28%] lg:w-[calc((100%-5rem)/6)]" key={w.label}>
              <button aria-haspopup="dialog" className={`${KARTE} ${gewaehlt ? "border-anthrazit" : "border-linie"}`} onClick={() => setOffen(w)} type="button">
                <span className="relative block aspect-square w-full">
                  <Foto bild={w.bild} sizes="(min-width: 1024px) 210px, (min-width: 640px) 28vw, 43vw" />
                  {gewaehlt && <Gemerkt />}
                </span>
                <span className="block p-3">
                  <span className="block font-bold leading-tight break-words hyphens-auto">{w.label}</span>
                  <span className="mt-1 block text-sm leading-snug text-leise">{hat ? `In Bad ${m!.name} schon dabei` : gewaehlt ? "Vorgemerkt" : w.kurz}</span>
                </span>
              </button>
            </li>
          );
        })}
      </Streifen>

      {gemerkt.length > 0 && (
        <div className="mt-5">
          <p className="font-semibold">Deine vorgemerkten Wünsche</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {gemerkt.map((w) => (
              <li key={w.label}>
                <button aria-label={`${w.label} entfernen`} className="inline-flex min-h-11 items-center gap-2 rounded-knopf bg-buehne px-3 text-sm font-semibold hover:bg-linie" onClick={() => upgrade(w.label)} type="button">
                  {w.label} <Kreuz className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Detailfenster bild={offen?.bild} offen={!!offen} titel={offen?.label ?? ""} zu={() => setOffen(null)}>
        {offen && (
          <>
            <p className="mt-2 text-lg">{offen.text}</p>
            <p className="mt-2">
              <strong>Dein Vorteil:</strong> {offen.vorteil}
            </p>
            <p className="mt-4 rounded-foto bg-hell p-4 text-[0.95rem]">{drin ? `Gehört in Bad ${m!.name} schon zur Ausstattung.` : WUNSCH_HINWEIS}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {!drin && (
                <button aria-pressed={an} className={an ? KONTUR : KNOPF} onClick={() => upgrade(offen.label)} type="button">
                  {an ? "Vorgemerkt – entfernen" : "Für mein Wunschbad vormerken"}
                </button>
              )}
              <button className={TEXTLINK} onClick={() => setOffen(null)} type="button">
                {an || drin ? "Weiter auswählen" : "Schließen"}
              </button>
            </div>
          </>
        )}
      </Detailfenster>
    </div>
  );
}

const WAHL: { wert: Angabe | ""; label: string }[] = [
  { wert: "", label: "Vor Ort prüfen (Standard)" },
  { wert: "beratung", label: "Beratungsbedarf vormerken" },
  { wert: "vorhanden", label: "Bereits erneuert oder vorhanden" },
];

export function Arbeiten() {
  const { angaben } = useProjekt();
  const [offen, setOffen] = useState<Arbeit | null>(null);
  return (
    <>
      <div className="mt-6">
        <Streifen name="Die sieben Arbeiten">
          {ARBEITEN.map((a) => (
            <li className="w-[62%] shrink-0 snap-start sm:w-[36%] lg:w-[calc((100%-3rem)/4)]" key={a.id}>
              <button aria-haspopup="dialog" className={`${KARTE} ${angaben[a.id] ? "border-anthrazit" : "border-linie"}`} onClick={() => setOffen(a)} type="button">
                <span className="relative block aspect-[4/3] w-full">
                  <Foto bild={a.bild} sizes="(min-width: 1024px) 310px, (min-width: 640px) 36vw, 62vw" />
                  {angaben[a.id] && <Gemerkt />}
                </span>
                <span className="block p-3.5">
                  <span className="block font-bold leading-tight">{a.titel}</span>
                  <span className="mt-1 block text-sm leading-snug text-leise">{angaben[a.id] ? ANGABEN[angaben[a.id]] : a.nutzen}</span>
                </span>
              </button>
            </li>
          ))}
        </Streifen>
      </div>

      <Detailfenster bild={offen?.bild} offen={!!offen} titel={offen?.titel ?? ""} zu={() => setOffen(null)}>
        {offen && (
          <>
            <p className="mt-2 text-lg">{offen.leistung}</p>
            <p className="mt-2">{offen.nutzen}</p>
            <p className="mt-2">
              <strong>Wann nötig:</strong> {offen.bedarf}
            </p>
            <fieldset className="mt-4">
              <legend className="font-semibold">Deine Angabe (freiwillig)</legend>
              <div className="mt-1.5 grid gap-1.5">
                {WAHL.map((w) => (
                  <label
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-knopf border-[1.5px] border-linie px-3.5 font-medium has-checked:border-anthrazit has-checked:bg-hell has-focus-visible:outline-3 has-focus-visible:outline-anthrazit"
                    key={w.wert}
                  >
                    <input checked={(angaben[offen.id] ?? "") === w.wert} className="h-5 w-5 accent-anthrazit" name="angabe" onChange={() => arbeit(offen.id, w.wert)} type="radio" />
                    {w.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="mt-3 text-sm text-leise">{ARBEIT_HINWEIS}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button className={KONTUR} onClick={() => setOffen(null)} type="button">
                Fertig
              </button>
              <Link className={TEXTLINK} href={`/#${offen.id}`} onClick={() => setOffen(null)}>
                Mehr dazu im Badwissen
              </Link>
            </div>
          </>
        )}
      </Detailfenster>
    </>
  );
}
