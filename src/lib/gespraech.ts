import { wunsch } from "./auswahl";
import { FAQ } from "./inhalt";
import { ARTEN, MODELLE, RAUMGROESSEN, RAUM_OFFEN, STILE, THEMEN, euro, groesse, passtArt, passtRaum, preis, type Art, type Bild, type Merkmal, type Modell, type Stil } from "./katalog";
import { kontaktAus } from "./kontakt";
import type { Beratung, Projekt } from "./projekt";

/* ---------------------------------------------------------------------------
   Was die LiveBeratung versteht und fragt.

   Feste Regeln über dem Katalog, keine KI: Sie nennt keinen Preis außerhalb
   des Katalogs und verspricht keine Machbarkeit. Gefragt wird nur, was noch
   fehlt. Das Gespräch per Stimme folgt, sobald es für BADEXPERTE einen
   eigenen Sprachagenten gibt.
--------------------------------------------------------------------------- */

export type FrageId = "raum" | "art" | "stil" | "wuensche" | "bad" | "name" | "plz" | "erreichbar";

export const OFFEN = "Noch offen";

export const FRAGEN: Record<FrageId, { frage: string; antworten: { wert: string; label: string }[] }> = {
  raum: { frage: "Wie groß ist dein Bad ungefähr?", antworten: [...RAUMGROESSEN.map((r) => ({ wert: r.label, label: r.label })), { wert: RAUM_OFFEN, label: "Weiß ich noch nicht" }] },
  art: { frage: "Duschst du lieber, oder brauchst du eine Badewanne?", antworten: [...ARTEN.map((a) => ({ wert: a.wert as string, label: a.label })), { wert: OFFEN, label: OFFEN }] },
  stil: { frage: "Welche Richtung gefällt dir?", antworten: [...STILE.map((s) => ({ wert: s as string, label: s as string })), { wert: OFFEN, label: OFFEN }] },
  wuensche: { frage: "Was ist dir außerdem wichtig? Du kannst mehreres antippen.", antworten: [] },
  bad: { frage: "Diese Bäder passen am besten. Welches gefällt dir?", antworten: [] },
  name: {
    frage: "Damit wir dein Badprojekt persönlich mit dir besprechen können, würde ich gerne noch deine Kontaktdaten aufnehmen. Wie heißt du?",
    antworten: [],
  },
  plz: { frage: "Welche Postleitzahl hat die Wohnung oder das Haus?", antworten: [] },
  erreichbar: { frage: "Unter welcher Telefonnummer oder E-Mail-Adresse erreichen wir dich?", antworten: [] },
};

export const SCHNELLWUENSCHE = ["Zusätzlicher Stauraum", "Bodengleiche Dusche", "Barrierearmut", "Fußbodenheizung", "Licht", "Lüftung"];

/** Die nächste offene Frage; null heißt: alles da, jetzt die Tafel prüfen */
export function naechste(p: Projekt, ausgelassen: FrageId[]): FrageId | null {
  const b = p.beratung;
  const reihe: [FrageId, boolean][] = [
    ["raum", !b.raum && p.raum === RAUM_OFFEN],
    ["art", !b.art && !p.modell],
    ["stil", !b.stil && !p.modell],
    ["wuensche", !b.wuensche],
    ["bad", !p.modell],
    ["name", !p.kontakt.name.trim()],
    ["plz", !/^\d{5}$/.test(p.kontakt.plz)],
    ["erreichbar", !p.kontakt.erreichbar.trim()],
  ];
  return reihe.find(([id, fehlt]) => fehlt && !ausgelassen.includes(id))?.[0] ?? null;
}

/* --- Vorschläge ------------------------------------------------------------ */

const MERKMAL_ZU_WUNSCH: Record<string, Merkmal> = {
  "Zusätzlicher Stauraum": "Hochschrank",
  "Bodengleiche Dusche": "Bodengleiche Dusche",
  Barrierearmut: "Bodengleiche Dusche",
  "Größerer Waschplatz": "Doppelwaschplatz",
};

function bewerte(m: Modell, b: Beratung, wuensche: string[]): number {
  let p = 0;
  if (b.stil === m.stil) p += 2;
  if (b.raum && b.raum !== RAUM_OFFEN) p += passtRaum(m, b.raum) ? 5 : -3;
  if (b.art && b.art !== OFFEN) p += passtArt(m, b.art) ? 3 : -2;
  if (b.budget) p += preis(m) <= b.budget ? 3 : -5;
  for (const w of wuensche) if (m.merkmale.includes(MERKMAL_ZU_WUNSCH[w])) p += 1;
  return p;
}

/** Bis zu drei Bäder; unpassende fallen weg, sobald etwas passt */
export function vorschlaege(b: Beratung, wuensche: string[]): Modell[] {
  const wert = new Map(MODELLE.map((m) => [m.slug, bewerte(m, b, wuensche)]));
  const sortiert = [...MODELLE].sort((x, y) => wert.get(y.slug)! - wert.get(x.slug)!);
  const etwasPasst = wert.get(sortiert[0].slug)! > 0;
  return sortiert.filter((m) => !etwasPasst || wert.get(m.slug)! > 0).slice(0, 3);
}

/** Was an einem Vorschlag nicht zu den Antworten passt, wird offen genannt */
export function abweichung(m: Modell, b: Beratung): string {
  const teile: string[] = [];
  if (b.raum && b.raum !== RAUM_OFFEN && !passtRaum(m, b.raum)) teile.push(`gedacht für Bäder ${groesse(m)}`);
  if (b.art && b.art !== OFFEN && !passtArt(m, b.art)) teile.push(`mit ${m.art}`);
  if (b.budget && preis(m) > b.budget) teile.push(`über ${euro(b.budget)}`);
  return teile.join(", ");
}

/* --- Freitext ---------------------------------------------------------------- */

const STICHWORT: [string, RegExp][] = [
  ["Bodengleiche Dusche", /bodengleich|ebenerdig|walk-?\s?in|ohne stufe/],
  ["Zusätzlicher Stauraum", /stauraum|schr[aä]nk|platz für (?:hand|wäsche|vorr|kosmetik|putz|sachen)|verstauen/],
  ["Größerer Waschplatz", /doppelwasch|zwei wasch|zweites wasch|größere\w* wasch/],
  ["Handtuchheizkörper", /handtuchheiz|handtuchwärm|badheizkörper/],
  ["Barrierearmut", /barriere|rollstuhl|rollator|haltegriff|altersgerecht|senior/],
  ["Fußbodenheizung", /fu(?:ß|ss)bodenheiz/],
  ["Licht", /\blicht|beleucht|spots?\b/],
  ["Lüftung", /lüft|feucht|(?:ohne|kein\w*) fenster|innenliegend/],
  ["Fenster", /(?:neue[ns]?|fenster) (?:fenster|erneuern|tauschen|versetzen)/],
  ["Türen", /neue tür|tür (?:erneuern|tauschen|versetzen|verbreitern)/],
  ["Wellness", /wellness|whirl|dampf(?:dusche|bad)|regendusche/],
  ["Grundrissänderung", /grundriss ?(?:änder|verändern)|wand (?:versetzen|entfernen|raus)/],
  ["Duschnische", /\bnische|(?:dusch|wand)nische/],
];

const thema = (id: string): Bild => THEMEN.find((t) => t.id === id)!.bild;
const faq = (n: number) => FAQ[n].antwort;

/** Fragen, auf die es eine geprüfte Antwort gibt */
const AUSKUNFT: { muster: RegExp; antwort: string; bild?: Bild }[] = [
  { muster: /förder|zusch[uü]ss|kfw/, antwort: "Bei geeigneten Maßnahmen zur Barrierereduzierung können Fördermöglichkeiten infrage kommen. Die Voraussetzungen solltest du vor der Beauftragung prüfen.", bild: { src: "/bilder/themen/foerderung.webp", alt: "Bad mit schwellenloser Dusche und Klappsitz" } },
  { muster: /wie lange|dauert|dauer\b/, antwort: "Wie lange die Arbeiten dauern, hängt vom Umfang ab. Das klären wir beim kostenlosen Vor-Ort-Termin." },
  { muster: /altbau/, antwort: "Im Altbau prüfen wir Maße, Leitungswege und Untergründe besonders genau. Danach planen wir dein Wunschbad passend dazu.", bild: thema("altbau") },
  { muster: /(?:ohne|kein\w*) fenster|innenliegend/, antwort: faq(3) },
  { muster: /termin.*(?:kost|gratis|umsonst)|kost\w*.*termin/, antwort: faq(5) },
  { muster: /angebot/, antwort: "Dein vollständiges Angebot erhältst du nach dem kostenlosen Vor-Ort-Termin und vor der Beauftragung." },
  { muster: /handwerker|wer macht|wer baut|einbau/, antwort: faq(4) },
  { muster: /schimmel|schaden|schäden|feuchte wand/, antwort: faq(6) },
  { muster: /fliesen/, antwort: `${faq(2)} Fliesen gehören nicht zum Ausstattungspreis.`, bild: wunsch("Fliesen und Oberflächen")!.bild },
  { muster: /was kostet|wie teuer|wie ?viel (?:geld|euro|muss|zahl)|preis|kosten/, antwort: faq(0) },
  { muster: /\bki\b|mensch|roboter|\bbot\b/, antwort: "Ich bin ein digitaler Berater und antworte nach festen Regeln aus unserem Katalog. Persönlich sprichst du beim Termin mit uns." },
];

export interface Verstanden {
  beratung: Beratung;
  wuensche: string[];
  modell?: string;
  kontakt: { erreichbar?: string; plz?: string; name?: string };
  worte: string[];
  antwort?: string;
  bild?: Bild;
}

/** Liest einen getippten Satz: Größe, Preis, Dusche/Wanne, Stil, Wünsche, Bad, Kontakt und Fragen */
export function verstehe(eingabe: string): Verstanden {
  const kontakt: Verstanden["kontakt"] = kontaktAus(eingabe);
  const ohneKontakt = kontakt.erreichbar ? eingabe.replace(kontakt.erreichbar, " ") : eingabe;
  const b: Beratung = {};
  const worte: string[] = [];

  const name = /(?:[Ii]ch heiße|[Mm]ein Name ist)\s*(\p{Lu}[\p{L}-]+(?:\s\p{Lu}[\p{L}-]+)?)/u.exec(ohneKontakt)?.[1];
  const t = (name ? ohneKontakt.replace(name, " ") : ohneKontakt).toLowerCase();
  if (name) {
    kontakt.name = name;
    worte.push(name);
  }
  const qm = t.match(/(\d{1,2}(?:[.,]\d+)?)\s*(?:m²|m2|qm|quadratmeter)/);
  if (qm) {
    const n = Number(qm[1].replace(",", "."));
    const r = RAUMGROESSEN.find((x) => n <= x.bis);
    if (r) {
      b.raum = r.label;
      worte.push(`Raumgröße ${r.label}`);
    }
  } else if (/klein(?:es|en)? (?:bad|badezimmer)|mini-?bad/.test(t)) {
    b.raum = RAUMGROESSEN[0].label;
    worte.push(`Raumgröße ${b.raum}`);
  }
  /* ohne €, „bis“ oder glatte Tausend ist eine Zahl kein Preis, sondern z. B. eine Postleitzahl */
  const geld =
    t.match(/(\d{1,3}(?:[.\s]\d{3})+|\d{4,6})\s*(?:€|euro|eur\b)/) ??
    t.match(/(?:bis|unter|maximal|max\.?|höchstens|budget|etwa|rund|circa|ca\.?)\s*(?:zu\s*)?(\d{1,3}(?:[.\s]\d{3})+|\d{4,6})/) ??
    t.match(/\b(\d{1,3}[.\s]?000)\b/) ??
    t.match(/(\d{1,3})\s*(?:tausend|k\b)/);
  if (geld) {
    const roh = Number(geld[1].replace(/\D/g, ""));
    const n = roh < 1000 ? roh * 1000 : roh;
    if (n >= 5000 && n <= 200000) {
      b.budget = n;
      worte.push(`Ausstattung bis ${euro(n)}`);
    }
  }
  /* „keine Wanne“, „ohne Dusche“, „statt Badewanne“, „Wanne brauche ich nicht“ */
  const abgelehnt = (w: string) => new RegExp(`(?:kein\\w*|ohne|statt|nicht)\\s+(?:eine[rn]?\\s+|die\\s+)?(?:bade)?${w}|${w}\\w*\\s+(?:(?:brauche|will|möchte|muss)\\s+(?:ich\\s+)?)?(?:nicht|nein)`).test(t);
  const ohneDusche = abgelehnt("dusch");
  const ohneWanne = abgelehnt("wanne");
  const dusche = (/dusch/.test(t) && !ohneDusche) || ohneWanne;
  const wanne = (/wanne/.test(t) && !ohneWanne) || ohneDusche;
  if (dusche !== wanne || (dusche && !ohneDusche && !ohneWanne)) {
    const art: Art = dusche && wanne ? "Dusche und Wanne" : dusche ? "Dusche" : "Badewanne";
    b.art = art;
    worte.push(art);
  }
  /* „weiß ich nicht“ ist keine Farbe, ein Nachname kein Stein */
  const farben = t.replace(/ich wei(?:ß|ss)|wei(?:ß|ss) (?:ich|nicht|noch)/g, " ");
  const stil: Stil | "" = /stein|marmor/.test(farben) ? "Naturstein" : /\bwarm|holz|\beiche|beige/.test(farben) ? "Warm" : /\bhell|weiß|weiss/.test(farben) ? "Hell" : "";
  if (stil) {
    b.stil = stil;
    worte.push(`Stil ${stil}`);
  }
  const wuensche = STICHWORT.filter(([, r]) => r.test(t)).map(([l]) => l);
  worte.push(...wuensche);
  const m = MODELLE.find((x) => new RegExp(`\\b${x.name.toLowerCase()}\\b`).test(t));
  if (m) worte.push(`Bad ${m.name}`);
  if (kontakt.plz) worte.push(`Postleitzahl ${kontakt.plz}`);
  if (kontakt.erreichbar) worte.push(kontakt.erreichbar);

  const auskunft = AUSKUNFT.find((a) => a.muster.test(t));
  return {
    beratung: b,
    wuensche,
    ...(m ? { modell: m.slug } : {}),
    kontakt,
    worte,
    antwort: auskunft?.antwort,
    bild: auskunft?.bild ?? (wuensche[0] ? wunsch(wuensche[0])!.bild : undefined),
  };
}

