/* ---------------------------------------------------------------------------
   Die Produkte der sechs Musterbäder.

   Name, KBN (Artikelnummer), Maße und Farbe sind am 16.12.2026 auf der
   jeweils verlinkten Produktseite von ELEMENTS nachgelesen. Nichts ergänzen,
   was dort nicht steht.

   Diese Datei geht an den Browser: Einkaufspreise, Lieferzeiten und
   Freigaben gehören in die interne Einkaufsliste, nicht hierher.
   Originalbilder zeigen wir erst, wenn ELEMENTS sie schriftlich freigibt;
   bis dahin führt der Link zum Produktfoto.
--------------------------------------------------------------------------- */

/** Reihenfolge wie im ELEMENTS-Katalog und in der Arbeitsanweisung */
export const KATEGORIEN = [
  "Waschbecken",
  "Armaturen",
  "Toiletten",
  "Badmöbel",
  "Badewannen",
  "Duschen",
  "Accessoires",
  "Licht",
  "Wand- und Bodenelemente",
  "Wellness",
] as const;

export type Kategorie = (typeof KATEGORIEN)[number];

export interface Produkt {
  kbn: string;
  hersteller: string;
  name: string;
  kategorie: Kategorie;
  masse: string;
  farbe: string;
  url: string;
}

const E = "https://www.elements-show.de/bad/produkte/";

const LISTE: Produkt[] = [
  /* Waschbecken */
  { kbn: "V3DE60KT", hersteller: "VIGOUR", name: "Waschtisch derby V3 kompakt", kategorie: "Waschbecken", masse: "60 × 40 × 16,5 cm", farbe: "Weiß", url: `${E}waschbecken/waschbecken/waschbecken-derby-v3-v3de60kt` },
  { kbn: "VO60M", hersteller: "VIGOUR", name: "Möbelwaschtisch vogue V5", kategorie: "Waschbecken", masse: "60,4 × 50,2 cm", farbe: "Weiß", url: `${E}waschbecken/waschbecken/moebelwaschtisch-aus-mineralguss-vogue-v5-vo60m` },
  { kbn: "VO80M", hersteller: "VIGOUR", name: "Möbelwaschtisch vogue V5", kategorie: "Waschbecken", masse: "80,4 × 50,2 cm", farbe: "Weiß", url: `${E}waschbecken/waschbecken/moebelwaschtisch-aus-mineralguss-vogue-v5-vo80m` },
  { kbn: "VO120ML", hersteller: "VIGOUR", name: "Möbelwaschtisch vogue V5, Becken links, Ablage rechts", kategorie: "Waschbecken", masse: "120,4 × 50,2 cm", farbe: "Weiß", url: `${E}waschbecken/waschbecken/moebelwaschtisch-mit-seitlicher-abstellflaeche-vogue-v5-vo120ml` },
  { kbn: "V3DE120MDT", hersteller: "VIGOUR", name: "Doppelwaschtisch derby V3", kategorie: "Waschbecken", masse: "120 × 48 × 17 cm", farbe: "Weiß", url: `${E}waschbecken/waschbecken/doppel-moebelwaschtisch-derby-v3-v3de120mdt` },

  /* Armaturen */
  { kbn: "ESM", hersteller: "GROHE", name: "Waschtischarmatur Eurosmart, Größe M", kategorie: "Armaturen", masse: "22,8 cm hoch, 19,6 cm Ausladung", farbe: "Chrom", url: `${E}armaturen/waschbeckenarmaturen/waschbeckenarmatur-eurosmart-esm` },
  { kbn: "CLDSO", hersteller: "VIGOUR", name: "Duschsystem clivia V2 mit Thermostat", kategorie: "Armaturen", masse: "30,4 × 101,9 cm", farbe: "Chrom", url: `${E}armaturen/duschsysteme/duschsystem-mit-thermostat-clivia-v2-cldso` },
  { kbn: "DEDSO", hersteller: "VIGOUR", name: "Duschsystem derby V3 mit Thermostat", kategorie: "Armaturen", masse: "30 × 126 cm", farbe: "Chrom", url: `${E}armaturen/duschsysteme/duschsystem-mit-safetec-thermostat-derby-v3-dedso` },
  { kbn: "V42KB31R", hersteller: "VIGOUR", name: "Kopfbrause V4, rund und extraflach", kategorie: "Armaturen", masse: "Ø 31 cm", farbe: "Edelstahl poliert", url: `${E}armaturen/brausen/extraflache-runde-kopfbrause-v4-v42kb31r` },
  { kbn: "V32HB3R", hersteller: "VIGOUR", name: "Handbrause V3, drei Strahlarten", kategorie: "Armaturen", masse: "Ø 13 cm", farbe: "Chrom", url: `${E}armaturen/brausen/runde-handbrause-v3-v32hb3r` },
  { kbn: "V3DEW", hersteller: "VIGOUR", name: "Wannenarmatur derby V3", kategorie: "Armaturen", masse: "28 cm breit, 17,5 cm Ausladung", farbe: "Chrom", url: `${E}armaturen/badewannenarmaturen/wannenarmatur-derby-v3-v3dew` },
  { kbn: "V32BG953R", hersteller: "VIGOUR", name: "Brausegarnitur V3 mit Stange und Handbrause", kategorie: "Armaturen", masse: "Stange 95 cm, Brause Ø 13 cm", farbe: "Chrom", url: `${E}armaturen/brausen/brausegarnitur-v3-v32bg953r` },

  /* Toiletten */
  { kbn: "V3DESETWCKOSVT", hersteller: "VIGOUR", name: "Wand-WC derby V3 kompakt, spülrandlos, mit WC-Sitz", kategorie: "Toiletten", masse: "36 × 48 × 35 cm", farbe: "Weiß", url: `${E}toiletten/wand-wcs/kompaktes-wand-wc-derby-v3-v3desetwckosvt` },
  { kbn: "V3DESETWCOSVT", hersteller: "VIGOUR", name: "Wand-WC derby V3, spülrandlos, mit WC-Sitz", kategorie: "Toiletten", masse: "36 × 54 × 35 cm", farbe: "Weiß", url: `${E}toiletten/wand-wcs/rundes-wand-wc-derby-v3-v3desetwcosvt` },
  { kbn: "DEDWWC", hersteller: "VIGOUR", name: "Dusch-WC AQUAWASH derby V3 mit Fernbedienung", kategorie: "Toiletten", masse: "37 × 59,4 × 40 cm", farbe: "Weiß", url: `${E}toiletten/dusch-wcs/dusch-wc-aquawash-derby-v3-dedwwc` },
  { kbn: "V1TRENTCH", hersteller: "VIGOUR", name: "Betätigungsplatte Trent V1", kategorie: "Toiletten", masse: "18,2 × 12,5 cm", farbe: "Chrom", url: `${E}toiletten/betaetigungsplatten/betaetigungsplatte-trent-v1-v1trentch` },

  /* Badmöbel */
  { kbn: "VOWTUM602B", hersteller: "VIGOUR", name: "Waschtischunterschrank vogue V5, zwei Schubladen", kategorie: "Badmöbel", masse: "60 × 49 × 50 cm", farbe: "Weiß matt", url: `${E}badmoebel/unterschraenke/waschtischunterschrank-mit-schubladen-vogue-v5-vowtum602b` },
  { kbn: "VOWTUM803H", hersteller: "VIGOUR", name: "Waschtischunterschrank vogue V5, zwei Auszüge", kategorie: "Badmöbel", masse: "80 × 49 × 56 cm", farbe: "Eiche Rost", url: `${E}badmoebel/unterschraenke/waschtischunterschrank-mit-auszuegen-vogue-v5-vowtum803h` },
  { kbn: "VOWTUM803L", hersteller: "VIGOUR", name: "Waschtischunterschrank vogue V5, zwei Auszüge", kategorie: "Badmöbel", masse: "80 × 49 × 56 cm", farbe: "Sand hochglanz", url: `${E}badmoebel/unterschraenke/waschtischunterschrank-mit-auszuegen-vogue-v5-vowtum803l` },
  { kbn: "VOWTUM1204LE", hersteller: "VIGOUR", name: "Waschtischunterschrank vogue V5, vier Schubladen", kategorie: "Badmöbel", masse: "120 × 49 × 50 cm", farbe: "Eiche Merino", url: `${E}badmoebel/unterschraenke/waschtischunterschrank-mit-vier-schubladen-vogue-v5-vowtum1204le` },
  { kbn: "VOHHS303RE", hersteller: "VIGOUR", name: "Halbhochschrank vogue V5, eine Tür, zwei Auszüge", kategorie: "Badmöbel", masse: "30 × 34 × 112 cm", farbe: "Eiche Merino", url: `${E}badmoebel/regale-hochschraenke/halbhochschrank-vogue-v5-vohhs303re` },
  { kbn: "VOHHS303RH", hersteller: "VIGOUR", name: "Halbhochschrank vogue V5, eine Tür, zwei Auszüge", kategorie: "Badmöbel", masse: "30 × 34 × 112 cm", farbe: "Eiche Rost", url: `${E}badmoebel/regale-hochschraenke/halbhochschrank-vogue-v5-vohhs303rh` },
  { kbn: "VOHHS303RL", hersteller: "VIGOUR", name: "Halbhochschrank vogue V5, eine Tür, zwei Auszüge", kategorie: "Badmöbel", masse: "30 × 34 × 112 cm", farbe: "Sand hochglanz", url: `${E}badmoebel/regale-hochschraenke/halbhochschrank-vogue-v5-vohhs303rl` },

  /* Badewannen */
  { kbn: "V3SM170SS", hersteller: "VIGOUR", name: "Stahl-Einbauwanne V3, Ablauf in der Mitte", kategorie: "Badewannen", masse: "170 × 75 cm, 42 cm tief", farbe: "Weiß", url: `${E}badewannen/einbauwanne-aus-stahl-v3-v3sm170ss` },
  { kbn: "V3SM180SS", hersteller: "VIGOUR", name: "Stahl-Einbauwanne V3, Ablauf in der Mitte", kategorie: "Badewannen", masse: "180 × 80 cm, 42 cm tief", farbe: "Weiß", url: `${E}badewannen/einbauwanne-aus-stahl-v3-v3sm180ss` },
  { kbn: "ONAD180", hersteller: "VIGOUR", name: "Duo-Einbauwanne one V1 mit zwei Liegeflächen", kategorie: "Badewannen", masse: "180 × 80 cm, 45 cm tief", farbe: "Weiß", url: `${E}badewannen/duo-badewanne-one-v1-onad180` },

  /* Duschen */
  { kbn: "V3M9080SP", hersteller: "VIGOUR", name: "Duschwanne V3 aus Mineralguss, rutschhemmend", kategorie: "Duschen", masse: "90 × 80 × 3 cm", farbe: "Weiß matt", url: `${E}duschen/duschwannen/mineralguss-duschwanne-v3-v3m9080sp` },
  { kbn: "V3M12090SP", hersteller: "VIGOUR", name: "Duschwanne V3 aus Mineralguss, rutschhemmend", kategorie: "Duschen", masse: "120 × 90 × 3,3 cm", farbe: "Weiß matt", url: `${E}duschen/duschwannen/mineralguss-duschwanne-v3-v3m12090sp` },
  { kbn: "V32FE80PHL", hersteller: "VIGOUR", name: "Faltpendeltür V3, Eckhälfte 80 cm", kategorie: "Duschen", masse: "80 × 200 cm", farbe: "Klarglas, Profil silber hochglanz", url: `${E}duschen/duschabtrennungen/faltpendeltuer-als-eckkabine-v3-v32fe80phl` },
  { kbn: "V32FE90PHL", hersteller: "VIGOUR", name: "Faltpendeltür V3, Eckhälfte 90 cm", kategorie: "Duschen", masse: "90 × 200 cm", farbe: "Klarglas, Profil silber hochglanz", url: `${E}duschen/duschabtrennungen/faltpendeltuer-als-eckkabine-v3-v32fe90phl` },
  { kbn: "V3WS8100HL", hersteller: "VIGOUR", name: "Freistehende Glaswand V3, 8 mm", kategorie: "Duschen", masse: "100 × 200 cm", farbe: "Klarglas, Profil silber hochglanz", url: `${E}duschen/duschabtrennungen/freistehende-duschabtrennung-v3-v3ws8100hl` },
  { kbn: "AURO2BW5070AHL", hersteller: "NOVELLINI", name: "Wannenabtrennung Aurora 2, zwei Glasflügel", kategorie: "Duschen", masse: "120 × 150 cm", farbe: "Strukturglas Aqua, Profil chrom", url: `${E}duschen/duschabtrennungen/zweiteilige-badewannenabtrennung-aurora-auro2bw5070ahl` },
  { kbn: "V4DS100", hersteller: "VIGOUR", name: "Duschrinnen-Set V4", kategorie: "Duschen", masse: "100 × 5 cm", farbe: "Edelstahl gebürstet", url: `${E}duschen/duschrinnen/duschrinnen-set-v4-v4ds100` },

  /* Accessoires */
  { kbn: "V3DEWCSET", hersteller: "VIGOUR", name: "WC-Set derby V3: Papierhalter, Bürste, Haken", kategorie: "Accessoires", masse: "Drei Teile", farbe: "Chrom", url: `${E}accessoires/accessoires-fuers-wc/wc-set-derby-v3-v3dewcset` },
  { kbn: "V3DEBH60", hersteller: "VIGOUR", name: "Badetuchhalter derby V3", kategorie: "Accessoires", masse: "60 cm breit", farbe: "Chrom", url: `${E}accessoires/handtuchhalter-und-haken/badetuchhalter-derby-v3-v3debh60` },

  /* Licht */
  { kbn: "V3LSP6080U", hersteller: "VIGOUR", name: "LED-Lichtspiegel V3, dimmbar", kategorie: "Licht", masse: "60 × 80 cm", farbe: "Warmweiß bis kaltweiß", url: `${E}accessoires/spiegel/led-lichtspiegel-mit-umlaufender-beleuchtung-v3-v3lsp6080u` },
  { kbn: "V3LSP8080U", hersteller: "VIGOUR", name: "LED-Lichtspiegel V3, dimmbar", kategorie: "Licht", masse: "80 × 80 cm", farbe: "Warmweiß bis kaltweiß", url: `${E}accessoires/spiegel/led-lichtspiegel-mit-umlaufender-beleuchtung-v3-v3lsp8080u` },
  { kbn: "V3LSP12080U", hersteller: "VIGOUR", name: "LED-Lichtspiegel V3, dimmbar", kategorie: "Licht", masse: "120 × 80 cm", farbe: "Warmweiß bis kaltweiß", url: `${E}accessoires/spiegel/led-lichtspiegel-mit-umlaufender-beleuchtung-v3-v3lsp12080u` },

  /* Wand und Boden */
  { kbn: "V3WV01", hersteller: "VIGOUR", name: "Wandverkleidung V3 für den Duschbereich", kategorie: "Wand- und Bodenelemente", masse: "149,7 × 255 cm je Platte", farbe: "Stein beige", url: `${E}wand-und-bodenelemente/v3-wandverkleidungen/v3-aluverbund-topseller-dekore/v3-stein-beige-v3wv01` },
  { kbn: "V5FB05", hersteller: "VIGOUR", name: "Designboden V5", kategorie: "Wand- und Bodenelemente", masse: "150 × 20 cm je Paneel", farbe: "Eiche natur", url: `${E}wand-und-bodenelemente/v5-fussbodenelemente/v5-eiche-natur-v5fb05` },

  /* Wellness */
  { kbn: "WLBASICEKS", hersteller: "Whirl-Line", name: "Whirlsystem Basic Eco für Acrylwannen", kategorie: "Wellness", masse: "20 Düsen", farbe: "", url: `${E}wellness/whirlwannen/whirl-system-fuer-badewannen-basic-eco-wlbasiceks` },
];

const NACH_KBN = new Map(LISTE.map((p) => [p.kbn, p]));

export function produkt(kbn: string): Produkt {
  const p = NACH_KBN.get(kbn);
  if (!p) throw new Error(`Produkt ${kbn} fehlt in produkte.ts`);
  return p;
}
