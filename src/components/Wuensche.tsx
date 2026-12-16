"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { MODELLE, SONDERWUENSCHE, UPGRADES, enthalten, modell, type Modell, type Wunsch } from "@/lib/katalog";
import { setze, upgrade, useProjekt } from "@/lib/projekt";

import { Badbild } from "./Raumbild";
import { FELD, Foto, Haken, KNOPF } from "./Teile";

function Wahl({ w, m }: { w: Wunsch; m?: Modell }) {
  const { upgrades } = useProjekt();
  const drin = enthalten(m, w.label);
  const an = !drin && upgrades.includes(w.label);
  return (
    <li className="min-w-0">
      <label
        className={`flex h-full items-center gap-3 rounded-foto border-[1.5px] bg-white p-2 pr-3 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-anthrazit sm:gap-4 sm:pr-4 ${w.bild ? "" : "min-h-[4.5rem] pl-4"} ${an ? "border-anthrazit" : `border-linie ${drin ? "" : "hover:border-anthrazit"}`}`}
      >
        {w.bild && (
          <span className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-[7px] sm:h-24 sm:w-28">
            <Foto bild={w.bild} sizes="120px" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-bold leading-tight hyphens-auto">{w.label}</span>
          <span className="mt-0.5 block text-sm text-leise">{drin ? `In Bad ${m!.name} schon dabei` : w.text}</span>
        </span>
        <input checked={an} className="sr-only" disabled={drin} onChange={() => upgrade(w.label)} type="checkbox" />
        {!drin && (
          <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-anthrazit ${an ? "bg-anthrazit text-white" : "bg-white"}`}>
            {an && <Haken />}
          </span>
        )}
      </label>
    </li>
  );
}

/** Auf der Detailseite zählt das gezeigte Bad, sonst das gewählte Wunschbad */
export function Erweiterungen({ slug }: { slug?: string }) {
  const p = useProjekt();
  const m = modell(slug ?? p.modell);
  return (
    <div className="mt-9 space-y-8">
      <div>
        <h3 className="font-bold">Andere oder zusätzliche Ausstattung</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {UPGRADES.map((w) => (
            <Wahl key={w.label} m={m} w={w} />
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-bold">Änderungen am Raum und an der Technik</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SONDERWUENSCHE.map((w) => (
            <Wahl key={w.label} m={m} w={w} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/* WohnVision, Stand Vorschau: eigenes Foto neben dem Wunschbad. Das Foto
   bleibt im Browser, es wird nichts hochgeladen und nichts berechnet. */
export function WohnVision() {
  const p = useProjekt();
  const [foto, setFoto] = useState("");
  const [fehler, setFehler] = useState("");
  const m = modell(p.modell) ?? MODELLE[2];

  useEffect(() => () => void (foto && URL.revokeObjectURL(foto)), [foto]);

  const nimm = (d: File | undefined) => {
    if (!d) return;
    if (!d.type.startsWith("image/")) {
      setFehler("Das ist kein Bild. Bitte wähle ein Foto aus, zum Beispiel JPG oder PNG.");
      return;
    }
    setFehler("");
    setFoto(URL.createObjectURL(d));
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <p className="mb-2 flex min-h-12 items-center font-bold">Dein Bad heute</p>
        <label className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-foto border-2 border-dashed border-anthrazit bg-hell text-center has-focus-visible:outline-3 has-focus-visible:outline-anthrazit">
          {foto ? (
            // eslint-disable-next-line @next/next/no-img-element -- lokale Vorschau, kein Upload
            <img alt="Dein ausgewähltes Foto" className="absolute inset-0 h-full w-full object-cover" onError={() => { setFoto(""); setFehler("Dieses Foto lässt sich nicht anzeigen. Bitte nimm ein JPG oder PNG."); }} src={foto} />
          ) : (
            <span className="px-5 font-semibold">
              <span className="kopf block text-[1.4rem]">Foto auswählen</span>
              Optional. Es bleibt auf deinem Gerät.
            </span>
          )}
          <input accept="image/*" className="sr-only" onChange={(e) => nimm(e.target.files?.[0])} type="file" />
        </label>
        {foto && (
          <button className="min-h-11 font-semibold underline underline-offset-4" onClick={() => setFoto("")} type="button">
            Foto entfernen
          </button>
        )}
        {fehler && (
          <p className="mt-2 font-semibold" role="alert">
            {fehler}
          </p>
        )}
      </div>
      <div>
        <label className="mb-2 flex items-center gap-2 font-bold">
          <span className="shrink-0">Dein Wunschbad:</span>
          <select aria-label="Wunschbad für die Gegenüberstellung" className={`${FELD} font-semibold`} onChange={(e) => setze({ modell: e.target.value })} value={m.slug}>
            {MODELLE.map((x) => (
              <option key={x.slug} value={x.slug}>
                Bad {x.name}
              </option>
            ))}
          </select>
        </label>
        <div className="relative aspect-[4/3] overflow-hidden rounded-foto">
          <Badbild m={m} sizes="(min-width: 1024px) 420px, 100vw" />
          <span className="absolute left-2.5 top-2.5 rounded bg-anthrazit px-2 py-1 text-xs font-medium text-white">{m.bild ? "Visualisierung" : "Raummodell"}, nicht dein Raum</span>
        </div>
      </div>
    </div>
  );
}

/** Detailseite: Modell in die Anfrage übernehmen */
export function AnfrageKnopf({ slug }: { slug: string }) {
  return (
    <Link className={`${KNOPF} min-h-14 w-full px-7 text-[1.1rem]`} href="/#anfrage" onClick={() => setze({ modell: slug })}>
      Dieses Wunschbad anfragen
    </Link>
  );
}
