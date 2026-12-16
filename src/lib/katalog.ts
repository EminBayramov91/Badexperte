import { KATEGORIEN, produkt, type Kategorie, type Produkt } from "./produkte";
import type { P2, P3, Raum } from "./raum";

/* ---------------------------------------------------------------------------
   Der Katalog — eine Quelle für Präsentation, Übersicht, Detailseiten,
   Berater, Vergleich und Anfrage.

   Sechs Musterbäder: drei Kollektionen nach Raumgröße, je zwei Bäder.
   Grundlage ist das Umsetzungsbriefing vom 15.12.2026. Alle Datensätze sind
   Entwürfe ("draft"): Preise, Stücklisten und Einbau sind noch nicht
   freigegeben. Bis dahin steht an jedem Preis „Beispielpreis“.

   Der Preis gilt nur für die Ausstattung. AUSSTATTUNG_HINWEIS steht deshalb
   überall direkt am Preis.
--------------------------------------------------------------------------- */

export type Klasse = "Mini" | "Komfort" | "Premium";
export type Art = "Dusche" | "Badewanne" | "Dusche und Wanne";
export type Stil = "Hell" | "Warm" | "Naturstein";

export interface Bild {
  src: string;
  alt: string;
  fokus?: string;
}

export interface Posten {
  /** Artikelnummer; fehlt sie, ist das Produkt noch nicht ausgewählt */
  kbn?: string;
  ersatz?: { kategorie: Kategorie; name: string; masse: string; hinweis: string };
  /** Menge für den Musterraum; 0 heißt: erst nach dem Aufmaß */
  menge: number;
  /** ohne Angabe „Stück“ */
  einheit?: string;
  /** Stelle des nummerierten Punkts in der Raumansicht, in cm */
  punkt: P3;
  /** Stelle auf der Visualisierung, in Prozent von links und oben */
  foto?: P2;
  /** Stelle im Grundriss, nur für Dinge, die dort zu sehen sind */
  plan?: P2;
  /** Gehört nicht zum Preis: der Grund steht so auf Karte, Liste und in der Mail */
  extra?: string;
}

export interface Modell {
  id: string;
  slug: string;
  name: string;
  klasse: Klasse;
  art: Art;
  stil: Stil;
  status: "draft" | "freigegeben";
  text: string;
  /** Visualisierung genau dieses Bads; fehlt sie, zeigen alle Karten das Raummodell */
  bild?: Bild & {
    /** Anteil der Bildbreite, den der Raum einnimmt; der Rand daneben wird abgeschnitten */
    schnitt: number;
  };
  /** Zweiter Blick und Detail, stehen auf der Badseite unter dem Hauptbild */
  ansichten?: (Bild & { titel: string })[];
  raum: Raum;
  posten: Posten[];
}

export interface Kollektion {
  klasse: Klasse;
  name: string;
  groesse: string;
  preis: number;
  text: string;
}

export const PREISSTAND = "Entwurf 12/2026";
export const AUSSTATTUNG_HINWEIS = "Nur Ausstattung – ohne Einbau und Sanierung";

export const KOLLEKTIONEN: Kollektion[] = [
  { klasse: "Mini", name: "RAUMWUNDER", groesse: "bis 3 m²", preis: 9999, text: "Für kleine Bäder, in denen trotzdem alles seinen Platz hat." },
  { klasse: "Komfort", name: "WOHLFÜHLBAD", groesse: "über 3 bis 6 m²", preis: 14999, text: "Für jeden Tag. Mit Stauraum und der Wahl zwischen Dusche und Wanne." },
  { klasse: "Premium", name: "LIEBLINGSBAD", groesse: "über 6 m²", preis: 24999, text: "Für große Bäder. Wanne, eigene Dusche und ein breiter Waschplatz." },
];

/* Ein fester Preis verlangt feste Produkte und Mengen. Die Fliesen sind noch
   nicht ausgewählt, die Nische wird gebaut: beides zählt deshalb nicht dazu. */
const FLIESEN = (masse: string, punkt: P3, foto: P2, name = "Wand- und Bodenfliesen"): Posten => ({
  ersatz: { kategorie: "Wand- und Bodenelemente", name, masse, hinweis: "Die Fliesen suchst du mit uns aus. Menge und Preis stehen nach dem Aufmaß in deinem Angebot." },
  menge: 0,
  punkt,
  foto,
  extra: "Noch nicht im Preis enthalten",
});

const NISCHE: Posten = {
  ersatz: { kategorie: "Licht", name: "Beleuchtete Wandnische", masse: "60 × 24 cm", hinweis: "Die Nische bauen wir beim Einbau in die Wand. Preis und Ausführung stehen in deinem Angebot." },
  menge: 1,
  punkt: [252, 0, 124],
  foto: [64.2, 34.8],
  extra: "Gehört zum Einbau, nicht im Preis enthalten",
};

export const MODELLE: Modell[] = [
  {
    id: "RW-1",
    slug: "luna",
    name: "Luna",
    klasse: "Mini",
    art: "Dusche",
    stil: "Warm",
    status: "draft",
    text: "Dusche über Eck, WC unter dem Fenster und ein flacher Waschplatz. Boden in Eichenoptik.",
    bild: { src: "/bilder/musterbad/luna.webp", alt: "Visualisierung von Bad Luna: Eckdusche links, WC unter dem Fenster, Waschtisch an der linken Wand", schnitt: 0.62 },
    ansichten: [
      { src: "/bilder/musterbad/luna-blick2.webp", titel: "Blick zur Tür", alt: "Visualisierung von Bad Luna, Blick zur Tür: Waschtisch mit Lichtspiegel rechts, Handtuchhalter links" },
      { src: "/bilder/musterbad/luna-detail.webp", titel: "Der Waschplatz", alt: "Visualisierung von Bad Luna: Waschtisch mit Armatur und Lichtspiegel aus der Nähe, dahinter die Dusche" },
    ],
    raum: {
      b: 150,
      t: 200,
      fenster: { wand: "H", von: 92, bis: 138, unten: 128, oben: 198 },
      tuer: [65, 140],
      wand: "#f1e9dc",
      boden: "#c9a67c",
      sockel: "#e8dcc9",
      textil: "#a9b39b",
      wandfliese: [30, 60],
      bodenfliese: [20, 150],
      moebel: [
        { art: "platten", wand: "H", von: 0, bis: 80, farbe: "#dfcfb6" },
        { art: "platten", wand: "L", von: 0, bis: 90, farbe: "#d9c8ae" },
        { art: "duschwanne", x: 0, y: 0, b: 80, t: 90 },
        { art: "duschsystem", wand: "L", u: 42 },
        { art: "wc", wand: "H", mitte: 115, breite: 36, tiefe: 48, vorwand: [80, 150] },
        { art: "glas", von: [80, 0], bis: [80, 90], unten: 3, oben: 203, tuer: true },
        { art: "glas", von: [0, 90], bis: [80, 90], unten: 3, oben: 203, tuer: true },
        { art: "waschtisch", wand: "L", von: 115, breite: 60, tiefe: 40, becken: [30] },
        { art: "spiegel", wand: "L", von: 115, breite: 60 },
        { art: "halter", wand: "R", von: 105 },
      ],
    },
    posten: [
      { kbn: "V3DE60KT", menge: 1, punkt: [30, 160, 78], foto: [32.3, 63.8], plan: [12, 145] },
      { kbn: "ESM", menge: 1, punkt: [8, 145, 104], foto: [27.2, 54.2] },
      { kbn: "CLDSO", menge: 1, punkt: [10, 42, 108], foto: [35.5, 42.4], plan: [12, 42] },
      { kbn: "V42KB31R", menge: 1, punkt: [44, 42, 204], foto: [43.6, 11.8] },
      { kbn: "V32HB3R", menge: 1, punkt: [14, 52, 164], foto: [37, 25.4] },
      { kbn: "V3DESETWCKOSVT", menge: 1, punkt: [115, 50, 36], foto: [59.5, 65.7], plan: [115, 40] },
      { kbn: "V1TRENTCH", menge: 1, punkt: [115, 13, 103], foto: [59.3, 45.3] },
      { kbn: "V3M9080SP", menge: 1, punkt: [40, 60, 3], foto: [46.3, 74.3], plan: [40, 66] },
      { kbn: "V32FE80PHL", menge: 1, punkt: [58, 90, 60], foto: [41.9, 57.4], plan: [40, 90] },
      { kbn: "V32FE90PHL", menge: 1, punkt: [80, 60, 130], foto: [51.5, 35.7], plan: [80, 45] },
      { kbn: "V3DEWCSET", menge: 1, punkt: [146, 14, 60], foto: [66, 66.3] },
      { kbn: "V3DEBH60", menge: 1, punkt: [146, 158, 112], foto: [73.1, 51], plan: [146, 135] },
      { kbn: "V3LSP6080U", menge: 1, punkt: [3, 145, 158], foto: [27.2, 28.7] },
      { kbn: "V3WV01", menge: 2, einheit: "Platten", punkt: [40, 0, 118], foto: [45.8, 32] },
      { kbn: "V5FB05", menge: 2, einheit: "Pakete", punkt: [100, 170, 0], foto: [50.2, 89.3], plan: [100, 150] },
      FLIESEN("Hell und warm, Auswahl folgt", [148, 180, 165], [72.3, 25.5], "Wandfliesen"),
    ],
  },
  {
    id: "RW-2",
    slug: "emma",
    name: "Emma",
    klasse: "Mini",
    art: "Dusche",
    stil: "Hell",
    status: "draft",
    text: "Tür an der langen Seite, Dusche rechts. Der Waschplatz hat zwei Schubladen.",
    bild: { src: "/bilder/musterbad/emma.webp", alt: "Visualisierung von Bad Emma: Waschtisch links, WC unter dem Fenster, Eckdusche rechts", schnitt: 0.78 },
    ansichten: [
      { src: "/bilder/musterbad/emma-blick2.webp", titel: "Blick auf den Waschplatz", alt: "Visualisierung von Bad Emma, Blick auf den Waschplatz: weißer Waschtisch mit Lichtspiegel, rechts das WC unter dem Fenster" },
      { src: "/bilder/musterbad/emma-detail.webp", titel: "Platz in der Schublade", alt: "Visualisierung von Bad Emma: Waschtisch aus der Nähe, die obere Schublade steht offen" },
    ],
    raum: {
      b: 200,
      t: 150,
      fenster: { wand: "H", von: 60, bis: 108, unten: 128, oben: 198 },
      tuer: [100, 175],
      wand: "#f6f4ef",
      boden: "#cfc8bc",
      sockel: "#e9e5dc",
      textil: "#c58f6c",
      wandfliese: [30, 60],
      bodenfliese: [60, 60],
      moebel: [
        { art: "duschwanne", x: 120, y: 0, b: 80, t: 90 },
        { art: "duschsystem", wand: "R", u: 42 },
        { art: "wc", wand: "H", mitte: 84, breite: 36, tiefe: 48, vorwand: [48, 120] },
        { art: "glas", von: [120, 0], bis: [120, 90], unten: 3, oben: 203, tuer: true },
        { art: "glas", von: [120, 90], bis: [200, 90], unten: 3, oben: 203, tuer: true },
        { art: "waschtisch", wand: "L", von: 70, breite: 60, tiefe: 50, becken: [30], frei: 70, schrank: { hoehe: 50, farbe: "#efeee9", spalten: 1 } },
        { art: "spiegel", wand: "L", von: 70, breite: 60 },
        { art: "halter", wand: "L", von: 4 },
      ],
    },
    posten: [
      { kbn: "VO60M", menge: 1, punkt: [36, 115, 85], foto: [28.5, 57.4], plan: [12, 100] },
      { kbn: "ESM", menge: 1, punkt: [8, 98, 106], foto: [22.3, 53.3] },
      { kbn: "CLDSO", menge: 1, punkt: [190, 42, 108], foto: [75, 44.5], plan: [188, 42] },
      { kbn: "V42KB31R", menge: 1, punkt: [156, 42, 204], foto: [66.8, 12.4] },
      { kbn: "V32HB3R", menge: 1, punkt: [186, 52, 164], foto: [73.8, 25.8] },
      { kbn: "V3DESETWCKOSVT", menge: 1, punkt: [84, 50, 36], foto: [46.6, 67.6], plan: [84, 40] },
      { kbn: "V1TRENTCH", menge: 1, punkt: [84, 13, 103], foto: [46.8, 46.7] },
      { kbn: "VOWTUM602B", menge: 1, punkt: [50, 105, 48], foto: [32.5, 70] },
      { kbn: "V3M9080SP", menge: 1, punkt: [160, 60, 3], foto: [66.1, 79.4], plan: [160, 66] },
      { kbn: "V32FE80PHL", menge: 1, punkt: [142, 90, 60], foto: [68.9, 57.4], plan: [160, 90] },
      { kbn: "V32FE90PHL", menge: 1, punkt: [120, 60, 130], foto: [57.9, 35.7], plan: [120, 45] },
      { kbn: "V3DEWCSET", menge: 1, punkt: [56, 13, 75], foto: [54, 68.9] },
      { kbn: "V3DEBH60", menge: 1, punkt: [5, 18, 96], foto: [28.9, 42.7], plan: [5, 34] },
      { kbn: "V3LSP6080U", menge: 1, punkt: [3, 100, 158], foto: [21.3, 30.6] },
      FLIESEN("Weiß und hellgrau, Auswahl folgt", [100, 125, 0], [48.9, 89.3]),
    ],
  },
  {
    id: "WB-1",
    slug: "sofia",
    name: "Sofia",
    klasse: "Komfort",
    art: "Badewanne",
    stil: "Warm",
    status: "draft",
    text: "Eingeflieste Wanne unter dem Fenster, mit Glaswand auch zum Duschen. Möbel in Eichendekor.",
    bild: { src: "/bilder/musterbad/sofia.webp", alt: "Visualisierung von Bad Sofia: Wanne mit Glaswand unter dem Fenster, WC links, Waschtisch und Schrank in Eiche rechts", schnitt: 0.78 },
    ansichten: [
      { src: "/bilder/musterbad/sofia-blick2.webp", titel: "Blick zur Tür", alt: "Visualisierung von Bad Sofia, Blick zur Tür: Schrank und Waschtisch in Eichendekor links, WC rechts" },
      { src: "/bilder/musterbad/sofia-detail.webp", titel: "Duschen in der Wanne", alt: "Visualisierung von Bad Sofia: Handbrause und Armatur über der Wanne, links die Glaswand" },
    ],
    raum: {
      b: 200,
      t: 300,
      fenster: { wand: "H", von: 70, bis: 160, unten: 112, oben: 196 },
      tuer: [60, 140],
      wand: "#efe5d5",
      boden: "#d3c1a6",
      sockel: "#e2d2ba",
      textil: "#7f9488",
      wandfliese: [60, 60],
      bodenfliese: [60, 60],
      moebel: [
        { art: "wanne", x: 0, y: 0, b: 170, t: 75 },
        { art: "ablage", x: 170, y: 0, b: 30, t: 75, hoehe: 57 },
        { art: "wannenarmatur", wand: "L", u: 38 },
        { art: "brausestange", wand: "L", u: 60 },
        { art: "glas", von: [0, 74], bis: [120, 74], unten: 57, oben: 205, tuer: true },
        { art: "wc", wand: "L", mitte: 128, breite: 36, tiefe: 54, vorwand: [92, 164] },
        { art: "halter", wand: "L", von: 185 },
        { art: "waschtisch", wand: "R", von: 132, breite: 80, tiefe: 50, becken: [40], schrank: { hoehe: 56, farbe: "#a97c54", spalten: 1 } },
        { art: "spiegel", wand: "R", von: 132, breite: 80 },
        { art: "schrank", wand: "R", von: 88, breite: 30, tiefe: 34, unten: 40, hoehe: 112, farbe: "#a97c54" },
      ],
    },
    posten: [
      { kbn: "VO80M", menge: 1, punkt: [166, 195, 85], foto: [73.1, 54.6], plan: [188, 172] },
      { kbn: "ESM", menge: 1, punkt: [192, 166, 108], foto: [79.7, 50.5] },
      { kbn: "V3DEW", menge: 1, punkt: [32, 34, 78], foto: [32.3, 48.8], plan: [10, 38] },
      { kbn: "V32BG953R", menge: 1, punkt: [12, 60, 150], foto: [32.5, 23.6] },
      { kbn: "V3DESETWCOSVT", menge: 1, punkt: [50, 128, 42], foto: [33.2, 68.9], plan: [42, 128] },
      { kbn: "V1TRENTCH", menge: 1, punkt: [12, 150, 100], foto: [26.7, 45.4] },
      { kbn: "VOWTUM803H", menge: 1, punkt: [150, 172, 50], foto: [69.7, 67] },
      { kbn: "VOHHS303RH", menge: 1, punkt: [176, 103, 138], foto: [68.3, 30.6], plan: [183, 103] },
      { kbn: "V3SM170SS", menge: 1, punkt: [110, 45, 52], foto: [48.9, 53.6], plan: [95, 38] },
      { kbn: "AURO2BW5070AHL", menge: 1, punkt: [90, 74, 135], foto: [40.9, 26.8], plan: [60, 75] },
      { kbn: "V3DEWCSET", menge: 1, punkt: [13, 150, 58], foto: [27, 56.6] },
      { kbn: "V3DEBH60", menge: 1, punkt: [5, 232, 106], foto: [19.1, 56.1], plan: [5, 215] },
      { kbn: "V3LSP8080U", menge: 1, punkt: [197, 176, 164], foto: [79.5, 28.7] },
      FLIESEN("Sandfarben, Auswahl folgt", [100, 240, 0], [50.2, 82.3]),
    ],
  },
  {
    id: "WB-2",
    slug: "nora",
    name: "Nora",
    klasse: "Komfort",
    art: "Dusche",
    stil: "Hell",
    status: "draft",
    text: "Offene Dusche mit fester Glaswand, viel Platz davor. Möbel in glänzendem Sandton.",
    bild: { src: "/bilder/musterbad/nora.webp", alt: "Visualisierung von Bad Nora: offene Dusche mit Glaswand und Waschtisch links, WC unter dem Fenster, Schrank rechts", schnitt: 0.77 },
    ansichten: [
      { src: "/bilder/musterbad/nora-blick2.webp", titel: "Blick zur Tür", alt: "Visualisierung von Bad Nora, Blick zur Tür: Hochschrank und Handtuchhalter links, Waschtisch mit Lichtspiegel rechts" },
      { src: "/bilder/musterbad/nora-detail.webp", titel: "Die Regendusche", alt: "Visualisierung von Bad Nora: Kopfbrause, Handbrause und Thermostat hinter der Glaswand" },
    ],
    raum: {
      b: 200,
      t: 300,
      fenster: { wand: "H", von: 108, bis: 176, unten: 128, oben: 198 },
      tuer: [90, 170],
      wand: "#f4f1ea",
      boden: "#c4bcae",
      sockel: "#e4ddd0",
      textil: "#8aa0ac",
      wandfliese: [60, 60],
      bodenfliese: [60, 60],
      moebel: [
        { art: "duschwanne", x: 0, y: 0, b: 90, t: 120 },
        { art: "duschsystem", wand: "L", u: 50 },
        { art: "wc", wand: "H", mitte: 142, breite: 36, tiefe: 54, vorwand: [92, 200] },
        { art: "glas", von: [90, 0], bis: [90, 100], unten: 3, oben: 203 },
        { art: "waschtisch", wand: "L", von: 150, breite: 80, tiefe: 50, becken: [40], schrank: { hoehe: 56, farbe: "#d8c9ae", spalten: 1 } },
        { art: "spiegel", wand: "L", von: 150, breite: 80 },
        { art: "schrank", wand: "R", von: 145, breite: 30, tiefe: 34, unten: 40, hoehe: 112, farbe: "#d8c9ae" },
        { art: "halter", wand: "R", von: 215 },
      ],
    },
    posten: [
      { kbn: "VO80M", menge: 1, punkt: [34, 213, 85], foto: [29.3, 53.8], plan: [12, 190] },
      { kbn: "ESM", menge: 1, punkt: [8, 184, 108], foto: [23, 50.2] },
      { kbn: "DEDSO", menge: 1, punkt: [10, 50, 108], foto: [30.3, 40.8], plan: [12, 50] },
      { kbn: "V42KB31R", menge: 1, punkt: [44, 50, 204], foto: [37.1, 14.2] },
      { kbn: "V32HB3R", menge: 1, punkt: [14, 60, 164], foto: [30.8, 22.3] },
      { kbn: "V3DESETWCOSVT", menge: 1, punkt: [142, 55, 38], foto: [57.2, 60.6], plan: [142, 42] },
      { kbn: "V1TRENTCH", menge: 1, punkt: [142, 13, 103], foto: [56.9, 40.8] },
      { kbn: "VOWTUM803L", menge: 1, punkt: [50, 190, 50], foto: [34.2, 65] },
      { kbn: "VOHHS303RL", menge: 1, punkt: [182, 175, 120], foto: [72.3, 35.7], plan: [183, 160] },
      { kbn: "V3M12090SP", menge: 1, punkt: [70, 56, 3], foto: [41.7, 70.8], plan: [45, 90] },
      { kbn: "V3WS8100HL", menge: 1, punkt: [90, 70, 130], foto: [47.6, 30.6], plan: [90, 50] },
      { kbn: "V3DEWCSET", menge: 1, punkt: [172, 13, 72], foto: [64.8, 61.2] },
      { kbn: "V3DEBH60", menge: 1, punkt: [195, 245, 104], foto: [80.4, 54.2], plan: [195, 245] },
      { kbn: "V3LSP8080U", menge: 1, punkt: [3, 194, 164], foto: [22.3, 28.1] },
      FLIESEN("Hell und matt, Auswahl folgt", [125, 225, 0], [53.6, 84.8]),
    ],
  },
  {
    id: "LB-1",
    slug: "isabella",
    name: "Isabella",
    klasse: "Premium",
    art: "Dusche und Wanne",
    stil: "Naturstein",
    status: "draft",
    text: "Wanne und bodengleiche Dusche nebeneinander, Dusch-WC und ein Waschplatz mit breiter Ablage.",
    bild: { src: "/bilder/musterbad/isabella.webp", alt: "Visualisierung von Bad Isabella: langer Waschtisch links, Wanne unter dem Fenster, bodengleiche Dusche mit Lichtnische und Dusch-WC rechts", schnitt: 0.89 },
    ansichten: [
      { src: "/bilder/musterbad/isabella-blick2.webp", titel: "Waschplatz und Wanne", alt: "Visualisierung von Bad Isabella: langer Waschtisch mit Lichtspiegel, daneben die Wanne unter dem Fenster" },
      { src: "/bilder/musterbad/isabella-detail.webp", titel: "Dusche mit Lichtnische", alt: "Visualisierung von Bad Isabella: Kopfbrause, Handbrause und beleuchtete Wandnische in der Dusche" },
    ],
    raum: {
      b: 300,
      t: 300,
      fenster: { wand: "H", von: 45, bis: 160, unten: 108, oben: 196 },
      tuer: [110, 190],
      wand: "#e9e3d9",
      boden: "#bcb1a2",
      sockel: "#d5cabb",
      textil: "#6f7d74",
      wandfliese: [60, 120],
      bodenfliese: [60, 60],
      moebel: [
        { art: "wanne", x: 0, y: 0, b: 180, t: 80 },
        { art: "ablage", x: 180, y: 0, b: 18, t: 80, hoehe: 57 },
        { art: "wannenarmatur", wand: "L", u: 40 },
        { art: "brausestange", wand: "L", u: 64 },
        { art: "duschflaeche", x: 200, y: 0, b: 100, t: 120 },
        { art: "nische", wand: "H", von: 222, breite: 60, unten: 112, hoehe: 24 },
        { art: "duschsystem", wand: "R", u: 55 },
        { art: "glas", von: [200, 0], bis: [200, 100], unten: 0, oben: 200 },
        { art: "wc", wand: "R", mitte: 180, breite: 37, tiefe: 59, vorwand: [140, 220] },
        { art: "waschtisch", wand: "L", von: 142, breite: 120, tiefe: 50, becken: [86], schrank: { hoehe: 50, farbe: "#c3a47b", spalten: 2 } },
        { art: "spiegel", wand: "L", von: 142, breite: 120 },
        { art: "schrank", wand: "R", von: 266, breite: 30, tiefe: 34, unten: 40, hoehe: 112, farbe: "#c3a47b" },
        { art: "halter", wand: "L", von: 82 },
      ],
    },
    posten: [
      { kbn: "VO120ML", menge: 1, punkt: [34, 246, 85], foto: [23.8, 56.8], plan: [12, 202] },
      { kbn: "ESM", menge: 1, punkt: [8, 224, 108], foto: [12.8, 55] },
      { kbn: "V3DEW", menge: 1, punkt: [32, 36, 76], foto: [27.8, 46.4], plan: [10, 40] },
      { kbn: "V32BG953R", menge: 1, punkt: [12, 64, 160], foto: [27.8, 28] },
      { kbn: "DEDSO", menge: 1, punkt: [290, 55, 108], foto: [72.9, 41.2], plan: [288, 55] },
      { kbn: "V42KB31R", menge: 1, punkt: [256, 55, 204], foto: [67.4, 18.8] },
      { kbn: "V32HB3R", menge: 1, punkt: [286, 65, 164], foto: [72.7, 26.4] },
      { kbn: "DEDWWC", menge: 1, punkt: [246, 180, 42], foto: [72.3, 68.9], plan: [258, 180] },
      { kbn: "V1TRENTCH", menge: 1, punkt: [288, 180, 103], foto: [79.5, 46] },
      { kbn: "VOWTUM1204LE", menge: 1, punkt: [50, 166, 55], foto: [24.2, 69.5] },
      { kbn: "VOHHS303RE", menge: 1, punkt: [283, 296, 110], foto: [87.6, 40.8], plan: [283, 281] },
      { kbn: "V3SM180SS", menge: 1, punkt: [100, 46, 52], foto: [40.4, 53.6], plan: [90, 40] },
      { kbn: "V3WS8100HL", menge: 1, punkt: [200, 88, 92], foto: [56.1, 48.5], plan: [200, 50] },
      { kbn: "V4DS100", menge: 1, punkt: [240, 8, 2], foto: [62.5, 63.4], plan: [250, 8] },
      { kbn: "V3DEWCSET", menge: 1, punkt: [287, 196, 58], foto: [80.1, 58] },
      { kbn: "V3DEBH60", menge: 1, punkt: [6, 112, 118], foto: [22.4, 38.3], plan: [5, 112] },
      { kbn: "V3LSP12080U", menge: 1, punkt: [3, 216, 164], foto: [14.5, 30.6] },
      NISCHE,
      FLIESEN("Großes Format in Natursteinoptik, Auswahl folgt", [150, 240, 0], [50.2, 84.2]),
    ],
  },
  {
    id: "LB-2",
    slug: "victoria",
    name: "Victoria",
    klasse: "Premium",
    art: "Dusche und Wanne",
    stil: "Naturstein",
    status: "draft",
    text: "Wanne für zwei am Fenster, Dusche gegenüber und zwei Waschplätze nebeneinander.",
    bild: { src: "/bilder/musterbad/victoria.webp", alt: "Visualisierung von Bad Victoria: Wanne am Fenster links, Dusch-WC in der Mitte, bodengleiche Dusche und Doppelwaschtisch rechts", schnitt: 0.95 },
    ansichten: [
      { src: "/bilder/musterbad/victoria-blick2.webp", titel: "Wanne am Fenster", alt: "Visualisierung von Bad Victoria: lange Wanne am Fenster mit Handbrause, rechts das Dusch-WC" },
      { src: "/bilder/musterbad/victoria-detail.webp", titel: "Waschplatz für zwei", alt: "Visualisierung von Bad Victoria: Doppelwaschtisch mit zwei Armaturen und Lichtspiegel aus der Nähe" },
    ],
    raum: {
      b: 300,
      t: 300,
      fenster: { wand: "L", von: 35, bis: 150, unten: 108, oben: 196 },
      tuer: [90, 170],
      wand: "#e4e0da",
      boden: "#9f9890",
      sockel: "#c9c2b8",
      textil: "#b98a67",
      wandfliese: [60, 120],
      bodenfliese: [60, 60],
      moebel: [
        { art: "wanne", x: 0, y: 0, b: 80, t: 180 },
        { art: "wannenarmatur", wand: "L", u: 90 },
        { art: "brausestange", wand: "L", u: 168 },
        { art: "duschflaeche", x: 200, y: 0, b: 100, t: 120 },
        { art: "nische", wand: "H", von: 222, breite: 60, unten: 112, hoehe: 24 },
        { art: "duschsystem", wand: "R", u: 55 },
        { art: "wc", wand: "H", mitte: 135, breite: 37, tiefe: 59, vorwand: [80, 198] },
        { art: "glas", von: [200, 0], bis: [200, 100], unten: 0, oben: 200 },
        { art: "waschtisch", wand: "R", von: 150, breite: 120, tiefe: 48, becken: [31, 89] },
        { art: "spiegel", wand: "R", von: 150, breite: 120 },
        { art: "halter", wand: "L", von: 210 },
      ],
    },
    posten: [
      { kbn: "V3DE120MDT", menge: 1, punkt: [253, 210, 78], foto: [74.8, 61.2], plan: [288, 210] },
      { kbn: "ESM", menge: 2, punkt: [292, 181, 106], foto: [88.2, 56.8] },
      { kbn: "V3DEW", menge: 1, punkt: [8, 98, 86], foto: [22.3, 53], plan: [10, 90] },
      { kbn: "V32BG953R", menge: 1, punkt: [12, 168, 150], foto: [16.2, 26.5] },
      { kbn: "DEDSO", menge: 1, punkt: [290, 55, 108], foto: [74.2, 42.6], plan: [288, 55] },
      { kbn: "V42KB31R", menge: 1, punkt: [256, 55, 204], foto: [68, 18.9] },
      { kbn: "V32HB3R", menge: 1, punkt: [286, 65, 164], foto: [73.1, 27.6] },
      { kbn: "DEDWWC", menge: 1, punkt: [135, 60, 38], foto: [45.5, 62.8], plan: [135, 45] },
      { kbn: "V1TRENTCH", menge: 1, punkt: [135, 13, 103], foto: [46, 42.7] },
      { kbn: "ONAD180", menge: 1, punkt: [44, 40, 52], foto: [29.3, 59.3], plan: [42, 45] },
      { kbn: "V3WS8100HL", menge: 1, punkt: [200, 80, 178], foto: [55.8, 31], plan: [200, 50] },
      { kbn: "V4DS100", menge: 1, punkt: [240, 8, 2], foto: [63.8, 66.3], plan: [250, 8] },
      { kbn: "V3DEWCSET", menge: 1, punkt: [184, 13, 62], foto: [52.1, 57] },
      { kbn: "V3DEBH60", menge: 1, punkt: [5, 240, 118], foto: [10, 60.6], plan: [5, 240] },
      { kbn: "V3LSP12080U", menge: 1, punkt: [297, 215, 158], foto: [85.9, 31.9] },
      NISCHE,
      FLIESEN("Großes Format in Natursteinoptik, Auswahl folgt", [160, 240, 0], [48.9, 87.4]),
      { kbn: "WLBASICEKS", menge: 1, extra: "Option, nicht im Preis enthalten", punkt: [44, 150, 52], foto: [23.2, 75.3], plan: [42, 140] },
    ],
  },
];

export const kollektion = (klasse: Klasse) => KOLLEKTIONEN.find((k) => k.klasse === klasse)!;
export const preis = (m: Modell) => kollektion(m.klasse).preis;
export const groesse = (m: Modell) => kollektion(m.klasse).groesse;
export const flaeche = (m: Modell) => `${((m.raum.b * m.raum.t) / 10000).toLocaleString("de-DE")} m²`;
const meter = (cm: number) => (cm / 100).toLocaleString("de-DE", { minimumFractionDigits: 2 });
export const raummass = (m: Modell) => `${meter(m.raum.b)} × ${meter(m.raum.t)} m`;

export interface Zeile extends Posten {
  nr: number;
  kategorie: Kategorie;
  name: string;
  masse: string;
  produkt?: Produkt;
}

/** Stückliste in Katalogreihenfolge; die Nummern stehen an den Punkten im Bild */
export function stueckliste(m: Modell): Zeile[] {
  return m.posten
    .map((p) => {
      const x = p.kbn ? produkt(p.kbn) : undefined;
      const q = x ?? p.ersatz!;
      return { ...p, kategorie: q.kategorie, name: x ? `${x.hersteller} ${x.name}` : q.name, masse: q.masse, produkt: x };
    })
    .sort((a, b) => KATEGORIEN.indexOf(a.kategorie) - KATEGORIEN.indexOf(b.kategorie))
    .map((z, i) => ({ ...z, nr: i + 1 }));
}

export const menge = (z: Posten) => (z.menge ? `${z.menge} ${z.einheit ?? "Stück"}` : "nach Aufmaß");

export const ARTEN = ["Dusche", "Badewanne"] as const;
export const STILE: Stil[] = ["Hell", "Warm", "Naturstein"];
export const PREISGRENZEN = [10000, 15000, 25000];

export const RAUM_OFFEN = "Noch nicht bekannt";
export const RAUMGROESSEN: { label: string; bis: number; klasse: Klasse }[] = [
  { label: "Bis 3 m²", bis: 3, klasse: "Mini" },
  { label: "Über 3 bis 6 m²", bis: 6, klasse: "Komfort" },
  { label: "Über 6 m²", bis: 999, klasse: "Premium" },
];

export interface Wunsch {
  label: string;
  text: string;
  bild?: Bild;
}

export const UPGRADES: Wunsch[] = [
  {
    label: "Bodengleiche Dusche",
    text: "Einstieg ohne Stufe",
    bild: { src: "/bilder/extras/dusche-bodengleich.webp", alt: "Bodengleiche Dusche mit Glaswand", fokus: "20% 55%" },
  },
  {
    label: "Badewanne",
    text: "Statt oder neben der Dusche",
    bild: { src: "/bilder/extras/badewanne.webp", alt: "Gemauerte Badewanne am Fenster", fokus: "60% 60%" },
  },
  {
    label: "Zusätzlicher Stauraum",
    text: "Platz für Handtücher und Vorräte",
    bild: { src: "/bilder/extras/stauraum.webp", alt: "Hochschrank mit Holzfront neben dem Waschtisch", fokus: "40% 35%" },
  },
  {
    label: "Größerer Waschplatz",
    text: "Zwei Becken, ein Möbel",
    bild: { src: "/bilder/extras/waschplatz.webp", alt: "Doppelwaschtisch mit breitem Spiegel", fokus: "65% 55%" },
  },
  {
    label: "Handtuchheizkörper",
    text: "Warme Handtücher, trockener Raum",
    bild: { src: "/bilder/extras/handtuchheizkoerper.webp", alt: "Hoher weißer Handtuchheizkörper an der Badwand", fokus: "35% 45%" },
  },
  {
    label: "Barrierearmut",
    text: "Haltegriffe, Sitz, mehr Bewegungsfläche",
    bild: { src: "/bilder/extras/komfort.jpg", alt: "Bad mit schwellenloser Dusche, Haltegriffen und Hocker", fokus: "60% 50%" },
  },
];

/** Sonderwünsche, die über die Ausstattung hinausgehen */
export const SONDERWUENSCHE: Wunsch[] = [
  { label: "Fenster", text: "Erneuern oder versetzen" },
  { label: "Türen", text: "Neues Türblatt, andere Öffnung" },
  { label: "Fußbodenheizung", text: "Warmer Boden unter den Fliesen" },
  { label: "Licht", text: "Spots, Lichtnische, Steuerung" },
  { label: "Lüftung", text: "Für Bäder ohne Fenster" },
  { label: "Wellness", text: "Whirlsystem oder Dampfdusche" },
  { label: "Grundrissänderung", text: "Wände oder Anschlüsse versetzen" },
];

export const WUENSCHE = [...UPGRADES, ...SONDERWUENSCHE];

/** Hat das Bad schon, was der Wunsch ergänzen würde? */
export function enthalten(m: Modell | undefined, wunsch: string): boolean {
  if (!m) return false;
  const hat = (kbn: string) => m.posten.some((p) => p.kbn === kbn);
  if (wunsch === "Badewanne") return m.art !== "Dusche";
  if (wunsch === "Bodengleiche Dusche") return hat("V4DS100");
  if (wunsch === "Größerer Waschplatz") return hat("V3DE120MDT");
  return false;
}

/** Gehört zum Einbau dazu und ist nicht abwählbar */
export const EINBAU = [
  { titel: "Rückbau und Entsorgung", text: "Altes Bad ausbauen und abfahren" },
  { titel: "Sanitär", text: "Wasser, Abwasser, Vorwand, Anschlüsse" },
  { titel: "Elektro", text: "Leitungen, Steckdosen, Licht, Schutzmaßnahmen" },
  { titel: "Trockenbau und Abdichtung", text: "Untergrund herstellen, Nassbereiche abdichten" },
  { titel: "Fliesenarbeiten", text: "Wand und Boden verlegen und verfugen" },
  { titel: "Endmontage", text: "Ausstattung einbauen und anschließen" },
  { titel: "Fertigstellung und Übergabe", text: "Funktion prüfen, Bad übergeben" },
];

export const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;

export const modell = (slug: string | null | undefined) => MODELLE.find((m) => m.slug === slug);

export function passtRaum(m: Modell, label: string): boolean {
  const r = RAUMGROESSEN.find((x) => x.label === label);
  return !r || r.klasse === m.klasse;
}

export function passtArt(m: Modell, art: string): boolean {
  return !art || m.art === art || m.art === "Dusche und Wanne";
}
