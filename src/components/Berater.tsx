"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { BERATER } from "@/lib/inhalt";
import { AUSSTATTUNG_HINWEIS, MODELLE, RAUMGROESSEN, RAUM_OFFEN, STILE, euro, groesse, kollektion, passtArt, passtRaum, preis, type Modell, type Stil } from "@/lib/katalog";
import { FILTER_LEER, filtere, setze, useProjekt, type Beratung } from "@/lib/projekt";

import { Badbild } from "./Raumbild";
import { KNOPF } from "./Teile";

/* ---------------------------------------------------------------------------
   LiveBeratung: eine Frage nach der anderen, rechts stehen die Bäder, die
   gerade passen. Antworten per Klick oder getippt.

   Der Berater liest nur den Katalog. Er nennt keine Preise außerhalb davon
   und verspricht keine Machbarkeit. Das Live-Gespräch per Stimme folgt,
   sobald der eigene Sprachagent für Badexperte eingerichtet ist.
--------------------------------------------------------------------------- */

type FrageId = "stil" | "raum" | "art" | "stauraum";

const STIL_OFFEN = "Noch offen";

const FRAGEN: { id: FrageId; frage: string; antworten: string[] }[] = [
  { id: "raum", frage: "Wie groß ist dein Bad ungefähr?", antworten: [...RAUMGROESSEN.map((r) => r.label), RAUM_OFFEN] },
  { id: "stil", frage: "Welche Richtung gefällt dir?", antworten: [...STILE, STIL_OFFEN] },
  { id: "art", frage: "Duschst du lieber, oder brauchst du eine Badewanne?", antworten: ["Dusche", "Badewanne", "Beides", "Noch offen"] },
  { id: "stauraum", frage: "Möchtest du mehr Stauraum?", antworten: ["Ja, gerne", "Nein, passt so"] },
];

const STAURAUM = "Zusätzlicher Stauraum";

function bewerte(m: Modell, b: Beratung): number {
  let p = 0;
  if (b.stil === m.stil) p += 2;
  if (b.raum && b.raum !== RAUM_OFFEN) p += passtRaum(m, b.raum) ? 5 : -3;
  if (b.art === "Beides") p += m.art === "Dusche und Wanne" ? 3 : 0;
  else if (b.art === "Dusche" || b.art === "Badewanne") p += passtArt(m, b.art) ? 3 : -1;
  if (b.budget) p += preis(m) <= b.budget ? 3 : -5;
  return p;
}

/** Was an einem Vorschlag nicht zu den Antworten passt — wird offen genannt */
function abweichung(m: Modell, b: Beratung): string {
  const teile: string[] = [];
  if (b.raum && b.raum !== RAUM_OFFEN && !passtRaum(m, b.raum)) teile.push(`gedacht für Bäder ${groesse(m)}`);
  if (b.art === "Beides" && m.art !== "Dusche und Wanne") teile.push(`nur ${m.art}`);
  if ((b.art === "Dusche" || b.art === "Badewanne") && !passtArt(m, b.art)) teile.push(`mit ${m.art}`);
  if (b.budget && preis(m) > b.budget) teile.push(`über ${euro(b.budget)}`);
  return teile.join(", ");
}

/** Freitext: erkennt Quadratmeter, Höchstpreis, Dusche/Wanne, Stauraum, Stil */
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
  /* ohne €, „bis“ oder glatte Tausend ist eine Zahl kein Preis, sondern z. B. eine Postleitzahl */
  const geld =
    t.match(/(\d{1,3}(?:[.\s]\d{3})+|\d{4,6})\s*(?:€|euro|eur\b)/) ??
    t.match(/(?:bis|unter|maximal|max\.?|höchstens|budget|etwa|rund|circa|ca\.?)\s*(?:zu\s*)?(\d{1,3}(?:[.\s]\d{3})+|\d{4,6})/) ??
    t.match(/\b(\d{1,3}[.\s]?000)\b/) ??
    t.match(/(\d{1,3})\s*(?:tausend|k\b)/);
  if (geld) {
    const roh = Number(geld[1].replace(/\D/g, ""));
    const n = roh < 1000 ? roh * 1000 : roh;
    if (n >= 5000 && n <= 200000) {
      b.budget = n;
      worte.push(`Ausstattung bis ${euro(n)}`);
    }
  }
  /* „keine Wanne“, „ohne Dusche“, „statt Badewanne“, „Wanne brauche ich nicht“ */
  const abgelehnt = (w: string) => new RegExp(`(?:kein\\w*|ohne|statt|nicht)\\s+(?:eine[rn]?\\s+|die\\s+)?(?:bade)?${w}|${w}\\w*\\s+(?:(?:brauche|will|möchte|muss)\\s+(?:ich\\s+)?)?(?:nicht|nein)`).test(t);
  const ohneDusche = abgelehnt("dusch");
  const ohneWanne = abgelehnt("wanne");
  const dusche = (/dusch/.test(t) && !ohneDusche) || ohneWanne;
  const wanne = (/wanne/.test(t) && !ohneWanne) || ohneDusche;
  if (dusche !== wanne || (dusche && !ohneDusche && !ohneWanne)) {
    b.art = dusche && wanne ? "Beides" : dusche ? "Dusche" : "Badewanne";
    worte.push(b.art === "Beides" ? "Dusche und Badewanne" : b.art);
  }
  if (/stauraum|schrank|platz für|verstauen/.test(t)) {
    b.stauraum = "Ja, gerne";
    worte.push("mehr Stauraum");
  }
  const stil: Stil | "" = /stein|marmor|edel/.test(t) ? "Naturstein" : /warm|holz|eiche|sand|beige/.test(t) ? "Warm" : /hell|weiß|weiss/.test(t) ? "Hell" : "";
  if (stil) {
    b.stil = stil;
    worte.push(`Stil ${stil}`);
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
  /* sobald etwas passt, fallen unpassende Bäder weg, statt die Liste aufzufüllen */
  const sortiert = [...MODELLE].sort((a, b) => bewerte(b, beratung) - bewerte(a, beratung));
  const etwasPasst = bewerte(sortiert[0], beratung) > 0;
  const vorschlaege = sortiert.filter((m) => !etwasPasst || bewerte(m, beratung) > 0).slice(0, 3);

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
      klasse: RAUMGROESSEN.find((r) => r.label === b.raum)?.klasse ?? "",
      art: b.art === "Dusche" || b.art === "Badewanne" ? b.art : "",
      preis: b.budget ?? 0,
    });

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
      <div className="flex min-w-0 flex-col rounded-[14px] bg-anthrazit-tief p-5 sm:p-8">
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
              <p className="text-sm font-semibold text-white/80">
                Frage {stelle + 1} von {FRAGEN.length}
              </p>
              <h3 className="kopf mt-1 text-[1.55rem] sm:text-[1.9rem]">{frage.frage}</h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {frage.antworten.map((a) => (
                  <button
                    aria-pressed={beratung[frage.id] === a}
                    className="min-h-12 rounded-knopf bg-white px-4 py-2 text-left font-semibold text-anthrazit transition-colors hover:bg-buehne aria-pressed:bg-buehne focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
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
              <h3 className="kopf text-[1.55rem] sm:text-[1.9rem]">{vorschlaege.length > 1 ? "Diese Bäder passen am besten." : "Dieses Bad passt am besten."}</h3>
              <p className="mt-2 text-white/85">
                {[b.stil !== STIL_OFFEN && b.stil, b.raum !== RAUM_OFFEN && b.raum, b.art !== "Noch offen" && (b.art === "Beides" ? "Dusche und Wanne" : b.art), b.budget && `bis ${euro(b.budget)}`, upgrades.includes(STAURAUM) && "mehr Stauraum"]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="mt-3 text-white/85">Ich gebe deine Auswahl gerne an unser Fachteam weiter. Ob alles in deinen Raum passt, prüfen wir vor dem Angebot.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {vorschlaege.length > 1 && (
                  <button className={KNOPF} onClick={() => setze({ vergleich: vorschlaege.map((m) => m.slug), vergleichOffen: true })} type="button">
                    Diese Bäder vergleichen
                  </button>
                )}
                <Link
                  className="inline-flex min-h-12 items-center rounded-knopf border-[1.5px] border-white px-5 font-semibold hover:bg-white hover:text-anthrazit"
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
              className="min-h-12 min-w-0 flex-1 rounded-knopf bg-white px-3.5 text-anthrazit placeholder:text-leise focus-visible:outline-3 focus-visible:outline-white"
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
                <Link className="group flex items-stretch overflow-hidden rounded-foto bg-white text-anthrazit focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white" href={`/bad/${m.slug}`}>
                  <span className="relative block w-32 shrink-0 sm:w-52">
                    <Badbild m={m} sizes="(min-width: 640px) 210px, 130px" />
                  </span>
                  <span className="min-w-0 flex-1 p-3.5 sm:p-5">
                    <span className="kopf block text-[1.35rem] group-hover:underline group-hover:underline-offset-4">Bad {m.name}</span>
                    <span className="mt-1 block">
                      {kollektion(m.klasse).name}, {groesse(m)}, {m.art}
                    </span>
                    <span className="kopf mt-2 block text-[1.35rem]">{euro(preis(m))}</span>
                    <span className="block text-sm text-leise">Beispielpreis. {AUSSTATTUNG_HINWEIS}</span>
                    {ab && <span className="mt-1.5 block text-sm font-medium">Weicht ab: {ab}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href="/#kollektion" onClick={zeigeAlle}>
          In der Kollektion weitersuchen
        </Link>
      </div>
    </div>
  );
}
