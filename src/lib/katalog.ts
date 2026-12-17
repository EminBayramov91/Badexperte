/* ---------------------------------------------------------------------------
   Der Katalog: Karten, Filter, Vergleich, Beratung und Anfrage lesen hier.

   Sechs Musterbäder, drei Kollektionen nach Raumgröße. Räume und
   Stücklisten stehen in raeume.ts und gehen nur an die jeweilige Badseite.
   Ein weiteres Bad ist ein Eintrag hier und einer dort; Anzahl, Filter und
   Themen auf der Startseite ziehen von selbst nach.

   Alle Datensätze sind Entwürfe ("draft"): Preise, Stücklisten und Einbau
   sind noch nicht freigegeben. Bis dahin steht an jedem Preis
   „Beispielpreis“. Der Preis gilt nur für die Ausstattung,
   AUSSTATTUNG_HINWEIS steht deshalb überall direkt daneben.
--------------------------------------------------------------------------- */

export type Klasse = "Mini" | "Komfort" | "Premium";
export type Art = "Dusche" | "Badewanne" | "Dusche und Wanne";
export type Stil = "Hell" | "Warm" | "Naturstein";
/** nur, was die Stückliste hergibt; raeume.ts prüft das beim Bauen */
export type Merkmal = "Hochschrank" | "Bodengleiche Dusche" | "Dusch-WC" | "Doppelwaschplatz";
/** Entwurf → technische Prüfung → kaufmännische Prüfung → freigegeben → lieferbar */
export type Status = "draft" | "technik" | "kaufmaennisch" | "freigegeben" | "lieferbar";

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
  art: Art;
  stil: Stil;
  status: Status;
  text: string;
  /** Musterraum in cm: Breite, Tiefe */
  masse: [number, number];
  merkmale: Merkmal[];
  /** Maße des Waschtischs aus der Stückliste, für den Vergleich */
  waschtisch: string;
  /** Visualisierung genau dieses Bads */
  bild: Bild & {
    /** Anteil der Bildbreite, den der Raum einnimmt; der Rand daneben wird abgeschnitten */
    schnitt: number;
  };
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
export const PREIS_FUSSNOTE = "Beispielpreis inkl. MwSt.; Fliesen, Lieferkosten und Montagezubehör gesondert, solange nicht enthalten.";
export const VISUALISIERUNG_HINWEIS = "Visualisierungen von Musterbädern, keine Fotos fertiger Projekte.";

export const KOLLEKTIONEN: Kollektion[] = [
  { klasse: "Mini", name: "RAUMWUNDER", groesse: "bis 3 m²", preis: 9999, text: "Kleine Bäder clever gestalten." },
  { klasse: "Komfort", name: "WOHLFÜHLBAD", groesse: "über 3 bis 6 m²", preis: 14999, text: "Mehr Komfort für jeden Tag." },
  { klasse: "Premium", name: "LIEBLINGSBAD", groesse: "über 6 m²", preis: 24999, text: "Mehr Raum für deine persönlichen Wünsche." },
];

const M = "/bilder/musterbad/";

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
    masse: [150, 200],
    merkmale: [],
    waschtisch: "60 × 40 × 16,5 cm",
    bild: { src: `${M}luna.webp`, alt: "Visualisierung von Bad Luna: Eckdusche links, WC unter dem Fenster, Waschtisch an der linken Wand", schnitt: 0.62 },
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
    masse: [200, 150],
    merkmale: [],
    waschtisch: "60,4 × 50,2 cm",
    bild: { src: `${M}emma.webp`, alt: "Visualisierung von Bad Emma: Waschtisch links, WC unter dem Fenster, Eckdusche rechts", schnitt: 0.78 },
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
    masse: [200, 300],
    merkmale: ["Hochschrank"],
    waschtisch: "80,4 × 50,2 cm",
    bild: { src: `${M}sofia.webp`, alt: "Visualisierung von Bad Sofia: Wanne mit Glaswand unter dem Fenster, WC links, Waschtisch und Schrank in Eiche rechts", schnitt: 0.78 },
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
    masse: [200, 300],
    merkmale: ["Hochschrank"],
    waschtisch: "80,4 × 50,2 cm",
    bild: { src: `${M}nora.webp`, alt: "Visualisierung von Bad Nora: offene Dusche mit Glaswand und Waschtisch links, WC unter dem Fenster, Schrank rechts", schnitt: 0.77 },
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
    masse: [300, 300],
    merkmale: ["Hochschrank", "Bodengleiche Dusche", "Dusch-WC"],
    waschtisch: "120,4 × 50,2 cm",
    bild: { src: `${M}isabella.webp`, alt: "Visualisierung von Bad Isabella: langer Waschtisch links, Wanne unter dem Fenster, bodengleiche Dusche mit Lichtnische und Dusch-WC rechts", schnitt: 0.89 },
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
    masse: [300, 300],
    merkmale: ["Bodengleiche Dusche", "Dusch-WC", "Doppelwaschplatz"],
    waschtisch: "120 × 48 × 17 cm",
    bild: { src: `${M}victoria.webp`, alt: "Visualisierung von Bad Victoria: Wanne am Fenster links, Dusch-WC in der Mitte, bodengleiche Dusche und Doppelwaschtisch rechts", schnitt: 0.95 },
  },
];

/* --- lesen ---------------------------------------------------------------- */

const meter = (cm: number) => (cm / 100).toLocaleString("de-DE", { minimumFractionDigits: 2 });

export const modell = (slug: string | null | undefined) => MODELLE.find((m) => m.slug === slug);
export const kollektion = (klasse: Klasse) => KOLLEKTIONEN.find((k) => k.klasse === klasse)!;
export const preis = (m: Modell) => kollektion(m.klasse).preis;
export const groesse = (m: Modell) => kollektion(m.klasse).groesse;
export const flaeche = (m: Modell) => `${((m.masse[0] * m.masse[1]) / 10000).toLocaleString("de-DE")} m²`;
export const raummass = (m: Modell) => `${meter(m.masse[0])} × ${meter(m.masse[1])} m`;
export const freigegeben = (m: Modell) => m.status === "freigegeben" || m.status === "lieferbar";
export const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;
export const menge = (z: { menge: number; einheit?: string }) => (z.menge ? `${z.menge} ${z.einheit ?? "Stück"}` : "nach Aufmaß");

const ZAHLWORT = ["Kein", "Ein", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun", "Zehn", "Elf", "Zwölf"];
/** „Sechs Bäder“, ab dreizehn in Ziffern; immer die echte Zahl im Katalog */
export const BAEDERZAHL = `${ZAHLWORT[MODELLE.length] ?? MODELLE.length} ${MODELLE.length === 1 ? "Bad" : "Bäder"}`;
export const MINDESTPREIS = Math.min(...MODELLE.map(preis));

/* --- filtern -------------------------------------------------------------- */

export const ARTEN: { wert: Art; label: string }[] = [
  { wert: "Dusche", label: "Dusche" },
  { wert: "Badewanne", label: "Badewanne" },
  { wert: "Dusche und Wanne", label: "Beides" },
];
export const STILE: Stil[] = ["Hell", "Warm", "Naturstein"];
export const SCHNITTE = ["Länglich", "Quadratisch"] as const;
export type Schnitt = (typeof SCHNITTE)[number];
export const PREISGRENZEN = KOLLEKTIONEN.map((k) => Math.ceil(k.preis / 1000) * 1000);

export const RAUM_OFFEN = "Noch nicht bekannt";
export const RAUMGROESSEN: { label: string; bis: number; klasse: Klasse }[] = [
  { label: "Bis 3 m²", bis: 3, klasse: "Mini" },
  { label: "Über 3 bis 6 m²", bis: 6, klasse: "Komfort" },
  { label: "Über 6 m²", bis: 999, klasse: "Premium" },
];
export const raumlabel = (klasse: Klasse | "") => RAUMGROESSEN.find((r) => r.klasse === klasse)?.label ?? RAUM_OFFEN;

export function passtRaum(m: Modell, label: string): boolean {
  const r = RAUMGROESSEN.find((x) => x.label === label);
  return !r || r.klasse === m.klasse;
}

/** Ein Bad mit beidem passt auch, wenn nur nach einem gefragt ist */
export function passtArt(m: Modell, art: string): boolean {
  return !art || m.art === art || m.art === "Dusche und Wanne";
}

export const schnitt = (m: Modell): Schnitt => (Math.max(...m.masse) / Math.min(...m.masse) < 1.2 ? "Quadratisch" : "Länglich");

/* --- Themen im SalesSlider ------------------------------------------------
   Ein Thema zeigt nur Bäder, deren Daten dazu passen. Findet sich keins,
   bietet die Karte das Gespräch an statt einer leeren Liste. */

export interface Thema {
  id: string;
  titel: string;
  kopf: string;
  text: string;
  knopf: string;
  bild: Bild;
  passt: (m: Modell) => boolean;
  /** steht über den gefilterten Bädern: warum gerade diese */
  grund: string;
  /** Wunsch, den die Karte fürs Gespräch vormerkt */
  wunsch?: string;
}

export const THEMEN: Thema[] = [
  {
    id: "klein",
    titel: "Kleine Bäder",
    kopf: "Kleine Fläche. Großartige Möglichkeiten.",
    text: "Clever geplant, damit jeder Zentimeter sinnvoll genutzt wird.",
    knopf: "Raumwunder entdecken",
    bild: { src: `${M}luna-blick2.webp`, alt: "Visualisierung von Bad Luna: Waschtisch mit Lichtspiegel und Handtuchhalter auf 3 m²" },
    passt: (m) => m.klasse === "Mini",
    grund: "Bäder bis 3 m²",
  },
  {
    id: "familie",
    titel: "Familienbäder",
    kopf: "Ein Bad für deinen Familienalltag.",
    text: "Praktischer Stauraum und durchdachte Ausstattung.",
    knopf: "Familienbäder entdecken",
    bild: { src: `${M}isabella-blick2.webp`, alt: "Visualisierung von Bad Isabella: breiter Waschplatz mit Schubladen, daneben die Badewanne unter dem Fenster" },
    passt: (m) => m.art !== "Dusche" && m.merkmale.includes("Hochschrank"),
    grund: "Mit Badewanne und Hochschrank",
  },
  {
    id: "dusche",
    titel: "Dusche statt Wanne",
    kopf: "Mehr Platz. Mehr Bewegungsfreiheit.",
    text: "Entdecke moderne Duschlösungen für deinen Alltag.",
    knopf: "Duschbäder entdecken",
    bild: { src: `${M}nora-detail.webp`, alt: "Visualisierung von Bad Nora: Regendusche mit Thermostat hinter der Glaswand" },
    passt: (m) => m.art === "Dusche",
    grund: "Mit Dusche, ohne Wanne",
  },
  {
    id: "wohlfuehlen",
    titel: "Wohlfühlen",
    kopf: "Deine kleine Auszeit vom Alltag.",
    text: "Ein Badezimmer, in dem du dich gerne aufhältst.",
    knopf: "Wohlfühlbäder entdecken",
    bild: { src: `${M}victoria-blick2.webp`, alt: "Visualisierung von Bad Victoria: lange Badewanne am Fenster, daneben das Dusch-WC" },
    passt: (m) => m.art === "Dusche und Wanne",
    grund: "Mit Wanne und eigener Dusche",
  },
  {
    id: "barrierearm",
    titel: "Barrierearmut",
    kopf: "Heute schön. Morgen komfortabel.",
    text: "Gestalte dein Bad passend zu deinen zukünftigen Bedürfnissen.",
    knopf: "Barrierearme Bäder entdecken",
    bild: { src: "/bilder/themen/barrierearm.webp", alt: "Beispielbild: Bad mit bodengleicher Dusche, Haltegriff und Klappsitz" },
    passt: (m) => m.merkmale.includes("Bodengleiche Dusche"),
    grund: "Mit bodengleicher Dusche. Haltegriffe, Sitz und Bewegungsflächen planen wir vor Ort",
    wunsch: "Barrierearmut",
  },
  {
    id: "altbau",
    titel: "Altbau",
    kopf: "Aus deinem alten Bad wird dein Lieblingsbad.",
    text: "Neue Ausstattung und moderne Technik für bestehende Immobilien.",
    knopf: "Modernisierung entdecken",
    bild: { src: "/bilder/themen/altbau.webp", alt: "Beispielbild: Altbaubad mit hohem Holzfenster und freistehender Wanne" },
    passt: () => false,
    grund: "",
  },
  {
    id: "vermietung",
    titel: "Vermietung",
    kopf: "Zeitlos schön. Alltagstauglich geplant.",
    text: "Funktionale Lösungen für deine Immobilie.",
    knopf: "Bäder für Vermieter entdecken",
    bild: { src: `${M}emma-blick2.webp`, alt: "Visualisierung von Bad Emma: weißer Waschplatz mit zwei Schubladen, daneben das WC" },
    passt: (m) => m.art === "Dusche" && m.stil === "Hell",
    grund: "Helle Bäder mit Dusche",
  },
];

export const thema = (id: string) => THEMEN.find((t) => t.id === id);
