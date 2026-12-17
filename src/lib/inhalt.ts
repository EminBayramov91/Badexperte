import type { Bild } from "./katalog";

/* Feste Texte und Kontaktdaten. Du-Ansprache, Wortlaut nach
   02_Website_Texte_DE.md (Paket 002 vom 16.12.). Die acht Wissensthemen von
   vorher stehen vollständig in WISSEN. Keine Zahlen, die RADEX nicht
   bestätigt hat. */

export const TELEFON = "06074 960620";
export const TELEFON_LINK = "tel:+496074960620";
export const IMPRESSUM = "https://www.radex-objektmanagement.de/impressum";
export const DATENSCHUTZ = "https://www.radex-objektmanagement.de/datenschutz";
export const TERMIN = "Kostenlosen Vor-Ort-Termin vereinbaren";

export const VORTEILE = [
  { titel: "Auswählen statt lange suchen", text: "Abgestimmte Badkollektionen und konkrete Produkte." },
  { titel: "Weniger Organisationsaufwand", text: "Die vereinbarten Gewerke werden koordiniert." },
  { titel: "Nachvollziehbare Kosten", text: "Vollständiges Angebot vor Beauftragung." },
  { titel: "Persönlich vor Ort", text: "Wir prüfen dein Badezimmer bei dir zu Hause." },
];

export const ABLAUF = [
  { titel: "Lieblingsbad entdecken", text: "Wähle dein Wunschbad und merke dir, was dazukommen soll." },
  { titel: "Kostenloser Vor-Ort-Termin", text: "Wir messen dein Bad aus und prüfen die Technik." },
  { titel: "Dein vollständiges Angebot", text: "Alle Kosten stehen fest, bevor du etwas beauftragst." },
  { titel: "Sanierung und Übergabe", text: "Wir koordinieren die Arbeiten und übergeben dein Bad." },
];

/* --- Referenzen: Fotos aus Projekten von RADEX ----------------------------- */

const R = "/bilder/referenzen/";
const E = "/bilder/extras/";

export const REFERENZ = {
  titel: "Dachgeschossbad mit Dusche und Wanne",
  text: "Die Glaswand folgt der Dachschräge. Dusche, Wanne und WC liegen offen in einem Raum.",
  bild: { src: `${R}dachbad.webp`, alt: "Fertiges Dachgeschossbad: Dusche mit Glaswand, freistehende Wanne und WC unter der Dachschräge" },
  weitere: [
    { src: `${E}waschplatz.webp`, alt: "Doppelwaschtisch mit breitem Spiegel", fokus: "65% 55%", titel: "Doppelwaschtisch im Dachgeschossbad" },
    { src: `${R}dachbad-dusche.webp`, alt: "Dusche mit schräg geschnittener Glaswand unter dem Dachfenster", fokus: "50% 45%", titel: "Dusche unter der Schräge" },
    { src: `${E}badewanne.webp`, alt: "Bad mit gefliester Wanne am Fenster und gemauerten Ablagen", fokus: "60% 60%", titel: "Wanne mit gefliester Ablage" },
    { src: `${E}stauraum.webp`, alt: "Waschplatz mit Hochschrank in dunklem Holz und beleuchtetem Spiegel", fokus: "40% 35%", titel: "Waschplatz mit Hochschrank" },
  ] satisfies (Bild & { titel: string })[],
};

/** Ein Bad, fünf Aufnahmen in der Reihenfolge der Arbeiten. Ein Foto von vorher gibt es nicht. */
export const VERLAUF: (Bild & { titel: string })[] = [
  { src: `${R}duschbad-1.webp`, alt: "Bad während der Fliesenarbeiten, Boden noch roh", titel: "Fliesen an Wand und Boden" },
  { src: `${R}duschbad-2.webp`, alt: "Geflieste Wand mit Aussparungen für Anschlüsse und Vorwand", titel: "Anschlüsse ausgespart" },
  { src: `${R}duschbad-3.webp`, alt: "WC und Duschwanne montiert, noch ohne Glas", titel: "WC und Dusche montiert" },
  { src: `${R}duschbad-4.webp`, alt: "Dusche mit montierter Glasabtrennung", titel: "Duschabtrennung gesetzt" },
  { src: `${R}duschbad-5.webp`, alt: "Fertiges Duschbad mit Waschtisch, WC und Dusche", titel: "Das fertige Bad" },
];

/* --- Häufige Fragen -------------------------------------------------------- */

export const FAQ: { frage: string; antwort: string }[] = [
  {
    frage: "Was kostet mein neues Badezimmer?",
    antwort: "Der Ausstattungspreis ergibt sich aus der Produktliste. Sanierungsarbeiten und offene Materialpositionen werden nach dem kostenlosen Vor-Ort-Termin kalkuliert.",
  },
  { frage: "Passt jedes Musterbad in meine Wohnung?", antwort: "Wir prüfen Maße, Bewegungsflächen und Anschlüsse vor Ort." },
  { frage: "Kann ich andere Fliesen und Produkte auswählen?", antwort: "Ja, nach Prüfung der Machbarkeit und Anpassung des Angebots." },
  { frage: "Kann ich ein Bad ohne Fenster sanieren lassen?", antwort: "Ja. Beleuchtung und Lüftung werden passend geplant." },
  { frage: "Wer übernimmt die Handwerksarbeiten?", antwort: "Die vereinbarten Fachleistungen werden koordiniert." },
  { frage: "Ist der Vor-Ort-Termin kostenlos?", antwort: "Ja, du kannst ihn kostenlos und unverbindlich anfragen." },
  { frage: "Was passiert bei verdeckten Schäden?", antwort: "Notwendige zusätzliche Arbeiten werden bewertet und vor Ausführung abgestimmt." },
  { frage: "Kann ich mein Bad barrierearm gestalten?", antwort: "Ja, soweit die räumlichen und technischen Voraussetzungen es ermöglichen." },
  {
    frage: "Was ist im Ausstattungspaket enthalten?",
    antwort: "Die ausdrücklich aufgeführten Produkte und Mengen; ausgeschlossene Positionen stehen direkt am Preis und in der Liste.",
  },
  { frage: "Was unterscheidet die drei Kollektionen?", antwort: "Die Raumgröße und damit die möglichen Ausstattungsvarianten." },
  {
    frage: "Wie läuft die Umsetzung ab?",
    antwort: "Nach dem Vor-Ort-Termin erhältst du das Angebot; nach Beauftragung werden die vereinbarten Arbeiten koordiniert.",
  },
];

/* --- Badwissen ------------------------------------------------------------- */

export interface Abschnitt {
  /** Sprungmarke; die acht Kennungen von vorher bleiben gültig */
  id?: string;
  titel: string;
  text: string[];
  link?: { text: string; ziel: string };
}

export interface Artikel {
  id: string;
  titel: string;
  anriss: string;
  bild: Bild;
  abschnitte: Abschnitt[];
  /** hier folgen die sieben ausführlichen Beschreibungen aus auswahl.ts */
  arbeiten?: boolean;
}

const W = "/bilder/wissen/";

export const WISSEN: Artikel[] = [
  {
    id: "wissen-kosten",
    titel: "Was kostet eine Bad\u00ADsanierung?",
    anriss: "Ausstattung, Einbau und was nicht im Paket ist.",
    bild: { src: `${W}kosten.webp`, alt: "Grundriss, Fliesenmuster, Armatur und Taschenrechner auf einem Tisch" },
    abschnitte: [
      {
        id: "kosten",
        titel: "Was kostet ein neues Badezimmer in Frankfurt?",
        text: [
          "Der Gesamtpreis besteht aus zwei Teilen: der Ausstattung und dem Einbau.",
          "Den Preis der Ausstattung siehst du bei jedem Musterbad. Er gilt ohne Einbau und Sanierung. Was der Einbau kostet, hängt von deinem Raum, den Leitungen und deinen Wünschen ab. Das rechnen wir nach dem Aufmaß aus und nennen dir den Gesamtpreis, bevor du etwas beauftragst.",
        ],
        link: { text: "Bäder nach Preis filtern", ziel: "/#kollektion" },
      },
      {
        id: "badpaket",
        titel: "Was ist im Ausstattungspaket enthalten?",
        text: [
          "Die Produkte aus der Liste zum Musterbad, in der Menge für den Musterraum.",
          "Nicht enthalten sind Einbau und Sanierung, Fliesen, Lieferung, Montagezubehör und alles, was als Option oder Sonderwunsch gekennzeichnet ist. Das alles steht einzeln im Gesamtangebot.",
        ],
        link: { text: "Preise und Leistungen ansehen", ziel: "/#technik" },
      },
      {
        id: "technik-separat",
        titel: "Warum kostet der Einbau extra?",
        text: [
          "Weil jedes Haus anders gebaut ist.",
          "Ob Leitungen bleiben können, versetzt oder erneuert werden müssen, zeigt erst der Blick vor Ort. Deshalb nennen wir dafür keinen Pauschalpreis. Vor der Beauftragung bekommst du ein vollständiges Gesamtangebot.",
        ],
        link: { text: "Diese Arbeiten gehören dazu", ziel: "/#arbeiten" },
      },
      {
        id: "verbindlich",
        titel: "Ist die Anfrage verbindlich?",
        text: [
          "Nein, keine Kaufverpflichtung.",
          "Mit der Anfrage teilst du uns mit, welches Bad dir gefällt. Wir rufen dich zurück und klären die nächsten Schritte. Beauftragt ist erst etwas, wenn du ein schriftliches Angebot annimmst.",
        ],
        link: { text: "Unverbindlich anfragen", ziel: "/#anfrage" },
      },
    ],
  },
  {
    id: "wissen-kleines-bad",
    titel: "Kleine Bäder richtig planen",
    anriss: "Was auf 3 m² passt und was die Kollektionen trennt.",
    bild: { src: `${W}kleines-bad.webp`, alt: "Schmales Bad mit Dusche, Waschplatz und WC" },
    abschnitte: [
      {
        titel: "Tür, Fenster und Fallrohr geben den Plan vor",
        text: [
          "Auf 3 m² entscheidet die Tür, wo noch etwas stehen kann. In Bad Luna liegt sie an der schmalen Seite, in Bad Emma an der langen. Beide Räume sind gleich groß und trotzdem ganz verschieden eingerichtet.",
          "Das WC bleibt am besten in der Nähe des Fallrohrs. Je weiter es wandert, desto mehr Gefälle braucht die Leitung.",
        ],
        link: { text: "Bad Luna ansehen", ziel: "/bad/luna" },
      },
      {
        id: "kollektionen-unterschied",
        titel: "Was unterscheidet die drei Kollektionen?",
        text: [
          "Die Raumgröße und die Ausstattung, nicht die handwerkliche Qualität.",
          "RAUMWUNDER ist für Bäder bis 3 m² geplant, WOHLFÜHLBAD für über 3 bis 6 m² und LIEBLINGSBAD für größere Räume mit Wanne und eigener Dusche. Die Fläche allein reicht nicht: Türen, Fenster und Anschlüsse entscheiden mit, was in deinen Raum passt.",
        ],
        link: { text: "Die drei Kollektionen ansehen", ziel: "/#klassen" },
      },
    ],
  },
  {
    id: "wissen-fliesen",
    titel: "Die richtigen Fliesen finden",
    anriss: "Format, Fugen und was sich ändern lässt.",
    bild: { src: `${W}fliesen.webp`, alt: "Zwei Waschbecken auf einem Holztisch, davor verschiedene Fliesenmuster" },
    abschnitte: [
      {
        titel: "Format und Fuge",
        text: [
          "Große Fliesen haben weniger Fugen und wirken ruhig. In schmalen Räumen müssen sie öfter geschnitten werden. Kleine Formate passen sich dem Gefälle einer bodengleichen Dusche leichter an.",
          "Für den Boden zählt, wie rutschhemmend die Fliese ist. Welche Klasse dein Bad braucht, klären wir bei der Auswahl. Fliesen gehören nicht zum Ausstattungspreis, Menge und Preis stehen nach dem Aufmaß im Angebot.",
        ],
      },
      {
        id: "veraendern",
        titel: "Kann ich mein Wunschbad verändern?",
        text: [
          "Ja. Wir prüfen vor Ort, ob deine Wünsche machbar sind.",
          "Du kannst zum Beispiel eine bodengleiche Dusche, eine Badewanne oder mehr Stauraum auswählen. Wir prüfen, ob Platz, Gefälle und Anschlüsse das zulassen, und nehmen es in dein Angebot auf.",
        ],
        link: { text: "Wünsche auswählen", ziel: "/#erweiterungen" },
      },
    ],
  },
  {
    id: "wissen-altbau",
    titel: "Bad\u00ADsanierung im Altbau",
    anriss: "Schiefe Wände, Holzbalken, alte Leitungen.",
    bild: { src: `${W}altbau.webp`, alt: "Entkerntes Altbaubad mit offenen Wänden und alten Rohren" },
    abschnitte: [
      {
        id: "altbau",
        titel: "Was gilt im Frankfurter Altbau?",
        text: [
          "Maße, Leitungswege und Untergründe müssen geprüft werden.",
          "In älteren Häusern sind Wände oft nicht im Lot, und Holzbalkendecken stellen andere Anforderungen an Bodenaufbau und Abdichtung. In einer Eigentumswohnung kann außerdem die Zustimmung der Gemeinschaft nötig sein, wenn gemeinsame Leitungen betroffen sind.",
        ],
        link: { text: "Wunschbad anfragen", ziel: "/#anfrage" },
      },
    ],
  },
  {
    id: "wissen-barrierearm",
    titel: "Barrierearm in die Zukunft",
    anriss: "Heute vorbereiten, was später gebraucht wird.",
    bild: { src: `${W}barrierearm.webp`, alt: "Bad mit breitem Durchgang, schwellenloser Dusche und freier Fläche" },
    abschnitte: [
      {
        titel: "Was sich früh vorbereiten lässt",
        text: [
          "Eine bodengleiche Dusche hat keine Stufe. Ob sie möglich ist, hängt vom Bodenaufbau ab: Der Ablauf braucht Höhe und Gefälle.",
          "Haltegriffe und ein Klappsitz brauchen eine tragfähige Wand. Wird die Wand ohnehin geöffnet, lässt sich eine Verstärkung gleich einbauen, auch wenn der Griff erst später kommt.",
          "Barrierearm heißt nicht, dass ein Bad eine bestimmte Norm erfüllt. Brauchst du das, sag es uns vor der Planung.",
        ],
        link: { text: "Wunsch „Barrierearmut“ ansehen", ziel: "/#erweiterungen" },
      },
      {
        titel: "Förderung vorher klären",
        text: ["Bei geeigneten Maßnahmen zur Barrierereduzierung können Fördermöglichkeiten infrage kommen. Die Voraussetzungen solltest du vor der Beauftragung prüfen. Eine Zusage können wir nicht geben."],
      },
    ],
  },
  {
    id: "wissen-ablauf",
    titel: "Was passiert bei einer Bad\u00ADsanierung?",
    anriss: "Die sieben Arbeiten vom Rückbau bis zur Übergabe.",
    bild: { src: `${W}ablauf.webp`, alt: "Bad im Umbau: Vorwand, offene Leitungen und neuer Estrich" },
    abschnitte: [
      {
        id: "umsetzung",
        titel: "Wie läuft die Umsetzung ab?",
        text: [
          "Auswahl, Aufmaß, Angebot, Auftrag.",
          "Zuerst wählst du ein Bad und ergänzt deine Wünsche. Dann messen wir dein Bad aus und prüfen die Technik. Danach erhältst du das Gesamtangebot und entscheidest in Ruhe.",
        ],
        link: { text: "So einfach geht’s", ziel: "/#ablauf" },
      },
    ],
    arbeiten: true,
  },
];

/* --- Ankerverzeichnis ------------------------------------------------------- */

export const VERZEICHNIS: { gruppe: string; links: [string, string][] }[] = [
  {
    gruppe: "Wunschbad finden",
    links: [
      ["Badwelten", "/#badwelten"],
      ["Raumgrößen", "/#klassen"],
      ["Kollektion", "/#kollektion"],
      ["Vergleich", "/#vergleich"],
      ["LiveBeratung", "/#beratung"],
    ],
  },
  {
    gruppe: "Gestaltung",
    links: [
      ["Dusche und Wanne", "/#erweiterungen"],
      ["Fliesen", "/#wissen-fliesen"],
      ["Möbel und Licht", "/#erweiterungen"],
      ["Barrierearmut", "/#wissen-barrierearm"],
    ],
  },
  {
    gruppe: "Planung",
    links: [
      ["Preise", "/#technik"],
      ["Leistungen", "/#arbeiten"],
      ["Referenzen", "/#referenzen"],
      ["WohnVision", "/#wohnvision"],
      ["Ablauf", "/#ablauf"],
    ],
  },
  {
    gruppe: "Beratung",
    links: [
      ["Förderung", "/#foerderung"],
      ["Region", "/#region"],
      ["Häufige Fragen", "/#faq"],
      ["Vor-Ort-Termin", "/#anfrage"],
      ["Badwissen", "/#wissen"],
    ],
  },
];
