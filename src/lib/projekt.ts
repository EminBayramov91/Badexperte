"use client";

import { useSyncExternalStore } from "react";

import { RAUM_OFFEN, RAUMGROESSEN, WUENSCHE, modell, type Klasse, type Stil } from "./katalog";

/* ---------------------------------------------------------------------------
   Ein gemeinsamer Stand für Katalog, Detailseite, Berater und Anfrage.

   Im Browser gespeichert werden nur Auswahlen (Modell, Favoriten, Vergleich,
   Raumgröße, Erweiterungen, Antworten im Berater) — nie Name oder Telefon.
   Filter gelten nur für den laufenden Besuch.
--------------------------------------------------------------------------- */

export interface Filter {
  klasse: Klasse | "";
  preis: number;
  art: string;
  stil: Stil | "";
  nurFavoriten: boolean;
}

export interface Beratung {
  stil?: string;
  raum?: string;
  art?: string;
  stauraum?: string;
  budget?: number;
}

export interface Projekt {
  modell: string;
  favoriten: string[];
  vergleich: string[];
  raum: string;
  upgrades: string[];
  beratung: Beratung;
  filter: Filter;
  vergleichOffen: boolean;
}

export const FILTER_LEER: Filter = { klasse: "", preis: 0, art: "", stil: "", nurFavoriten: false };

const LEER: Projekt = {
  modell: "",
  favoriten: [],
  vergleich: [],
  raum: RAUM_OFFEN,
  upgrades: [],
  beratung: {},
  filter: FILTER_LEER,
  vergleichOffen: false,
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
        modell: modell(p.modell) ? p.modell : "",
        favoriten: p.favoriten.filter((s) => modell(s)),
        vergleich: p.vergleich.filter((s) => modell(s)),
        raum: gross(p.raum) ? p.raum : RAUM_OFFEN,
        upgrades: p.upgrades.filter((u) => WUENSCHE.some((w) => w.label === u)),
        beratung: p.beratung.stil !== undefined || gross(p.beratung.raum) ? p.beratung : {},
        filter: FILTER_LEER,
        vergleichOffen: false,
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
    const { modell, favoriten, vergleich, raum, upgrades, beratung } = stand;
    localStorage.setItem(SCHLUESSEL, JSON.stringify({ modell, favoriten, vergleich, raum, upgrades, beratung }));
  } catch {
    /* siehe oben */
  }
  hoerer.forEach((f) => f());
}

export function useProjekt(): Projekt {
  return useSyncExternalStore(anmelden, lesen, () => LEER);
}

const umschalten = (liste: string[], wert: string) => (liste.includes(wert) ? liste.filter((x) => x !== wert) : [...liste, wert]);

export const VERGLEICH_MAX = 3;

export const favorit = (slug: string) => setze((p) => ({ favoriten: umschalten(p.favoriten, slug) }));
export const upgrade = (label: string) => setze((p) => ({ upgrades: umschalten(p.upgrades, label) }));
export const vergleichen = (slug: string) =>
  setze((p) => (!p.vergleich.includes(slug) && p.vergleich.length >= VERGLEICH_MAX ? {} : { vergleich: umschalten(p.vergleich, slug) }));
export const filtere = (f: Partial<Filter>) => setze((p) => ({ filter: { ...p.filter, ...f } }));
