/* ---------------------------------------------------------------------------
   Raummodell: aus Maßen in Zentimetern werden eine Raumansicht und ein
   Grundriss. Beide kommen aus denselben Daten, sie können sich also nicht
   widersprechen.

   Achsen: x nach rechts, y von der Rückwand nach vorn zur Tür, z nach oben.
   Der Blick geht von der Tür in den Raum, die Wände sind oben aufgeschnitten.
   Das ist eine Zeichnung, kein Foto, und wird überall so benannt.
--------------------------------------------------------------------------- */

export type P2 = [number, number];
export type P3 = [number, number, number];
export type Wand = "H" | "L" | "R";

export type Moebel =
  | { art: "waschtisch"; wand: Wand; von: number; breite: number; tiefe: number; becken: number[]; /** freie Tiefe davor, sonst 75 cm */ frei?: number; schrank?: { hoehe: number; farbe: string; spalten: 1 | 2 } }
  | { art: "spiegel"; wand: Wand; von: number; breite: number }
  | { art: "wc"; wand: Wand; mitte: number; breite: number; tiefe: number; vorwand: P2 }
  | { art: "wanne"; x: number; y: number; b: number; t: number }
  | { art: "ablage"; x: number; y: number; b: number; t: number; hoehe: number }
  | { art: "duschwanne"; x: number; y: number; b: number; t: number }
  | { art: "duschflaeche"; x: number; y: number; b: number; t: number }
  | { art: "glas"; von: P2; bis: P2; unten: number; oben: number; tuer?: boolean }
  | { art: "duschsystem"; wand: Wand; u: number }
  | { art: "wannenarmatur"; wand: Wand; u: number }
  | { art: "brausestange"; wand: Wand; u: number }
  | { art: "schrank"; wand: Wand; von: number; breite: number; tiefe: number; unten: number; hoehe: number; farbe: string }
  | { art: "halter"; wand: Wand; von: number }
  | { art: "nische"; wand: Wand; von: number; breite: number; unten: number; hoehe: number }
  | { art: "platten"; wand: Wand; von: number; bis: number; farbe: string };

export interface Raum {
  /** lichte Maße in cm */
  b: number;
  t: number;
  fenster: { wand: "H" | "L"; von: number; bis: number; unten: number; oben: number };
  /** Tür in der Vorderwand, öffnet nach außen */
  tuer: P2;
  wand: string;
  boden: string;
  /** Farbe der Fliesen an Wanne und Vorwand */
  sockel: string;
  textil: string;
  /** Rasterbreite und -höhe in cm */
  wandfliese: P2;
  bodenfliese: P2;
  moebel: Moebel[];
}

export interface Flaeche {
  p: P3[];
  farbe: string;
  deckkraft?: number;
  linie?: string;
  staerke?: number;
  /** nur Linienzug, nicht schließen und nicht füllen */
  offen?: boolean;
}

interface Objekt {
  vorn: number;
  mitte: number;
  unten: number;
  flaechen: Flaeche[];
}

export interface Planform {
  p: P2[];
  farbe: string;
  linie?: string;
  offen?: boolean;
  staerke?: number;
}

const WANDHOEHE = 212;
const WANDDICKE = 9;
const ABSTAND = 330;
const AUGE = 285;
const CHROM = "#b9c0c3";
const KERAMIK = "#fbfbf9";
const FUGE = "#6b6154";

const hex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");

/** Farbe heller oder dunkler, 1 = unverändert */
function ton(farbe: string, faktor: number): string {
  const n = parseInt(farbe.slice(1), 16);
  return `#${hex((n >> 16) * faktor)}${hex(((n >> 8) & 255) * faktor)}${hex((n & 255) * faktor)}`;
}

/** Punkt an einer Wand: u entlang der Wand, v von der Wand weg */
function ort(r: Raum, wand: Wand, u: number, v: number): P2 {
  return wand === "H" ? [u, v] : wand === "L" ? [v, u] : [r.b - v, u];
}

const mitZ = (p: P2[], z: number): P3[] => p.map(([x, y]) => [x, y, z]);

function rechteck(x: number, y: number, b: number, t: number, radius = 0): P2[] {
  if (!radius)
    return [
      [x, y],
      [x + b, y],
      [x + b, y + t],
      [x, y + t],
    ];
  const ecken: [number, number, number][] = [
    [x + radius, y + radius, 180],
    [x + b - radius, y + radius, 270],
    [x + b - radius, y + t - radius, 0],
    [x + radius, y + t - radius, 90],
  ];
  return ecken.flatMap(([mx, my, start]) =>
    [0, 22.5, 45, 67.5, 90].map((g): P2 => {
      const w = ((start + g) * Math.PI) / 180;
      return [mx + radius * Math.cos(w), my + radius * Math.sin(w)];
    }),
  );
}

function kreis(x: number, y: number, rx: number, ry = rx): P2[] {
  return Array.from({ length: 24 }, (_, i): P2 => {
    const w = (i / 24) * 2 * Math.PI;
    return [x + rx * Math.cos(w), y + ry * Math.sin(w)];
  });
}

export function zeichne(r: Raum) {
  const auge: P3 = [r.b / 2, r.t + ABSTAND, AUGE];

  /* Senkrechte bleiben senkrecht: Kamera ohne Neigung, nur hoch angesetzt */
  const projiziere = ([x, y, z]: P3): P2 => {
    const s = ABSTAND / (auge[1] - y);
    return [(x - auge[0]) * s, (auge[2] - z) * s];
  };

  /** Konvexer Körper mit senkrechten Seiten; nur sichtbare Flächen */
  const koerper = (umriss: P2[], z0: number, z1: number, farbe: string, deckel = farbe): Flaeche[] => {
    const mx = umriss.reduce((s, p) => s + p[0], 0) / umriss.length;
    const my = umriss.reduce((s, p) => s + p[1], 0) / umriss.length;
    const f: Flaeche[] = [];
    umriss.forEach((a, i) => {
      const b = umriss[(i + 1) % umriss.length];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < 0.01) return;
      let n: P2 = [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
      const m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (n[0] * (m[0] - mx) + n[1] * (m[1] - my) < 0) n = [-n[0], -n[1]];
      if (n[0] * (auge[0] - m[0]) + n[1] * (auge[1] - m[1]) <= 0) return;
      const c = ton(farbe, 0.88 + 0.06 * n[1] + 0.04 * n[0]);
      f.push({ p: [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], farbe: c, linie: c, staerke: 0.4 });
    });
    if (auge[2] > z1) f.push({ p: mitZ(umriss, z1), farbe: deckel });
    return f;
  };

  const objekte: Objekt[] = [];
  const plan: Planform[] = [];
  const schatten: P3[][] = [];
  const wandbild: Flaeche[] = [];
  const bewegung: P2[][] = [];

  const objekt = (grund: P2[], unten: number, flaechen: Flaeche[], vorn = Math.max(...grund.map((p) => p[1]))) =>
    objekte.push({ vorn, mitte: Math.abs(grund.reduce((s, p) => s + p[0], 0) / grund.length - auge[0]), unten, flaechen });

  const anWand = (wand: Wand, u: number, v: number, b: number, t: number, radius = 0): P2[] => rechteck(u, v, b, t, radius).map(([a, c]) => ort(r, wand, a, c));
  const bildAnWand = (wand: Wand, u0: number, u1: number, z0: number, z1: number, v: number): P3[] =>
    (
      [
        [u0, z0],
        [u1, z0],
        [u1, z1],
        [u0, z1],
      ] as P2[]
    ).map(([u, z]) => [...ort(r, wand, u, v), z]);
  const laenge = (wand: Wand) => (wand === "H" ? r.b : r.t);

  /* ---- Raumhülle ---- */
  const huelle: Flaeche[] = [
    { p: [[0, 0, 0], [r.b, 0, 0], [r.b, r.t, 0], [0, r.t, 0]], farbe: r.boden },
    { p: [[0, 0, 0], [r.b, 0, 0], [r.b, 0, WANDHOEHE], [0, 0, WANDHOEHE]], farbe: r.wand },
    { p: [[0, 0, 0], [0, r.t, 0], [0, r.t, WANDHOEHE], [0, 0, WANDHOEHE]], farbe: ton(r.wand, 0.95) },
    { p: [[r.b, 0, 0], [r.b, r.t, 0], [r.b, r.t, WANDHOEHE], [r.b, 0, WANDHOEHE]], farbe: ton(r.wand, 0.97) },
  ];
  const schnitt: Flaeche[] = [
    { p: mitZ(rechteck(-WANDDICKE, -WANDDICKE, r.b + 2 * WANDDICKE, WANDDICKE), WANDHOEHE), farbe: "#ffffff" },
    { p: mitZ(rechteck(-WANDDICKE, -WANDDICKE, WANDDICKE, r.t + WANDDICKE), WANDHOEHE), farbe: "#ffffff" },
    { p: mitZ(rechteck(r.b, -WANDDICKE, WANDDICKE, r.t + WANDDICKE), WANDHOEHE), farbe: "#ffffff" },
    { p: [[-WANDDICKE, r.t, -6], [0, r.t, -6], [0, r.t, WANDHOEHE], [-WANDDICKE, r.t, WANDHOEHE]], farbe: "#e9e4db" },
    { p: [[r.b, r.t, -6], [r.b + WANDDICKE, r.t, -6], [r.b + WANDDICKE, r.t, WANDHOEHE], [r.b, r.t, WANDHOEHE]], farbe: "#e9e4db" },
    { p: [[0, r.t, -6], [r.b, r.t, -6], [r.b, r.t, 0], [0, r.t, 0]], farbe: ton(r.boden, 0.78) },
  ];

  const fugen: Flaeche[] = [];
  const linie = (p: P3[], deckkraft = 0.2) => fugen.push({ p, farbe: "none", linie: FUGE, staerke: 0.5, deckkraft, offen: true });
  const [fb, fh] = r.wandfliese;
  for (const w of ["H", "L", "R"] as Wand[]) {
    const l = laenge(w);
    for (let z = fh; z < WANDHOEHE; z += fh) linie([[...ort(r, w, 0, 0), z], [...ort(r, w, l, 0), z]]);
    for (let u = fb; u < l; u += fb) linie([[...ort(r, w, u, 0), 0], [...ort(r, w, u, 0), WANDHOEHE]]);
  }
  const [bb, bt] = r.bodenfliese;
  for (let x = bb; x < r.b; x += bb) linie([[x, 0, 0], [x, r.t, 0]], 0.26);
  for (let y = bt; y < r.t; y += bt) linie([[0, y, 0], [r.b, y, 0]], 0.26);

  /* ---- Fenster mit Blick ins Grüne, unten satiniert ---- */
  const { wand: fw, von, bis, unten, oben } = r.fenster;
  const imFenster = (a: number, z: number): P3 => [...ort(r, fw, von + (bis - von) * a, 0), unten + (oben - unten) * z];
  const aussen = (p: P2[], farbe: string, deckkraft?: number) => wandbild.push({ p: p.map(([a, z]) => imFenster(a, z)), farbe, deckkraft });
  wandbild.push({ p: bildAnWand(fw, von - 5, bis + 5, unten - 5, oben + 5, 0), farbe: "#ffffff", linie: "#d8d2c7", staerke: 0.6 });
  aussen([[0, 0], [1, 0], [1, 1], [0, 1]], "#dcebf1");
  aussen([[0.52, 0.3], [0.52, 0.6], [0.7, 0.82], [0.88, 0.6], [0.88, 0.3]], "#eadfce");
  aussen([[0.48, 0.58], [0.7, 0.86], [0.92, 0.58], [0.88, 0.57], [0.7, 0.79], [0.52, 0.57]], "#a86f55");
  aussen([[0.61, 0.45], [0.69, 0.45], [0.69, 0.59], [0.61, 0.59]], "#9fb3bd");
  aussen(kreis(0.2, 0.56, 0.19, 0.24), "#93a97f");
  aussen(kreis(0.38, 0.47, 0.13, 0.17), "#a9bb94");
  aussen([[0, 0], [0, 0.42], [0.3, 0.4], [0.62, 0.36], [1, 0.4], [1, 0]], "#8aa275");
  aussen([[0, 0], [1, 0], [1, 0.46], [0, 0.46]], "#f6faf9", 0.82);
  wandbild.push({ p: [imFenster(0, 0), imFenster(1, 0), imFenster(1, 1), imFenster(0, 1)], farbe: "none", linie: "#ffffff", staerke: 2.4 });
  wandbild.push({ p: [imFenster(0.5, 0), imFenster(0.5, 1)], farbe: "none", linie: "#ffffff", staerke: 2, offen: true });

  /* Tageslicht auf dem Boden */
  const licht: P3[] = fw === "H" ? [[von, 40, 0], [bis, 40, 0], [bis + 30, r.t * 0.8, 0], [von + 12, r.t * 0.8, 0]] : [[40, von, 0], [40, bis, 0], [r.b * 0.7, bis + 24, 0], [r.b * 0.7, von + 8, 0]];

  /* ---- Einrichtung ---- */
  for (const m of r.moebel) {
    switch (m.art) {
      case "waschtisch": {
        const grund = anWand(m.wand, m.von, 0, m.breite, m.tiefe, 2.5);
        const dicke = m.schrank ? 4 : 16;
        const f: Flaeche[] = [];
        if (m.schrank) {
          const s = m.schrank;
          const z1 = 85 - dicke;
          const z0 = z1 - s.hoehe;
          f.push(...koerper(anWand(m.wand, m.von + 0.5, 0, m.breite - 1, m.tiefe - 1), z0, z1, s.farbe));
          const front = (u0: number, zA: number, u1: number, zB: number) =>
            f.push({ p: [[...ort(r, m.wand, u0, m.tiefe - 0.9), zA], [...ort(r, m.wand, u1, m.tiefe - 0.9), zB]], farbe: "none", linie: ton(s.farbe, 0.6), staerke: 0.9, offen: true });
          front(m.von + 0.5, (z0 + z1) / 2, m.von + m.breite - 0.5, (z0 + z1) / 2);
          if (s.spalten === 2) front(m.von + m.breite / 2, z0, m.von + m.breite / 2, z1);
        } else {
          for (const u of m.becken) f.push(...koerper(anWand(m.wand, m.von + u - 2, 10, 4, 4, 1.9), 48, 70, CHROM));
        }
        f.push(...koerper(grund, 85 - dicke, 85, KERAMIK));
        for (const u of m.becken) {
          const rx = m.breite > 100 && m.becken.length > 1 ? 23 : 24;
          const ry = m.tiefe * 0.31;
          const schale = (k: number): P2[] => kreis(m.von + u, m.tiefe * 0.58, rx * k, ry * k).map(([a, c]) => ort(r, m.wand, a, c));
          f.push({ p: mitZ(schale(1), 85), farbe: "#d9dedd", linie: "#c9d0cf", staerke: 0.5 });
          f.push({ p: mitZ(schale(0.8), 84), farbe: "#e9edec" });
          f.push(...koerper(anWand(m.wand, m.von + u - 2, m.tiefe * 0.1, 4, 4, 1.9), 85, 105, CHROM));
          f.push(...koerper(anWand(m.wand, m.von + u - 1.5, m.tiefe * 0.1, 3, 17), 100, 103, CHROM, "#d8dddf"));
          plan.push({ p: schale(1), farbe: "#ffffff", linie: "#8d857a" });
        }
        plan.splice(plan.length - m.becken.length, 0, { p: grund, farbe: m.schrank?.farbe ?? "#ffffff" });
        objekt(grund, 30, f);
        schatten.push(mitZ(grund, 0));
        bewegung.push(anWand(m.wand, m.von, m.tiefe, m.breite, m.frei ?? 75));
        break;
      }
      case "spiegel": {
        const z0 = 112;
        const z1 = 192;
        wandbild.push({ p: bildAnWand(m.wand, m.von - 4, m.von + m.breite + 4, z0 - 4, z1 + 4, 0), farbe: "#fff6df", deckkraft: 0.75 });
        wandbild.push({ p: bildAnWand(m.wand, m.von, m.von + m.breite, z0, z1, 3), farbe: "#d5e0e3", linie: "#fffdf6", staerke: 2 });
        wandbild.push({ p: [[...ort(r, m.wand, m.von + m.breite * 0.2, 3), z0 + 4], [...ort(r, m.wand, m.von + m.breite * 0.42, 3), z0 + 4], [...ort(r, m.wand, m.von + m.breite * 0.8, 3), z1 - 4], [...ort(r, m.wand, m.von + m.breite * 0.58, 3), z1 - 4]], farbe: "#ffffff", deckkraft: 0.35 });
        break;
      }
      case "wc": {
        const [a, b] = m.vorwand;
        const vor = anWand(m.wand, a, 0, b - a, 12);
        const umriss = (k: number, zurueck = 0): P2[] => {
          const h = (m.breite / 2) * k;
          const gerade = 12 + m.tiefe * 0.45;
          const spitze = m.tiefe * 0.55 * k - zurueck;
          const bogen = Array.from({ length: 13 }, (_, i): P2 => {
            const w = (i / 12) * Math.PI;
            return [m.mitte + h * Math.cos(w), gerade + spitze * Math.sin(w)];
          });
          return ([[m.mitte + h, 12], ...bogen, [m.mitte - h, 12]] as P2[]).map(([u, v]) => ort(r, m.wand, u, v));
        };
        const platte: P3[] = bildAnWand(m.wand, m.mitte - 9, m.mitte + 9, 97, 109, 12.2);
        const f = [
          ...koerper(vor, 0, 118, r.sockel, ton(r.sockel, 1.04)),
          { p: platte, farbe: "#cdd3d5", linie: "#8f979a", staerke: 0.6 },
          { p: kreis(0, 0, 3.6).map(([c, d]): P3 => [...ort(r, m.wand, m.mitte + c, 12.4), 103 + d]), farbe: "#e6eaeb", linie: "#8f979a", staerke: 0.4 },
          ...koerper(umriss(0.78, 3), 9, 28, KERAMIK),
          ...koerper(umriss(1), 28, 40, KERAMIK),
          ...koerper(umriss(0.97), 40, 43, "#f1f2f0", "#fdfdfc"),
        ];
        plan.push({ p: vor, farbe: "#cfc6b8" }, { p: umriss(1), farbe: "#ffffff" });
        objekt(umriss(1), 0, f);
        schatten.push(mitZ(umriss(1), 0));
        bewegung.push(anWand(m.wand, m.mitte - 30, 12 + m.tiefe, 60, 75));
        break;
      }
      case "wanne": {
        const g = rechteck(m.x, m.y, m.b, m.t);
        const rand = rechteck(m.x + 1, m.y + 1, m.b - 2, m.t - 2, 4);
        const innen = (i: number) => rechteck(m.x + i, m.y + i, m.b - 2 * i, m.t - 2 * i, Math.min(22, (m.t - 2 * i) / 2.4));
        const f = [
          ...koerper(g, 0, 54, r.sockel),
          ...koerper(rand, 54, 57, KERAMIK),
          { p: mitZ(innen(8), 57), farbe: "#cfd8d8", linie: "#bcc6c6", staerke: 0.5 },
          { p: mitZ(innen(13), 51), farbe: "#e6ecec" },
          { p: mitZ(innen(20), 45), farbe: "#f2f5f5" },
          { p: mitZ(kreis(m.x + m.b / 2, m.y + m.t / 2, 3), 45), farbe: CHROM },
        ];
        plan.push({ p: g, farbe: "#e9e4db" }, { p: innen(6), farbe: "#ffffff", linie: "#8d857a" });
        objekt(g, 0, f);
        schatten.push(mitZ(g, 0));
        break;
      }
      case "ablage": {
        const g = rechteck(m.x, m.y, m.b, m.t);
        plan.push({ p: g, farbe: "#cfc6b8" });
        objekt(g, 0, koerper(g, 0, m.hoehe, r.sockel, ton(r.sockel, 1.04)));
        schatten.push(mitZ(g, 0));
        break;
      }
      case "duschwanne": {
        const g = rechteck(m.x, m.y, m.b, m.t);
        const ablauf = mitZ(rechteck(m.x + m.b / 2 - 7, m.y + 18, 14, 14, 2), 3.1);
        plan.push({ p: g, farbe: "#eef3f3" }, { p: kreis(m.x + m.b / 2, m.y + 25, 6), farbe: "#ffffff", linie: "#8d857a" });
        objekt(g, 0, [...koerper(g, 0, 3, "#f4f5f3"), { p: mitZ(rechteck(m.x + 3, m.y + 3, m.b - 6, m.t - 6), 3.05), farbe: "#eceeec" }, { p: ablauf, farbe: "#fafbfa", linie: "#c5cac9", staerke: 0.5 }], m.y + 1);
        break;
      }
      case "duschflaeche": {
        const g = rechteck(m.x, m.y, m.b, m.t);
        const f: Flaeche[] = [{ p: mitZ(g, 0), farbe: ton(r.boden, 0.95) }];
        for (let x = m.x + 10; x < m.x + m.b; x += 10) f.push({ p: [[x, m.y, 0], [x, m.y + m.t, 0]], farbe: "none", linie: FUGE, staerke: 0.4, deckkraft: 0.3, offen: true });
        for (let y = m.y + 10; y < m.y + m.t; y += 10) f.push({ p: [[m.x, y, 0], [m.x + m.b, y, 0]], farbe: "none", linie: FUGE, staerke: 0.4, deckkraft: 0.3, offen: true });
        f.push({ p: mitZ(rechteck(m.x, m.y + 6, m.b, 5), 0), farbe: "#c3c9ca", linie: "#8f979a", staerke: 0.5 });
        plan.push({ p: g, farbe: "#e3ebeb" }, { p: rechteck(m.x, m.y + 5, m.b, 5), farbe: "#b9c0c3" });
        objekt(g, 0, f, m.y + 1);
        break;
      }
      case "glas": {
        const [a, b] = [m.von, m.bis];
        const q: P3[] = [[...a, m.unten], [...b, m.unten], [...b, m.oben], [...a, m.oben]];
        const f: Flaeche[] = [
          { p: q, farbe: "#cfe3e4", deckkraft: 0.26 },
          { p: q, farbe: "none", linie: "#8fa3a6", staerke: 1.3 },
        ];
        if (m.tuer) {
          const h: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          f.push({ p: [[...h, m.unten], [...h, m.oben]], farbe: "none", linie: "#8fa3a6", staerke: 1, offen: true });
        }
        plan.push({ p: [a, b], farbe: "none", linie: "#3f8f97", staerke: 2.4, offen: true });
        objekt([a, b], 4, f);
        break;
      }
      case "duschsystem": {
        const stab = anWand(m.wand, m.u - 1, 6, 2, 2);
        const kopf = kreis(m.u, 38, 15.5).map(([a, c]) => ort(r, m.wand, a, c));
        const hand = kreis(m.u + 9, 13, 6.5).map(([a, c]) => ort(r, m.wand, a, c));
        const f = [
          ...koerper(anWand(m.wand, m.u - 14, 2, 28, 6), 106, 111, "#dfe4e5"),
          ...koerper(stab, 111, 207, CHROM),
          { p: [[...ort(r, m.wand, m.u + 10, 5), 106], [...ort(r, m.wand, m.u + 15, 8), 82], [...ort(r, m.wand, m.u + 12, 9), 96], [...ort(r, m.wand, m.u + 9, 10), 158]] as P3[], farbe: "none", linie: "#a5adb0", staerke: 1, offen: true },
          ...koerper(hand, 160, 163, CHROM),
          ...koerper(anWand(m.wand, m.u - 1, 6, 2, 32), 205, 207, CHROM),
          ...koerper(kopf, 201, 203, "#ccd2d4"),
        ];
        plan.push({ p: kopf, farbe: "none", linie: "#8d857a" });
        objekt(kopf, 100, f);
        break;
      }
      case "wannenarmatur": {
        const g = anWand(m.wand, m.u - 14, 2, 28, 6);
        objekt(g, 70, [...koerper(g, 74, 79, "#dfe4e5"), ...koerper(anWand(m.wand, m.u - 2, 8, 4, 10), 73, 76, CHROM)], Math.max(...g.map((p) => p[1])) + 90);
        plan.push({ p: g, farbe: "#b9c0c3" });
        break;
      }
      case "brausestange": {
        const hand = kreis(m.u, 14, 6.5).map(([a, c]) => ort(r, m.wand, a, c));
        objekt(hand, 80, [...koerper(anWand(m.wand, m.u - 1, 5, 2, 2), 92, 187, CHROM), ...koerper(hand, 168, 171, CHROM)]);
        break;
      }
      case "schrank": {
        const g = anWand(m.wand, m.von, 0, m.breite, m.tiefe);
        const z1 = m.unten + m.hoehe;
        const f = koerper(g, m.unten, z1, m.farbe);
        for (const z of [m.unten + 20, m.unten + 40]) f.push({ p: [[...ort(r, m.wand, m.von, m.tiefe + 0.1), z], [...ort(r, m.wand, m.von + m.breite, m.tiefe + 0.1), z]], farbe: "none", linie: ton(m.farbe, 0.6), staerke: 0.9, offen: true });
        plan.push({ p: g, farbe: m.farbe });
        objekt(g, m.unten, f);
        schatten.push(mitZ(g, 0));
        break;
      }
      case "halter": {
        const tuch = anWand(m.wand, m.von + 12, 4, 36, 4);
        objekt(anWand(m.wand, m.von, 0, 60, 8), 60, [...koerper(anWand(m.wand, m.von, 4, 60, 2), 124, 126, CHROM), ...koerper(tuch, 66, 127, r.textil)]);
        plan.push({ p: anWand(m.wand, m.von, 0, 60, 6), farbe: r.textil });
        break;
      }
      case "nische":
        wandbild.push({ p: bildAnWand(m.wand, m.von, m.von + m.breite, m.unten, m.unten + m.hoehe, 0), farbe: "#f7dfae", linie: "#d9c9a4", staerke: 0.8 });
        wandbild.push({ p: bildAnWand(m.wand, m.von + 2, m.von + m.breite - 2, m.unten + 1, m.unten + m.hoehe * 0.55, 0), farbe: "#fbedcf" });
        break;
      case "platten":
        wandbild.unshift({ p: bildAnWand(m.wand, m.von, m.bis, 0, WANDHOEHE, 0), farbe: m.farbe, linie: ton(m.farbe, 0.85), staerke: 0.7 });
        break;
    }
  }
  objekte.sort((a, b) => a.vorn - b.vorn || b.mitte - a.mitte || a.unten - b.unten);

  /* Bildausschnitt: alle Ecken der Raumhülle plus Rand */
  const ecken = [...huelle, ...schnitt].flatMap((f) => f.p.map(projiziere));
  const x0 = Math.min(...ecken.map((p) => p[0])) - 6;
  const x1 = Math.max(...ecken.map((p) => p[0])) + 6;
  const y0 = Math.min(...ecken.map((p) => p[1])) - 6;
  const y1 = Math.max(...ecken.map((p) => p[1])) + 6;

  return {
    huelle,
    fugen,
    wandbild,
    licht,
    schatten,
    flaechen: objekte.flatMap((o) => o.flaechen),
    schnitt,
    plan,
    bewegung,
    projiziere,
    rahmen: { x: x0, y: y0, b: x1 - x0, h: y1 - y0 },
  };
}

export type Zeichnung = ReturnType<typeof zeichne>;
