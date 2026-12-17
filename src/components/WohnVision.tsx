"use client";

import { useEffect, useState } from "react";

import { MODELLE, modell } from "@/lib/katalog";
import { setze, useProjekt } from "@/lib/projekt";

import { TerminKnopf } from "./Knoepfe";
import { Badbild, FELD, Marke } from "./Teile";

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
          <Marke>Visualisierung, nicht dein Raum</Marke>
        </div>
      </div>
      <div className="sm:col-span-2">
        <p className="font-semibold">Gefällt dir deine Badidee? Lass uns gemeinsam prüfen, wie wir deine Wünsche umsetzen können.</p>
        <TerminKnopf className="mt-3" slug={m.slug} />
      </div>
    </div>
  );
}
