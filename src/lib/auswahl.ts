import type { Bild, Modell } from "./katalog";

/* ---------------------------------------------------------------------------
   Was man zum Wunschbad vormerken kann: Ausstattung und Angaben zu den
   Arbeiten. Wortlaut aus 02_Website_Texte_DE.md (Paket 002 vom 16.12.).

   Nichts davon ändert einen Preis. Technisch Nötiges entscheidet der
   Termin vor Ort, deshalb ist „Vor Ort prüfen“ der Standard.
--------------------------------------------------------------------------- */

const E = "/bilder/extras/";
const A = "/bilder/arbeit/";
const M = "/bilder/musterbad/";

export interface Wunsch {
  label: string;
  /** eine Zeile auf der Karte */
  kurz: string;
  text: string;
  vorteil: string;
  bild: Bild;
}

export const WUNSCH_HINWEIS = "Wir prüfen die Machbarkeit vor Ort. Nicht im Ausstattungspreis enthalten, sofern nicht ausdrücklich aufgeführt.";

export const WUENSCHE: Wunsch[] = [
  {
    label: "Bodengleiche Dusche",
    kurz: "Einstieg ohne Stufe",
    text: "Ein Einstieg ohne Stufe erleichtert den Zugang. Ob der Bodenaufbau dies ermöglicht, prüfen wir vor Ort.",
    vorteil: "Mehr Bewegungsfreiheit.",
    bild: { src: `${E}dusche-bodengleich.webp`, alt: "Bodengleiche Dusche mit Glaswand", fokus: "20% 55%" },
  },
  {
    label: "Badewanne",
    kurz: "Statt oder neben der Dusche",
    text: "Statt oder neben der Dusche, passend zum Grundriss.",
    vorteil: "Entspannung und Familienkomfort.",
    bild: { src: `${M}victoria-blick2.webp`, alt: "Eingeflieste Badewanne am Fenster", fokus: "45% 60%" },
  },
  {
    label: "Zusätzlicher Stauraum",
    kurz: "Platz für Handtücher und Vorräte",
    text: "Hoch- oder Unterschränke nutzen freie Flächen.",
    vorteil: "Mehr Ordnung.",
    bild: { src: `${M}sofia-blick2.webp`, alt: "Hochschrank und Unterschrank in Eichendekor", fokus: "4% 60%" },
  },
  {
    label: "Größerer Waschplatz",
    kurz: "Breiter oder mit zwei Becken",
    text: "Breiter Waschtisch oder zwei Becken, wenn Platz vorhanden ist.",
    vorteil: "Mehr Komfort im Alltag.",
    bild: { src: `${M}victoria-detail.webp`, alt: "Doppelwaschtisch mit zwei Armaturen", fokus: "60% 60%" },
  },
  {
    label: "Handtuchheizkörper",
    kurz: "Warme Handtücher",
    text: "Passend zur Heiztechnik ausgewählt.",
    vorteil: "Angenehm warme Handtücher.",
    bild: { src: `${E}handtuchheizkoerper.webp`, alt: "Hoher weißer Handtuchheizkörper an der Badwand", fokus: "35% 45%" },
  },
  {
    label: "Barrierearmut",
    kurz: "Haltegriffe, Sitz, Bewegungs\u00ADfläche",
    text: "Haltegriffe, Sitz und geeignete Bewegungsflächen. Ob dein Bad bestimmte Normen erfüllen kann, klären wir vor Ort.",
    vorteil: "Leichterer und sichererer Zugang.",
    bild: { src: `${E}komfort.jpg`, alt: "Bad mit schwellenloser Dusche, Haltegriffen und Hocker", fokus: "60% 50%" },
  },
  {
    label: "Fenster",
    kurz: "Erneuern oder versetzen",
    text: "Erneuern oder versetzen, soweit baulich zulässig.",
    vorteil: "Tageslicht und Lüftungsmöglichkeiten.",
    bild: { src: `${E}fenster.webp`, alt: "Gekipptes Badfenster über dem Waschplatz", fokus: "88% 45%" },
  },
  {
    label: "Türen",
    kurz: "Neues Türblatt, andere Öffnung",
    text: "Neues Türblatt oder angepasste Öffnung.",
    vorteil: "Besserer Zugang und passende Gestaltung.",
    bild: { src: `${M}nora-blick2.webp`, alt: "Weiße Innentür im Bad, vom Raum aus gesehen", fokus: "36% 50%" },
  },
  {
    label: "Fußbodenheizung",
    kurz: "Warmer Boden unter dem Belag",
    text: "Geeignete Heizlösung unter dem Bodenbelag.",
    vorteil: "Angenehm temperierter Boden.",
    bild: { src: `${E}fussbodenheizung.webp`, alt: "Heizschleifen und Verteiler vor dem Estrich", fokus: "60% 60%" },
  },
  {
    label: "Licht",
    kurz: "Spiegellicht, Spots, Lichtnische",
    text: "Spiegellicht, Spots oder Lichtnische mit geeigneter Schutzart.",
    vorteil: "Gute Sicht und angenehme Atmosphäre.",
    bild: { src: `${E}licht.webp`, alt: "Bad am Abend mit Spiegellicht und beleuchteter Nische", fokus: "30% 50%" },
  },
  {
    label: "Lüftung",
    kurz: "Auch für Bäder ohne Fenster",
    text: "Passende Lüftungslösung, besonders für innenliegende Bäder.",
    vorteil: "Feuchtigkeit gezielt abführen.",
    bild: { src: `${E}lueftung.webp`, alt: "Lüftungsgitter in der Decke über der Dusche", fokus: "52% 20%" },
  },
  {
    label: "Wellness",
    kurz: "Regendusche, Whirl oder Dampf",
    text: "Geeignete Komfortausstattung wie Regendusche, Whirl- oder Dampfsystem nach technischer Prüfung.",
    vorteil: "Persönliche Auszeit.",
    bild: { src: `${M}nora-detail.webp`, alt: "Große Kopfbrause in der Dusche", fokus: "58% 30%" },
  },
  {
    label: "Grundrissänderung",
    kurz: "Wände oder Anschlüsse versetzen",
    text: "Wände oder Anschlüsse nach Prüfung versetzen.",
    vorteil: "Neue Nutzungsmöglichkeiten.",
    bild: { src: `${E}grundriss.webp`, alt: "Badezimmer von oben: Dusche, Waschplatz und WC im Raum verteilt", fokus: "50% 50%" },
  },
  {
    label: "Fliesen und Oberflächen",
    kurz: "Formate, Farben, Oberflächen",
    text: "Wähle passende Formate, Farben und Oberflächen.",
    vorteil: "Dein persönlicher Stil.",
    bild: { src: `${E}fliesen.webp`, alt: "Fliesenmuster und Farbfächer neben einem Grundriss", fokus: "45% 70%" },
  },
  {
    label: "Duschnische",
    kurz: "Ablage in der Wand",
    text: "Integrierte Ablage bei geeignetem Wandaufbau.",
    vorteil: "Pflegeprodukte griffbereit.",
    bild: { src: `${M}isabella-detail.webp`, alt: "Beleuchtete Wandnische in der Dusche", fokus: "40% 55%" },
  },
];

export const wunsch = (label: string) => WUENSCHE.find((w) => w.label === label);

/** Hat das Bad schon, was der Wunsch ergänzen würde? */
export function enthalten(m: Modell | undefined, label: string): boolean {
  if (!m) return false;
  if (label === "Badewanne") return m.art !== "Dusche";
  if (label === "Bodengleiche Dusche") return m.merkmale.includes("Bodengleiche Dusche");
  if (label === "Größerer Waschplatz") return m.merkmale.includes("Doppelwaschplatz");
  return false;
}

/* --- die sieben Arbeiten --------------------------------------------------- */

export interface Arbeit {
  /** Sprungmarke der ausführlichen Beschreibung im Badwissen */
  id: string;
  titel: string;
  leistung: string;
  nutzen: string;
  bedarf: string;
  bild: Bild;
}

/** Was jemand zu einer Arbeit angibt; ohne Angabe gilt „Vor Ort prüfen“ */
export const ANGABEN = { beratung: "Beratungsbedarf vorgemerkt", vorhanden: "Bereits erneuert oder vorhanden" } as const;
export type Angabe = keyof typeof ANGABEN;

export const ARBEIT_HINWEIS =
  "Deine Angaben helfen uns bei der Vorbereitung. Ob etwas weiterverwendet werden kann, entscheidet die fachliche Prüfung vor Ort. Keine automatische Preisänderung.";

export const ARBEITEN: Arbeit[] = [
  {
    id: "arbeit-rueckbau",
    titel: "Rückbau & Entsorgung",
    leistung: "Alte Sanitärobjekte, Beläge und erforderliche Bauteile entfernen und fachgerecht entsorgen.",
    nutzen: "So entsteht eine geeignete Grundlage für dein neues Bad.",
    bedarf: "Umfang abhängig vom Bestand und geplanten Umbau.",
    bild: { src: `${A}rueckbau.webp`, alt: "Ausgebaute Wanne im Flur, dahinter das leere Bad", fokus: "45% 50%" },
  },
  {
    id: "arbeit-sanitaer",
    titel: "Sanitärinstallation",
    leistung: "Wasser- und Abwasserleitungen, Vorwand und Anschlüsse prüfen und bei Bedarf erneuern oder anpassen.",
    nutzen: "Damit deine neue Ausstattung zuverlässig funktioniert.",
    bedarf: "Geeignete vorhandene Leitungen können nach fachlicher Prüfung erhalten bleiben.",
    bild: { src: `${A}leitungen.webp`, alt: "Neue Wasserleitungen in der geöffneten Badwand", fokus: "20% 60%" },
  },
  {
    id: "arbeit-elektro",
    titel: "Elektroinstallation",
    leistung: "Leitungen, Steckdosen, Beleuchtung und elektrische Schutzmaßnahmen prüfen und bedarfsgerecht anpassen.",
    nutzen: "Für eine sichere, alltagstaugliche Ausstattung.",
    bedarf: "Bereits erneuerte Installationen werden auf Eignung geprüft.",
    bild: { src: `${A}anschluesse.webp`, alt: "Vorbereitete Leitungen und Dosen im Bad vor dem Verputzen", fokus: "15% 55%" },
  },
  {
    id: "arbeit-abdichtung",
    titel: "Trockenbau & Abdichtung",
    leistung: "Geeignete Untergründe, Vorwände und erforderliche Abdichtung in Nassbereichen herstellen.",
    nutzen: "Schützt die Bausubstanz vor Feuchtigkeit.",
    bedarf: "Der notwendige Umfang richtet sich nach Bestand und Planung; erforderliche Abdichtung ist nicht abwählbar.",
    bild: { src: `${A}abdichtung.webp`, alt: "Abgedichtete Duschecke mit Dichtband und Bodenablauf", fokus: "40% 60%" },
  },
  {
    id: "arbeit-fliesen",
    titel: "Fliesenarbeiten",
    leistung: "Wand- und Bodenflächen vorbereiten, ausgewählte Fliesen verlegen und verfugen.",
    nutzen: "Für ein stimmiges, pflegegerechtes Bad.",
    bedarf: "Flächen, Untergrund und gegebenenfalls erhaltbare Beläge werden vor Ort geprüft.",
    bild: { src: `${A}verlegen.webp`, alt: "Erste Fliesenreihen auf der abgedichteten Badwand", fokus: "55% 60%" },
  },
  {
    id: "arbeit-endmontage",
    titel: "Endmontage",
    leistung: "Die vereinbarte Ausstattung montieren und fachgerecht anschließen.",
    nutzen: "So werden aus einzelnen Produkten funktionierende Badlösungen.",
    bedarf: "Umfang abhängig von Produktauswahl und vorhandenen Anschlüssen.",
    bild: { src: `${A}endmontage.webp`, alt: "Montiertes Waschbecken mit Siphon neben dem Wand-WC", fokus: "75% 55%" },
  },
  {
    id: "arbeit-uebergabe",
    titel: "Fertigstellung & Übergabe",
    leistung: "Vereinbarte Arbeiten kontrollieren, Funktionen prüfen und das Bad übergeben.",
    nutzen: "Damit du weißt, wie deine neue Ausstattung funktioniert.",
    bedarf: "Prüfungen richten sich nach dem vereinbarten Leistungsumfang.",
    bild: { src: `${A}uebergabe.webp`, alt: "Fertiges Bad mit Dusche, WC und Waschplatz", fokus: "45% 50%" },
  },
];
