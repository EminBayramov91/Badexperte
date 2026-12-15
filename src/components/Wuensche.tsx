"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { MODELLE, UPGRADES, modell } from "@/lib/katalog";
import { setze, upgrade, useProjekt } from "@/lib/projekt";

import { FELD, Foto, Haken, KNOPF } from "./Teile";

export function Erweiterungen({ kompakt = false }: { kompakt?: boolean }) {
  const { upgrades } = useProjekt();
  return (
    <ul className={`grid gap-3 ${kompakt ? "sm:grid-cols-2" : "mt-9 sm:grid-cols-2 lg:grid-cols-3"}`}>
      {UPGRADES.map((u) => {
        const an = upgrades.includes(u.label);
        return (
          <li className="min-w-0" key={u.label}>
            <label
              className={`flex h-full items-center gap-3 rounded-foto p-2 pr-3 sm:gap-4 sm:pr-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-navy ${an ? "bg-lime" : "bg-hell hover:bg-[#e6ece1]"}`}
            >
              <span className={`relative block shrink-0 overflow-hidden rounded-[7px] ${kompakt ? "h-16 w-16" : "h-20 w-20 sm:h-24 sm:w-28"}`}>
                <Foto bild={u.bild} sizes="120px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-tight hyphens-auto">{u.label}</span>
                <span className={`mt-0.5 block text-sm ${an ? "" : "text-leise"}`}>{u.text}</span>
              </span>
              <input checked={an} className="sr-only" onChange={() => upgrade(u.label)} type="checkbox" />
              <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-navy ${an ? "bg-navy text-lime" : "bg-white"}`}>
                {an && <Haken />}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

/* WohnVision, Stand Vorschau: eigenes Foto neben dem Wunschbad. Das Foto
   bleibt im Browser, es wird nichts hochgeladen und nichts berechnet. */
export function WohnVision() {
  const p = useProjekt();
  const [foto, setFoto] = useState("");
  const [fehler, setFehler] = useState("");
  const m = modell(p.modell) ?? MODELLE[4];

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
        <label className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-foto border-2 border-dashed border-navy bg-lime-hell text-center has-focus-visible:outline-3 has-focus-visible:outline-navy">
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
          <Foto bild={m.bild} sizes="(min-width: 1024px) 420px, 100vw" />
          <span className="absolute left-2.5 top-2.5 rounded bg-navy/85 px-2 py-1 text-xs font-medium text-white">Beispielfoto, nicht dein Raum</span>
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
