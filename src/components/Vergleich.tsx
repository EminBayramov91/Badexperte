"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { AUSSTATTUNG_HINWEIS, euro, flaeche, groesse, kollektion, modell, preis, raummass, type Modell } from "@/lib/katalog";
import { oeffne, setze, useProjekt, vergleichen } from "@/lib/projekt";

import { Badbild, KNOPF, KONTUR, RAHMEN, TEXTLINK } from "./Teile";

/* Leiste am unteren Rand, sobald ein Bad markiert ist, und der Vergleich
   selbst. Auf dem Telefon stehen hier sonst LiveBeratung und Termin. */
export function Vergleichsleiste() {
  const { vergleich, vergleichOffen } = useProjekt();
  const dialog = useRef<HTMLDialogElement>(null);
  const baeder = vergleich.map((s) => modell(s)).filter((m): m is Modell => !!m);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (vergleichOffen && !d.open) d.showModal();
    if (!vergleichOffen && d.open) d.close();
  }, [vergleichOffen]);

  const zeilen: [string, (m: Modell) => string][] = [
    ["Beispielpreis", (m) => euro(preis(m))],
    ["Gilt für", () => AUSSTATTUNG_HINWEIS],
    ["Kollektion", (m) => `${kollektion(m.klasse).name}, ${groesse(m)}`],
    ["Musterraum", (m) => `${raummass(m)}, ${flaeche(m)}`],
    ["Waschplatz", (m) => m.waschtisch],
    ["WC", (m) => (m.merkmale.includes("Dusch-WC") ? "Dusch-WC" : "Wand-WC")],
    ["Dusche/Wanne", (m) => m.art],
    ["Stil", (m) => m.stil],
    ["Stauraum", (m) => (m.merkmale.includes("Hochschrank") ? "Mit Hochschrank" : "Ohne Hochschrank")],
    ["Handwerksleistungen", () => "Nach Vor-Ort-Termin"],
  ];

  return (
    <>
      {baeder.length > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/25 bg-anthrazit text-white">
          <div className={`${RAHMEN} flex items-center justify-between gap-2 py-2.5 sm:gap-4`}>
            <p aria-live="polite" className="min-w-0 truncate font-semibold">
              {baeder.length} von 3<span className="hidden sm:inline">: {baeder.map((m) => `Bad ${m.name}`).join(", ")}</span>
            </p>
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              <button className="min-h-11 px-2 font-semibold underline underline-offset-4" onClick={() => setze({ vergleich: [] })} type="button">
                Leeren
              </button>
              <button className={`${KNOPF} max-[359px]:px-3`} disabled={baeder.length < 2} onClick={() => setze({ vergleichOffen: true })} type="button">
                {baeder.length < 2 ? "Noch eins wählen" : "Auswahl vergleichen"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-linie bg-white p-2.5 lg:hidden">
          <button className={`${KONTUR} whitespace-nowrap px-2 max-[359px]:text-[0.95rem]`} onClick={() => oeffne("live")} type="button">
            LiveBeratung
          </button>
          <button aria-label="Kostenlosen Vor-Ort-Termin vereinbaren" className={`${KNOPF} whitespace-nowrap px-2 max-[359px]:text-[0.95rem]`} onClick={() => oeffne("termin")} type="button">
            Vor-Ort-Termin
          </button>
        </div>
      )}

      <dialog
        aria-labelledby="vergleich-titel"
        className="m-auto max-h-[92dvh] w-[min(1080px,calc(100%-1.5rem))] overflow-auto rounded-[14px] bg-white p-0 text-anthrazit"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onClose={() => setze({ vergleichOffen: false })}
        ref={dialog}
      >
        <div className="p-4 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="kopf text-[1.8rem]" id="vergleich-titel">
            Badvergleich
          </h2>
          <button className="min-h-11 px-2 font-semibold underline underline-offset-4" onClick={() => setze({ vergleichOffen: false })} type="button">
            Schließen
          </button>
        </div>
        {baeder.length > 0 ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] table-fixed border-collapse text-left align-top">
              <thead>
                <tr>
                  <th className="w-[112px] sm:w-[160px]">
                    <span className="sr-only">Merkmal</span>
                  </th>
                  {baeder.map((m) => (
                    <th className="px-2 pb-3 align-top" key={m.slug} scope="col">
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-foto">
                        <Badbild m={m} sizes="300px" />
                      </span>
                      <span className="kopf mt-2 block text-[1.35rem]">Bad {m.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zeilen.map(([t, wert]) => (
                  <tr className="border-t border-linie" key={t}>
                    <th className="py-2.5 pr-2 align-top text-sm font-semibold text-leise" scope="row">
                      {t}
                    </th>
                    {baeder.map((m) => (
                      <td className={`px-2 py-2.5 align-top ${t === "Beispielpreis" ? "kopf text-[1.3rem]" : ""}`} key={m.slug}>
                        {wert(m)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-linie">
                  <td />
                  {baeder.map((m) => (
                    <td className="px-2 pt-4 align-top" key={m.slug}>
                      <Link aria-label={`Bad ${m.name} ansehen`} className={`${KONTUR} w-full`} href={`/bad/${m.slug}`} onClick={() => setze({ vergleichOffen: false })}>
                        Bad ansehen
                      </Link>
                      <button
                        aria-label={`Vor-Ort-Termin zu Bad ${m.name} vereinbaren`}
                        className={`${KNOPF} mt-2 w-full`}
                        onClick={() => setze({ modell: m.slug, vergleichOffen: false, fenster: "termin" })}
                        type="button"
                      >
                        Vor-Ort-Termin
                      </button>
                      <button className="mt-1 min-h-11 w-full text-sm font-semibold underline underline-offset-4" onClick={() => vergleichen(m.slug)} type="button">
                        Entfernen
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-4">
            Wähle bis zu drei Bäder aus.{" "}
            <Link className={TEXTLINK} href="/#kollektion" onClick={() => setze({ vergleichOffen: false })}>
              Zur Kollektion
            </Link>
          </p>
        )}
        </div>
      </dialog>
    </>
  );
}
