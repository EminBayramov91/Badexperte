/* ---------------------------------------------------------------------------
   Der Katalog — eine Quelle für Übersicht, Detailseiten, Berater, Vergleich
   und Anfrage.

   Namen, Klassen, Raumgrößen und Beispielpreise stammen aus
   catalog-demo.json. Alle neun Datensätze sind Entwürfe ("draft"):
   Produkte, Mengen und Preise legt RADEX noch fest. Bis dahin steht an jedem
   Preis „Beispielpreis“ und an jedem Foto „Beispielfoto“.

   Dusche/Wanne und Stil beschreiben, was auf dem Beispielfoto zu sehen ist.
--------------------------------------------------------------------------- */

export type Klasse = "Classic" | "Comfort" | "Exklusiv";
export type Art = "Dusche" | "Badewanne" | "Dusche und Wanne";
export type Stil = "Hell" | "Dunkel" | "Warm" | "Marmoroptik";

export interface Bild {
  src: string;
  alt: string;
  fokus?: string;
}

export interface Modell {
  id: string;
  slug: string;
  name: string;
  klasse: Klasse;
  preis: number;
  preisstand: string;
  raum: string;
  /** für Filter und Berater, in m² */
  von: number;
  bis: number;
  art: Art;
  stil: Stil;
  status: "draft" | "freigegeben";
  bild: Bild;
}

const STAND = "Entwurf 12/2026";

export const MODELLE: Modell[] = [
  {
    id: "BE-001",
    slug: "luna",
    name: "Luna",
    klasse: "Classic",
    preis: 9999,
    preisstand: STAND,
    raum: "4–5 m²",
    von: 4,
    bis: 5,
    art: "Dusche",
    stil: "Hell",
    status: "draft",
    bild: { src: "/bilder/modelle/luna.webp", alt: "Kleines Bad mit Eckdusche aus Glas, wandhängendem WC und weißen Fliesen", fokus: "50% 62%" },
  },
  {
    id: "BE-002",
    slug: "emma",
    name: "Emma",
    klasse: "Classic",
    preis: 10999,
    preisstand: STAND,
    raum: "5–6 m²",
    von: 5,
    bis: 6,
    art: "Dusche",
    stil: "Hell",
    status: "draft",
    bild: { src: "/bilder/modelle/emma.webp", alt: "Helles Bad mit Waschtisch, WC und Glasdusche auf dunklem Fliesenboden", fokus: "50% 58%" },
  },
  {
    id: "BE-003",
    slug: "mila",
    name: "Mila",
    klasse: "Classic",
    preis: 11999,
    preisstand: STAND,
    raum: "6–7 m²",
    von: 6,
    bis: 7,
    art: "Badewanne",
    stil: "Dunkel",
    status: "draft",
    bild: { src: "/bilder/modelle/mila.jpg", alt: "Bad mit Badewanne, wandhängendem WC und anthrazitfarbenen Fliesen", fokus: "50% 60%" },
  },
  {
    id: "BE-004",
    slug: "nora",
    name: "Nora",
    klasse: "Comfort",
    preis: 13999,
    preisstand: STAND,
    raum: "5–6 m²",
    von: 5,
    bis: 6,
    art: "Dusche",
    stil: "Dunkel",
    status: "draft",
    bild: { src: "/bilder/modelle/nora.webp", alt: "Bodengleiche Dusche mit grauen Großformatfliesen, Mosaikstreifen und Wandnische", fokus: "50% 30%" },
  },
  {
    id: "BE-005",
    slug: "sofia",
    name: "Sofia",
    klasse: "Comfort",
    preis: 14999,
    preisstand: STAND,
    raum: "6–8 m²",
    von: 6,
    bis: 8,
    art: "Badewanne",
    stil: "Warm",
    status: "draft",
    bild: { src: "/bilder/modelle/sofia.jpg", alt: "Helles Familienbad mit Badewanne, Sitzbank am Fenster und holzfarbenen Fliesen", fokus: "55% 60%" },
  },
  {
    id: "BE-006",
    slug: "ella",
    name: "Ella",
    klasse: "Comfort",
    preis: 15999,
    preisstand: STAND,
    raum: "7–9 m²",
    von: 7,
    bis: 9,
    art: "Dusche",
    stil: "Warm",
    status: "draft",
    bild: { src: "/bilder/modelle/ella.webp", alt: "Breiter Waschtisch mit Holzfront, Hochschrank und beleuchtetem Spiegel", fokus: "50% 52%" },
  },
  {
    id: "BE-007",
    slug: "victoria",
    name: "Victoria",
    klasse: "Exklusiv",
    preis: 17999,
    preisstand: STAND,
    raum: "6–8 m²",
    von: 6,
    bis: 8,
    art: "Dusche",
    stil: "Marmoroptik",
    status: "draft",
    bild: { src: "/bilder/modelle/victoria.webp", alt: "Bodengleiche Dusche in Marmoroptik mit Glaswand unter der Dachschräge", fokus: "40% 42%" },
  },
  {
    id: "BE-008",
    slug: "valentina",
    name: "Valentina",
    klasse: "Exklusiv",
    preis: 19999,
    preisstand: STAND,
    raum: "8–10 m²",
    von: 8,
    bis: 10,
    art: "Badewanne",
    stil: "Warm",
    status: "draft",
    bild: { src: "/bilder/modelle/valentina.webp", alt: "Großes Bad mit Waschschale auf Holz, Regalnischen und Badewanne am Fenster", fokus: "40% 60%" },
  },
  {
    id: "BE-009",
    slug: "isabella",
    name: "Isabella",
    klasse: "Exklusiv",
    preis: 22999,
    preisstand: STAND,
    raum: "9–12 m²",
    von: 9,
    bis: 12,
    art: "Dusche und Wanne",
    stil: "Marmoroptik",
    status: "draft",
    bild: { src: "/bilder/modelle/isabella.webp", alt: "Großes Bad mit freistehender Wanne und bodengleicher Dusche in Marmoroptik", fokus: "50% 55%" },
  },
];

export const KLASSEN: { name: Klasse; geplant: number; text: string; ab: number; modell: string }[] = [
  { name: "Classic", geplant: 40, text: "Einfach schön. Alles, was ein modernes Alltagsbad braucht.", ab: 9999, modell: "emma" },
  { name: "Comfort", geplant: 40, text: "Ein bisschen mehr. Mehr Komfort, Stauraum und Ausstattungsdetails.", ab: 13999, modell: "ella" },
  { name: "Exklusiv", geplant: 20, text: "Das gewisse Etwas. Besondere Materialien und gehobene Ausstattung.", ab: 17999, modell: "isabella" },
];

export const ARTEN = ["Dusche", "Badewanne"] as const;
export const STILE: Stil[] = ["Hell", "Dunkel", "Warm", "Marmoroptik"];
export const PREISGRENZEN = [13000, 17000, 25000];

export const RAUM_OFFEN = "Noch nicht bekannt";
export const RAUMGROESSEN: { label: string; von: number; bis: number }[] = [
  { label: "Bis 4 m²", von: 0, bis: 4 },
  { label: "4–6 m²", von: 4, bis: 6 },
  { label: "6–8 m²", von: 6, bis: 8 },
  { label: "8–10 m²", von: 8, bis: 10 },
  { label: "Über 10 m²", von: 10, bis: 99 },
];

export interface Upgrade {
  label: string;
  text: string;
  bild: Bild;
}

export const UPGRADES: Upgrade[] = [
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
    label: "Komfortausstattung",
    text: "Haltegriffe, Sitz, mehr Bewegungsfläche",
    bild: { src: "/bilder/extras/komfort.jpg", alt: "Bad mit schwellenloser Dusche, Haltegriffen und Hocker", fokus: "60% 50%" },
  },
];

export const ENTHALTEN = [
  "Rückbau & Entsorgung",
  "Untergrundvorbereitung",
  "Abdichtung",
  "Wand- und Bodenfliesen",
  "Sanitärausstattung",
  "Badmöbel & Spiegel",
  "Montagearbeiten",
  "Abnahme",
];

export const PREISZUSATZ = "Badpaket zzgl. erforderlicher Installationstechnik";

export const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;

export const modell = (slug: string | null | undefined) => MODELLE.find((m) => m.slug === slug);

export function passtRaum(m: Modell, label: string): boolean {
  const r = RAUMGROESSEN.find((x) => x.label === label);
  return !r || (r.bis >= m.von && r.von < m.bis);
}

export function passtArt(m: Modell, art: string): boolean {
  return !art || m.art === art || m.art === "Dusche und Wanne";
}
