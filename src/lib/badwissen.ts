import { AUSSTATTUNG_HINWEIS, MODELLE, euro, flaeche, preis, raummass, type Modell } from "./katalog";
import { stueckliste } from "./raeume";

/* Eigenes Wissen zu jedem Musterbad. Maße und Produkte stammen aus
   raeume.ts und produkte.ts; nichts davon ist eine Zusage für einen
   anderen Raum. Ausführliche Artikel folgen nach fachlicher Prüfung. */

export interface Beitrag {
  titel: string;
  text: string[];
}

export const BEITRAEGE: Record<string, Beitrag[]> = {
  luna: [
    {
      titel: "Ein Badezimmer auf 3 m² planen",
      text: [
        "Bad Luna ist 1,50 m breit und 2,00 m tief, die Tür sitzt an der schmalen Seite. Die Dusche steht deshalb hinten links in der Ecke, das WC daneben unter dem Fenster, der Waschplatz vorn an der linken Wand. So bleibt der Weg von der Tür frei.",
        "Liegt deine Tür an der langen Seite, passt eher Bad Emma. Beide haben dieselbe Fläche.",
      ],
    },
    {
      titel: "Platzsparende Sanitärausstattung",
      text: [
        "Der Waschtisch ist 40 cm tief, das kompakte WC 48 cm. Die Faltpendeltüren der Dusche brauchen weniger Platz als eine einzelne große Tür.",
        "Einen Schrank hat Bad Luna nicht. Brauchst du Stauraum, merke ihn als Wunsch vor. Wir prüfen vor Ort, an welcher Wand noch Platz ist.",
      ],
    },
    {
      titel: "Welche Fliesen passen zu kleinen Bädern?",
      text: [
        "In der Dusche von Bad Luna sitzen zwei große Wandplatten fast ohne Fugen, die übrigen Wände sind gefliest. Der Boden ist ein Designboden in Eichenoptik.",
        "Ob dein Untergrund dafür geeignet ist, zeigt die Prüfung vor Ort. Die Wandfliesen suchst du mit uns aus, sie gehören nicht zum Ausstattungspreis.",
      ],
    },
  ],
  emma: [
    {
      titel: "3 m² mit der Tür an der langen Seite",
      text: [
        "Bad Emma ist 2,00 m breit und 1,50 m tief. Du kommst an der langen Seite herein: links der Waschplatz, gegenüber das WC unter dem Fenster, rechts die Dusche.",
        "Vor dem Waschplatz sind im Musterraum 70 cm frei. Ist dein Raum schmaler, prüfen wir einen flacheren Waschtisch.",
      ],
    },
    {
      titel: "Stauraum unter dem Waschtisch",
      text: ["Der Unterschrank hat zwei Schubladen und ist so breit wie der Waschtisch, 60 cm. Was du täglich brauchst, liegt oben, Vorräte liegen unten.", "Der Siphon sitzt hinter den Schubladen. Liegen deine Anschlüsse an anderer Stelle, prüfen wir, ob sie versetzt werden müssen."],
    },
    {
      titel: "Weiß und Hellgrau pflegen",
      text: ["Auf matten Flächen wie der Duschwanne aus Mineralguss sieht man Kalk schneller, wenn Wasser stehen bleibt. Ein Abzieher nach dem Duschen hilft, scheuernde Mittel können die Oberfläche beschädigen.", "Beachte immer die Pflegehinweise des Herstellers, du findest sie beim Produkt."],
    },
  ],
  sofia: [
    {
      titel: "Wanne und Waschplatz auf 6 m²",
      text: [
        "Bad Sofia ist 2,00 m breit und 3,00 m tief. Die Wanne liegt quer unter dem Fenster, daneben eine 30 cm breite Ablage. WC und Waschplatz stehen sich an den langen Wänden gegenüber.",
        "Ein Fenster über der Wanne braucht genug Höhe, damit du es öffnen kannst. Das messen wir vor Ort nach.",
      ],
    },
    {
      titel: "In der Wanne duschen",
      text: ["Die Wanne misst 170 × 75 cm, darüber sitzen eine Brausestange und eine Glaswand mit zwei Flügeln. So brauchst du keine zweite Duschfläche.", "Der Einstieg über den Wannenrand bleibt. Fällt er dir schwer, ist Bad Nora die bessere Wahl."],
    },
    {
      titel: "Möbel im Eichendekor",
      text: ["Unterschrank und Hochschrank haben dasselbe Dekor, Eiche Rost. Der Hochschrank ist 30 cm breit und 112 cm hoch, mit einer Tür und zwei Auszügen.", "Holzdekor im Bad braucht gute Lüftung. Wische stehendes Wasser an den Kanten gleich ab."],
    },
  ],
  nora: [
    {
      titel: "Offene Dusche auf 6 m²",
      text: [
        "Bad Nora ist 2,00 m breit und 3,00 m tief. Die Duschwanne misst 120 × 90 cm und ist 3,3 cm hoch. Davor steht eine feste Glaswand, 100 cm breit, ohne Tür.",
        "Offen heißt auch: Etwas Wasser kann nach außen spritzen. Wo Brause und Glas am besten sitzen, planen wir mit dir.",
      ],
    },
    {
      titel: "Bodengleich statt flacher Wanne?",
      text: ["In Bad Nora liegt eine flache Duschwanne, keine bodengleiche Dusche. Möchtest du ganz ohne Stufe duschen, merke es als Wunsch vor.", "Dafür braucht der Boden Höhe für Ablauf und Gefälle. In einer Etagenwohnung ist das nicht immer möglich, wir prüfen es vor Ort."],
    },
    {
      titel: "Glas und glänzende Fronten pflegen",
      text: ["Die Möbel haben eine Front in Sand hochglanz. Ein weiches Tuch genügt, scheuernde Schwämme hinterlassen Kratzer.", "Auf Klarglas trocknen Tropfen sichtbar ein. Ein Abzieher nach dem Duschen spart viel Arbeit."],
    },
  ],
  isabella: [
    {
      titel: "Wanne und Dusche auf 9 m²",
      text: [
        "Bad Isabella misst 3,00 × 3,00 m. Die Wanne, 180 × 80 cm, liegt unter dem Fenster. Rechts daneben folgt die bodengleiche Dusche mit 100 × 120 cm, getrennt durch eine Glaswand.",
        "Der Waschplatz nimmt 120 cm an der linken Wand ein. Das Becken sitzt links, rechts bleibt Ablage.",
      ],
    },
    {
      titel: "Was ein Dusch-WC braucht",
      text: ["Das Dusch-WC braucht neben dem Wasser auch einen Stromanschluss. Liegt dort noch keiner, gehört er zur Elektroinstallation und steht im Gesamtangebot.", "Ist dir ein normales WC lieber, tauschen wir es nach Absprache. Preis und Angebot ändern sich dann."],
    },
    {
      titel: "Große Fliesen und die Lichtnische",
      text: ["Geplant sind große Formate in Natursteinoptik. Sie haben wenige Fugen, verlangen aber ebene Wände. Im Altbau kann vorher ein Ausgleich nötig sein.", "Die beleuchtete Nische bauen wir beim Einbau in die Wand. Sie gehört nicht zum Ausstattungspreis, genauso wenig wie die Fliesen."],
    },
  ],
  victoria: [
    {
      titel: "Ein Bad für zwei auf 9 m²",
      text: [
        "Bad Victoria misst 3,00 × 3,00 m. Links liegt die Wanne längs am Fenster, in der Mitte hängt das Dusch-WC, rechts folgen die bodengleiche Dusche und der Doppelwaschtisch.",
        "Der Doppelwaschtisch ist 120 cm breit und hat zwei Armaturen. Einen Unterschrank hat er nicht, Stauraum kannst du als Wunsch vormerken.",
      ],
    },
    {
      titel: "Wanne mit zwei Liegeflächen",
      text: ["Die Duo-Wanne misst 180 × 80 cm und ist 45 cm tief. Gefüllt ist sie schwer. Bei alten Decken prüfen wir, ob sie das Gewicht tragen.", "Ein Whirlsystem ist als Option gelistet und nicht im Preis enthalten. Es braucht Strom und einen Zugang für die Wartung."],
    },
    {
      titel: "Bodengleich duschen: die Grenzen",
      text: ["Die Dusche hat eine Rinne und keine Stufe. Dafür braucht der Boden Höhe für Gefälle und Ablauf.", "Lässt deine Decke das nicht zu, planen wir eine flache Duschwanne. Das entscheidet sich beim Termin vor Ort."],
    },
  ],
};

/** Kurze Fragen, deren Antworten aus den Daten dieses Bads kommen */
export function fragenZu(m: Modell): { frage: string; antwort: string }[] {
  const zeilen = stueckliste(m.slug);
  const drin = zeilen.filter((z) => !z.extra);
  const offen = zeilen.filter((z) => z.extra).map((z) => z.name);
  const andere = MODELLE.find((x) => x.klasse === m.klasse && x.slug !== m.slug);
  const mit = { Dusche: "einer Dusche", Badewanne: "einer Badewanne", "Dusche und Wanne": "Dusche und Wanne" } as const;
  return [
    {
      frage: `Was ist im Preis von Bad ${m.name} enthalten?`,
      antwort: `Die ${drin.length} Positionen aus der Produktliste, in der Menge für den Musterraum: ${euro(preis(m))} Beispielpreis inklusive Mehrwertsteuer. ${AUSSTATTUNG_HINWEIS}. Nicht enthalten: ${offen.join(", ")}, Lieferkosten und Montagezubehör.`,
    },
    {
      frage: `Passt Bad ${m.name} in mein Badezimmer?`,
      antwort: `Der Musterraum misst ${raummass(m)}, das sind ${flaeche(m)}. Ist dein Raum anders geschnitten, passen wir Anordnung und Produkte an. Maße, Bewegungsflächen und Anschlüsse prüfen wir vor Ort.`,
    },
    { frage: "Kann ich einzelne Produkte austauschen?", antwort: "Ja, nach Prüfung der Machbarkeit. Danach passen wir das Angebot an." },
    { frage: "Was kostet der Einbau?", antwort: "Das hängt von deinem Raum ab. Nach dem kostenlosen Vor-Ort-Termin bekommst du ein vollständiges Angebot, bevor du etwas beauftragst." },
    ...(andere
      ? [
          {
            frage: "Gibt es eine Alternative in derselben Größe?",
            antwort: `Ja, Bad ${andere.name} mit ${mit[andere.art]}, Musterraum ${raummass(andere)}. Du kannst beide Bäder vergleichen.`,
          },
        ]
      : []),
  ];
}
