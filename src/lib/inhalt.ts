/* Feste Texte und Kontaktdaten. Du-Ansprache, Wortlaut nach index.html;
   die Antworten im Badwissen sind ausführlicher, weil SEO.md vollständige
   Antworten verlangt. Keine Zahlen, die RADEX nicht bestätigt hat. */

export const TELEFON = "06074 960620";
export const TELEFON_LINK = "tel:+496074960620";
export const IMPRESSUM = "https://www.radex-objektmanagement.de/impressum";
export const DATENSCHUTZ = "https://www.radex-objektmanagement.de/datenschutz";

export const BERATER = {
  src: "/bilder/berater.webp",
  alt: "Porträt des virtuellen Badberaters",
};

export const ABLAUF = [
  { titel: "Lieblingsbad finden", text: "Wähle dein Wunschbad." },
  { titel: "Wünsche ergänzen", text: "Nenne uns, was dazukommen soll." },
  { titel: "Aufmaß vor Ort", text: "Wir messen und prüfen die Technik." },
  { titel: "Angebot erhalten", text: "Du entscheidest in Ruhe." },
];

export interface Wissen {
  id: string;
  frage: string;
  antwort: string[];
  link: { text: string; ziel: string };
}

export const WISSEN: Wissen[] = [
  {
    id: "kosten",
    frage: "Was kostet ein neues Badezimmer in Frankfurt?",
    antwort: [
      "Der Gesamtpreis besteht aus zwei Teilen: der Ausstattung und dem Einbau.",
      "Den Preis der Ausstattung siehst du bei jedem Musterbad. Er gilt ohne Einbau und Sanierung. Was der Einbau kostet, hängt von deinem Raum, den Leitungen und deinen Wünschen ab. Das rechnen wir nach dem Aufmaß aus und nennen dir den Gesamtpreis, bevor du etwas beauftragst.",
    ],
    link: { text: "Bäder nach Preis filtern", ziel: "/#kollektion" },
  },
  {
    id: "badpaket",
    frage: "Was ist im Ausstattungspaket enthalten?",
    antwort: [
      "Die Produkte aus der Liste zum Musterbad, in der Menge für den Musterraum.",
      "Nicht enthalten sind Einbau und Sanierung, Fliesen, Lieferung, Montagezubehör und alles, was als Option oder Sonderwunsch gekennzeichnet ist. Das alles steht einzeln im Gesamtangebot.",
    ],
    link: { text: "Preis und Einbau ansehen", ziel: "/#technik" },
  },
  {
    id: "klassen",
    frage: "Was unterscheidet die drei Kollektionen?",
    antwort: [
      "Die Raumgröße und die Ausstattung, nicht die handwerkliche Qualität.",
      "RAUMWUNDER ist für Bäder bis 3 m² geplant, WOHLFÜHLBAD für über 3 bis 6 m² und LIEBLINGSBAD für größere Räume mit Wanne und eigener Dusche. Die Fläche allein reicht nicht: Türen, Fenster und Anschlüsse entscheiden mit, was in deinen Raum passt.",
    ],
    link: { text: "Die drei Kollektionen ansehen", ziel: "/#klassen" },
  },
  {
    id: "technik-separat",
    frage: "Warum kostet der Einbau extra?",
    antwort: [
      "Weil jedes Haus anders gebaut ist.",
      "Ob Leitungen bleiben können, versetzt oder erneuert werden müssen, zeigt erst der Blick vor Ort. Deshalb nennen wir dafür keinen Pauschalpreis. Vor der Beauftragung bekommst du ein vollständiges Gesamtangebot.",
    ],
    link: { text: "Diese Arbeiten gehören dazu", ziel: "/#technik" },
  },
  {
    id: "veraendern",
    frage: "Kann ich mein Wunschbad verändern?",
    antwort: [
      "Ja. Wir prüfen vor Ort, ob deine Wünsche machbar sind.",
      "Du kannst zum Beispiel eine bodengleiche Dusche, eine Badewanne oder mehr Stauraum auswählen. Wir prüfen, ob Platz, Gefälle und Anschlüsse das zulassen, und nehmen es in dein Angebot auf.",
    ],
    link: { text: "Sonderwünsche auswählen", ziel: "/#erweiterungen" },
  },
  {
    id: "altbau",
    frage: "Was gilt im Frankfurter Altbau?",
    antwort: [
      "Maße, Leitungswege und Untergründe müssen geprüft werden.",
      "In älteren Häusern sind Wände oft nicht im Lot, und Holzbalkendecken stellen andere Anforderungen an Bodenaufbau und Abdichtung. In einer Eigentumswohnung kann außerdem die Zustimmung der Gemeinschaft nötig sein, wenn gemeinsame Leitungen betroffen sind.",
    ],
    link: { text: "Wunschbad anfragen", ziel: "/#anfrage" },
  },
  {
    id: "verbindlich",
    frage: "Ist die Anfrage verbindlich?",
    antwort: [
      "Nein, keine Kaufverpflichtung.",
      "Mit der Anfrage teilst du uns mit, welches Bad dir gefällt. Wir rufen dich zurück und klären die nächsten Schritte. Beauftragt ist erst etwas, wenn du ein schriftliches Angebot annimmst.",
    ],
    link: { text: "Unverbindlich anfragen", ziel: "/#anfrage" },
  },
  {
    id: "umsetzung",
    frage: "Wie läuft die Umsetzung ab?",
    antwort: [
      "Auswahl, Aufmaß, Angebot, Auftrag.",
      "Zuerst wählst du ein Bad und ergänzt deine Wünsche. Dann messen wir dein Bad aus und prüfen die Technik. Danach erhältst du das Gesamtangebot und entscheidest in Ruhe.",
    ],
    link: { text: "So einfach geht’s", ziel: "/#ablauf" },
  },
];
