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
  { titel: "Wünsche ergänzen", text: "Passe die Ausstattung an." },
  { titel: "Machbarkeit prüfen", text: "Wir klären Maße und Technik." },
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
      "Der Gesamtpreis hängt von Ausstattung, Raumgröße, Bestand und erforderlicher Technik ab.",
      "Er besteht aus zwei Teilen: dem Badpaket mit Ausstattung und Ausbau und der Installationstechnik, also Sanitär und Elektro. Das Badpaket siehst du bei jedem Modell. Die Technik kalkulieren wir, sobald wir dein Bad kennen.",
    ],
    link: { text: "Badpakete nach Preis filtern", ziel: "/#kollektion" },
  },
  {
    id: "badpaket",
    frage: "Was ist im Badpaket enthalten?",
    antwort: [
      "Ausstattung und definierte Ausbauleistungen gemäß Modellbeschreibung.",
      "Dazu gehören Rückbau und Entsorgung, Untergrundvorbereitung, Abdichtung, Fliesen, Sanitärausstattung, Badmöbel mit Spiegel, Montage und Abnahme, jeweils im festgelegten Umfang. Nicht enthalten ist die Installationstechnik hinter der Wand.",
    ],
    link: { text: "Leistungen ansehen", ziel: "/#technik" },
  },
  {
    id: "klassen",
    frage: "Was unterscheidet die drei Klassen?",
    antwort: [
      "Ausstattung und Materialien, nicht die handwerkliche Qualität.",
      "Classic deckt den Alltag ab, Comfort bringt mehr Stauraum und Ausstattungsdetails, Exklusiv setzt auf besondere Materialien. Abdichtung, Fliesenarbeiten und Montage führen wir in allen Klassen nach demselben Standard aus.",
    ],
    link: { text: "Die drei Preiswelten vergleichen", ziel: "/#klassen" },
  },
  {
    id: "technik-separat",
    frage: "Warum werden Sanitär und Elektro separat geprüft?",
    antwort: [
      "Anschlüsse und Leitungszustand sind individuell.",
      "Ob Leitungen bleiben können, versetzt oder erneuert werden müssen, zeigt erst der Blick vor Ort. Deshalb nennen wir dafür keinen Pauschalpreis. Vor der Beauftragung bekommst du ein vollständiges Gesamtangebot.",
    ],
    link: { text: "Sanitär- und Elektropaket ansehen", ziel: "/#technik" },
  },
  {
    id: "veraendern",
    frage: "Kann ich mein Wunschbad verändern?",
    antwort: [
      "Erweiterungen werden auf Machbarkeit geprüft.",
      "Du kannst zum Beispiel eine bodengleiche Dusche, eine Badewanne oder mehr Stauraum auswählen. Wir prüfen, ob Platz, Gefälle und Anschlüsse das zulassen, und nehmen es in dein Angebot auf.",
    ],
    link: { text: "Erweiterungen auswählen", ziel: "/#erweiterungen" },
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
      "Auswahl, technische Prüfung, Angebot, Beauftragung.",
      "Zuerst wählst du ein Bad und ergänzt deine Wünsche. Dann prüfen wir Maße und Technik in deinem Zuhause. Danach erhältst du das Gesamtangebot und entscheidest in Ruhe.",
    ],
    link: { text: "So einfach geht’s", ziel: "/#ablauf" },
  },
];
