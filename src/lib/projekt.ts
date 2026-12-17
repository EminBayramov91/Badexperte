"use client";

import { useSyncExternalStore } from "react";

import { ANGABEN, ARBEITEN, WUENSCHE, type Angabe } from "./auswahl";
import { RAUM_OFFEN, RAUMGROESSEN, modell, passtArt, preis, schnitt, thema, type Klasse, type Merkmal, type Modell, type Schnitt, type Stil } from "./katalog";

/* ---------------------------------------------------------------------------
   Ein gemeinsamer Stand für Katalog, Badseite, LiveBeratung, Projekttafel
   und Anfrage. Was einmal ausgewählt ist, wird nirgends noch einmal gefragt.

   Im Browser gespeichert werden nur Auswahlen. Name, Kontakt und
   Postleitzahl bleiben im Arbeitsspeicher und sind nach dem Schließen der
   Seite weg. Filter gelten nur für den laufenden Besuch.
--------------------------------------------------------------------------- */

export interface Filter {
  klasse: Klasse | "";
  preis: number;
  art: string;
  stil: Stil | "";
  nurFavoriten: boolean;
  thema: string;
  merkmale: Merkmal[];
  schnitt: Schnitt | "";
}

export interface Beratung {
  stil?: string;
  raum?: string;
  art?: string;
  wuensche?: string;
  budget?: number;
}

export interface Kontakt {
  name: string;
  erreichbar: string;
  plz: string;
}

/** Das Projektfenster: LiveBeratung mit Tafel oder nur die Tafel zum Termin */
export type Fenster = "" | "live" | "termin";

export interface Projekt {
  modell: string;
  favoriten: string[];
  vergleich: string[];
  raum: string;
  upgrades: string[];
  /** Angaben zu den Arbeiten; wer nichts sagt, bekommt „Vor Ort prüfen“ */
  angaben: Record<string, Angabe>;
  beratung: Beratung;
  kontakt: Kontakt;
  filter: Filter;
  vergleichOffen: boolean;
  fenster: Fenster;
}

export const FILTER_LEER: Filter = { klasse: "", preis: 0, art: "", stil: "", nurFavoriten: false, thema: "", merkmale: [], schnitt: "" };

const LEER: Projekt = {
  modell: "",
  favoriten: [],
  vergleich: [],
  raum: RAUM_OFFEN,
  upgrades: [],
  angaben: {},
  beratung: {},
  kontakt: { name: "", erreichbar: "", plz: "" },
  filter: FILTER_LEER,
  vergleichOffen: false,
  fenster: "",
};

const SCHLUESSEL = "badexperte-projekt";

let stand: Projekt = LEER;
let geladen = false;
const hoerer = new Set<() => void>();

function laden() {
  geladen = true;
  try {
    const roh = localStorage.getItem(SCHLUESSEL);
    if (roh) {
      const p = { ...LEER, ...(JSON.parse(roh) as Partial<Projekt>) };
      const gross = (r?: string) => RAUMGROESSEN.some((x) => x.label === r);
      /* Bäder, Größen und Wünsche früherer Fassungen gibt es nicht mehr */
      stand = {
        ...LEER,
        modell: modell(p.modell) ? p.modell : "",
        favoriten: p.favoriten.filter((s) => modell(s)),
        vergleich: p.vergleich.filter((s) => modell(s)),
        raum: gross(p.raum) ? p.raum : RAUM_OFFEN,
        upgrades: p.upgrades.filter((u) => WUENSCHE.some((w) => w.label === u)),
        angaben: Object.fromEntries(Object.entries(p.angaben).filter(([id, a]) => Object.hasOwn(ANGABEN, a) && ARBEITEN.some((x) => x.id === id))),
        beratung: !p.beratung.raum || p.beratung.raum === RAUM_OFFEN || gross(p.beratung.raum) ? p.beratung : {},
      };
    }
  } catch {
    /* Speicher gesperrt: Auswahl gilt dann nur für diesen Besuch */
  }
}

function lesen(): Projekt {
  if (!geladen) laden();
  return stand;
}

function anmelden(f: () => void) {
  hoerer.add(f);
  return () => {
    hoerer.delete(f);
  };
}

export function setze(teil: Partial<Projekt> | ((p: Projekt) => Partial<Projekt>)) {
  const vorher = lesen();
  stand = { ...vorher, ...(typeof teil === "function" ? teil(vorher) : teil) };
  try {
    const { modell, favoriten, vergleich, raum, upgrades, angaben, beratung } = stand;
    localStorage.setItem(SCHLUESSEL, JSON.stringify({ modell, favoriten, vergleich, raum, upgrades, angaben, beratung }));
  } catch {
    /* siehe oben */
  }
  hoerer.forEach((f) => f());
}

export function useProjekt(): Projekt {
  return useSyncExternalStore(anmelden, lesen, () => LEER);
}

const umschalten = <T,>(liste: T[], wert: T) => (liste.includes(wert) ? liste.filter((x) => x !== wert) : [...liste, wert]);

export const VERGLEICH_MAX = 3;

export const favorit = (slug: string) => setze((p) => ({ favoriten: umschalten(p.favoriten, slug) }));
export const upgrade = (label: string) => setze((p) => ({ upgrades: umschalten(p.upgrades, label) }));
export const merke = (labels: string[]) => setze((p) => ({ upgrades: [...new Set([...p.upgrades, ...labels])] }));
export const vergleichen = (slug: string) =>
  setze((p) => (!p.vergleich.includes(slug) && p.vergleich.length >= VERGLEICH_MAX ? {} : { vergleich: umschalten(p.vergleich, slug) }));
export const filtere = (f: Partial<Filter>) => setze((p) => ({ filter: { ...p.filter, ...f } }));
export const mitMerkmal = (m: Merkmal) => setze((p) => ({ filter: { ...p.filter, merkmale: umschalten(p.filter.merkmale, m) } }));
export const kontaktiere = (k: Partial<Kontakt>) => setze((p) => ({ kontakt: { ...p.kontakt, ...k } }));
/** Die Größe steht an zwei Stellen: in der Tafel und als Antwort im Gespräch */
export const raumIst = (raum: string) => setze((p) => ({ raum, beratung: { ...p.beratung, raum } }));
export const arbeit = (id: string, angabe: Angabe | "") =>
  setze((p) => {
    const angaben = { ...p.angaben };
    if (angabe) angaben[id] = angabe;
    else delete angaben[id];
    return { angaben };
  });
export const oeffne = (fenster: Exclude<Fenster, "">, slug?: string) => setze(slug ? { fenster, modell: slug } : { fenster });

export const passtFilter = (m: Modell, f: Filter, favoriten: string[]) =>
  (!f.klasse || m.klasse === f.klasse) &&
  (!f.preis || preis(m) <= f.preis) &&
  passtArt(m, f.art) &&
  (!f.stil || m.stil === f.stil) &&
  (!f.schnitt || schnitt(m) === f.schnitt) &&
  f.merkmale.every((x) => m.merkmale.includes(x)) &&
  (!f.thema || !!thema(f.thema)?.passt(m)) &&
  (!f.nurFavoriten || favoriten.includes(m.slug));

/** Auf der Startseite zu den Bädern springen, nachdem ein Filter gesetzt ist */
export const zurKollektion = () => document.getElementById("kollektion")?.scrollIntoView();
