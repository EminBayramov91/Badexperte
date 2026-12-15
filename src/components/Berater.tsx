"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { BERATER } from "@/lib/inhalt";
import { MODELLE, RAUMGROESSEN, RAUM_OFFEN, euro, passtArt, passtRaum, type Klasse, type Modell } from "@/lib/katalog";
import { FILTER_LEER, filtere, setze, useProjekt, type Beratung } from "@/lib/projekt";

import { Foto, KNOPF } from "./Teile";

/* ---------------------------------------------------------------------------
   LiveBeratung: eine Frage nach der anderen, rechts stehen die Bäder, die
   gerade passen. Antworten per Klick oder getippt.

   Der Berater liest nur den Katalog. Er nennt keine Preise außerhalb davon
   und verspricht keine Machbarkeit. Das Live-Gespräch per Stimme folgt,
   sobald der eigene Sprachagent für Badexperte eingerichtet ist.
--------------------------------------------------------------------------- */

const KLASSE_ZU: Record<string, Klasse> = {
  "Schön & preisbewusst": "Classic",
  "Mehr Komfort": "Comfort",
  "Besondere Materialien": "Exklusiv",
};

type FrageId = "wichtig" | "raum" | "art" | "stauraum";

const FRAGEN: { id: FrageId; frage: string; antworten: string[] }[] = [
  { id: "wichtig", frage: "Was ist dir bei deinem neuen Bad besonders wichtig?", antworten: Object.keys(KLASSE_ZU) },
  { id: "raum", frage: "Wie groß ist dein Bad ungefähr?", antworten: [...RAUMGROESSEN.map((r) => r.label), RAUM_OFFEN] },
  { id: "art", frage: "Duschst du lieber, oder brauchst du eine Badewanne?", antworten: ["Dusche", "Badewanne", "Beides", "Noch offen"] },
  { id: "stauraum", frage: "Möchtest du mehr Stauraum?", antworten: ["Ja, gerne", "Nein, passt so"] },
];

const STAURAUM = "Zusätzlicher Stauraum";

function bewerte(m: Modell, b: Beratung): number {
  let p = 0;
  if (b.wichtig && KLASSE_ZU[b.wichtig] === m.klasse) p += 4;
  if (b.raum && b.raum !== RAUM_OFFEN) p += passtRaum(m, b.raum) ? 5 : -3;
  if (b.art === "Beides") p += m.art === "Dusche und Wanne" ? 3 : 0;
  else if (b.art === "Dusche" || b.art === "Badewanne") p += passtArt(m, b.art) ? 3 : -1;
  if (b.budget) p += m.preis <= b.budget ? 3 : -5;
  return p;
}

/** Was an einem Vorschlag nicht zu den Antworten passt — wird offen genannt */
function abweichung(m: Modell, b: Beratung): string {
  const teile: string[] = [];
  if (b.raum && b.raum !== RAUM_OFFEN && !passtRaum(m, b.raum)) teile.push(`gedacht für ${m.raum}`);
  if (b.art === "Beides" && m.art !== "Dusche und Wanne") teile.push(`nur ${m.art}`);
  if ((b.art === "Dusche" || b.art === "Badewanne") && !passtArt(m, b.art)) teile.push(`mit ${m.art}`);
  if (b.budget && m.preis > b.budget) teile.push(`über ${euro(b.budget)}`);
  return teile.join(", ");
}

/** Freitext: erkennt Quadratmeter, Höchstpreis, Dusche/Wanne, Stauraum, Wunschklasse */
function verstehe(text: string): { b: Beratung; worte: string[] } {
  const t = text.toLowerCase();
  const b: Beratung = {};
  const worte: string[] = [];

  const qm = t.match(/(\d{1,2}(?:[.,]\d+)?)\s*(?:m²|m2|qm|quadratmeter)/);
  if (qm) {
    const n = Number(qm[1].replace(",", "."));
    const r = RAUMGROESSEN.find((x) => n <= x.bis);
    if (r) {
      b.raum = r.label;
      worte.push(`Raumgröße ${r.label}`);
    }
  }
  const geld = t.match(/(\d{1,3}(?:[.\s]\d{3})+|\d{4,6})\s*(?:€|euro|eur)?/) ?? t.match(/(\d{1,3})\s*(?:tausend|k\b)/);
  if (geld) {
    const roh = Number(geld[1].replace(/\D/g, ""));
    const n = roh < 1000 ? roh * 1000 : roh;
    if (n >= 5000 && n <= 200000) {
      b.budget = n;
      worte.push(`Badpaket bis ${euro(n)}`);
    }
  }
  const dusche = /dusch/.test(t);
  const wanne = /wanne/.test(t);
  if (dusche || wanne) {
    b.art = dusche && wanne ? "Beides" : dusche ? "Dusche" : "Badewanne";
    worte.push(b.art === "Beides" ? "Dusche und Badewanne" : b.art);
  }
  if (/stauraum|schrank|platz für|verstauen/.test(t)) {
    b.stauraum = "Ja, gerne";
    worte.push("mehr Stauraum");
  }
  const klasse = /günstig|preiswert|einfach|classic|budget|sparen/.test(t)
    ? "Schön & preisbewusst"
    : /exklusiv|marmor|luxus|edel|besonder/.test(t)
      ? "Besondere Materialien"
      : /komfort|comfort|bequem/.test(t)
        ? "Mehr Komfort"
        : "";
  if (klasse) {
    b.wichtig = klasse;
    worte.push(klasse);
  }
  return { b, worte };
}

export function Berater() {
  const { beratung, upgrades } = useProjekt();
  const [zurueckAuf, setZurueckAuf] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [echo, setEcho] = useState("");

  const offen = FRAGEN.findIndex((f) => !beratung[f.id]);
  const stelle = zurueckAuf ?? (offen === -1 ? FRAGEN.length : offen);
  const frage = FRAGEN[stelle];
  const vorschlaege = [...MODELLE].sort((a, b) => bewerte(b, beratung) - bewerte(a, beratung)).slice(0, 3);

  const antworte = (neu: Beratung) => {
    setze((p) => ({
      beratung: { ...p.beratung, ...neu },
      ...(neu.raum ? { raum: neu.raum } : {}),
      ...(neu.stauraum === "Ja, gerne" && !p.upgrades.includes(STAURAUM) ? { upgrades: [...p.upgrades, STAURAUM] } : {}),
      ...(neu.stauraum === "Nein, passt so" ? { upgrades: p.upgrades.filter((u) => u !== STAURAUM) } : {}),
    }));
    setZurueckAuf(null);
  };

  const senden = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const { b, worte } = verstehe(text);
    if (worte.length) {
      antworte(b);
      setEcho(`Verstanden: ${worte.join(", ")}.`);
      setText("");
    } else {
      setEcho("Das konnte ich nicht zuordnen. Schreib zum Beispiel: „6 m², Badewanne, bis 15.000 €“.");
    }
  };

  const neu = () => {
    setze((p) => ({ beratung: {}, upgrades: p.upgrades.filter((u) => u !== STAURAUM) }));
    setZurueckAuf(null);
    setEcho("");
  };

  const b = beratung;
  const zeigeAlle = () =>
    filtere({
      ...FILTER_LEER,
      klasse: b.wichtig ? KLASSE_ZU[b.wichtig] : "",
      raum: b.raum && b.raum !== RAUM_OFFEN ? b.raum : "",
      art: b.art === "Dusche" || b.art === "Badewanne" ? b.art : "",
      preis: b.budget ?? 0,
    });

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
      <div className="flex min-w-0 flex-col rounded-[14px] bg-navy-tief p-5 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-foto">
            <Image alt={BERATER.alt} className="object-cover object-top" fill sizes="80px" src={BERATER.src} />
          </span>
          <p>
            <span className="block font-bold">Dein virtueller Badberater</span>
            <span className="block text-sm text-white/80">Digitale Figur, kein Mensch</span>
          </p>
        </div>

        <div aria-live="polite" className="mt-6 min-h-[17rem]">
          {frage ? (
            <div className="ein" key={frage.id}>
              <p className="text-sm font-semibold text-lime">
                Frage {stelle + 1} von {FRAGEN.length}
              </p>
              <h3 className="kopf mt-1 text-[1.55rem] sm:text-[1.9rem]">{frage.frage}</h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {frage.antworten.map((a) => (
                  <button
                    aria-pressed={beratung[frage.id] === a}
                    className="min-h-12 rounded-knopf bg-white px-4 py-2 text-left font-semibold text-navy transition-colors hover:bg-lime aria-pressed:bg-lime focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime"
                    key={a}
                    onClick={() => {
                      setEcho("");
                      antworte({ [frage.id]: a });
                    }}
                    type="button"
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="ein">
              <h3 className="kopf text-[1.55rem] sm:text-[1.9rem]">Diese drei Bäder passen am besten.</h3>
              <p className="mt-2 text-white/85">
                {[b.wichtig, b.raum !== RAUM_OFFEN && b.raum, b.art !== "Noch offen" && (b.art === "Beides" ? "Dusche und Wanne" : b.art), b.budget && `bis ${euro(b.budget)}`, upgrades.includes(STAURAUM) && "mehr Stauraum"]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="mt-3 text-white/85">Ich gebe deine Auswahl gerne an unser Fachteam weiter. Ob alles in deinen Raum passt, prüfen wir vor dem Angebot.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button className={KNOPF} onClick={() => setze({ vergleich: vorschlaege.map((m) => m.slug), vergleichOffen: true })} type="button">
                  Diese drei vergleichen
                </button>
                <Link
                  className="inline-flex min-h-12 items-center rounded-knopf border-[1.5px] border-white px-5 font-semibold hover:bg-white hover:text-navy"
                  href="/#anfrage"
                  onClick={() => setze((p) => ({ modell: p.modell || vorschlaege[0].slug }))}
                >
                  Rückruf anfragen
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-x-6">
          {stelle > 0 && (
            <button className="min-h-11 font-semibold underline underline-offset-4" onClick={() => setZurueckAuf(stelle - 1)} type="button">
              Zurück
            </button>
          )}
          {offen !== 0 && (
            <button className="min-h-11 font-semibold underline underline-offset-4" onClick={neu} type="button">
              Neu beginnen
            </button>
          )}
        </div>

        <form className="mt-auto border-t border-white/20 pt-5" onSubmit={senden}>
          <label className="text-sm font-semibold" htmlFor="berater-text">
            Oder schreib einfach, was du suchst
          </label>
          <div className="mt-2 flex gap-2">
            <input
              autoComplete="off"
              className="min-h-12 min-w-0 flex-1 rounded-knopf bg-white px-3.5 text-navy placeholder:text-leise focus-visible:outline-3 focus-visible:outline-lime"
              id="berater-text"
              maxLength={200}
              onChange={(e) => setText(e.target.value)}
              placeholder="6 m², Badewanne"
              value={text}
            />
            <button className={KNOPF} type="submit">
              Senden
            </button>
          </div>
          <p aria-live="polite" className="mt-2 min-h-6 text-sm">
            {echo}
          </p>
        </form>
      </div>

      <div className="min-w-0">
        <p className="font-semibold">{offen === 0 ? "Drei Bäder aus der Kollektion" : "Passt gerade zu deinen Antworten"}</p>
        <ul className="mt-3 space-y-3">
          {vorschlaege.map((m) => {
            const ab = abweichung(m, beratung);
            return (
              <li className="ein" key={m.slug}>
                <Link className="group flex items-stretch overflow-hidden rounded-foto bg-white text-navy focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime" href={`/bad/${m.slug}`}>
                  <span className="relative block w-32 shrink-0 sm:w-52">
                    <Foto bild={m.bild} sizes="(min-width: 640px) 210px, 130px" />
                  </span>
                  <span className="min-w-0 flex-1 p-3.5 sm:p-5">
                    <span className="kopf block text-[1.35rem] group-hover:underline group-hover:decoration-lime group-hover:decoration-4 group-hover:underline-offset-4">Bad {m.name}</span>
                    <span className="mt-1 block">
                      {m.klasse}, {m.raum}, {m.art}
                    </span>
                    <span className="mt-2 block text-sm text-leise">Beispielpreis</span>
                    <span className="kopf block text-[1.35rem]">{euro(m.preis)}</span>
                    {ab && <span className="mt-1.5 block text-sm font-medium">Weicht ab: {ab}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link className="mt-3 inline-flex min-h-11 items-center font-semibold text-lime underline underline-offset-4" href="/#kollektion" onClick={zeigeAlle}>
          In der Kollektion weitersuchen
        </Link>
      </div>
    </div>
  );
}
