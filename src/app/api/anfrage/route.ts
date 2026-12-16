import { AUSSTATTUNG_HINWEIS, PREISSTAND, RAUMGROESSEN, RAUM_OFFEN, WUENSCHE, enthalten, euro, flaeche, kollektion, menge, modell, preis, raummass, stueckliste } from "@/lib/katalog";
import { anCrm } from "@/lib/crm";
import { versende } from "@/lib/mail";

/* ---------------------------------------------------------------------------
   Anfrage annehmen: serverseitig prüfen, dann verschicken.

   Modell, Preis und Preisstand kommen aus dem Katalog, nicht vom Browser.
   Dieselbe Vorgangsnummer wird innerhalb einer Stunde nur einmal verschickt.
   Erfolg erst, wenn die E-Mail verschickt ist oder die Anfrage im CRM liegt.
--------------------------------------------------------------------------- */

const TELEFON = "06074 960620";
const zuletzt = new Map<string, number>();

const text = (w: unknown, max: number) => (typeof w === "string" ? w.trim().slice(0, max) : "");
const objekt = (w: unknown) => (typeof w === "object" && w && !Array.isArray(w) ? w : {}) as Record<string, unknown>;
const liste = (w: unknown) => (Array.isArray(w) ? w.filter((x): x is string => typeof x === "string").slice(0, 20) : []);
const maskiere = (s: string) => s.replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z] ?? z);

export async function POST(anfrage: Request) {
  let daten: Record<string, unknown>;
  try {
    daten = objekt(await anfrage.json());
  } catch {
    return Response.json({ ok: false, meldung: "Die Anfrage war unvollständig. Bitte versuch es erneut." }, { status: 400 });
  }

  const name = text(daten.name, 80);
  const plz = text(daten.plz, 5);
  const telefon = text(daten.telefon, 40);
  const vorgang = text(daten.vorgang, 60);

  const fehler: Record<string, string> = {};
  if (!name) fehler.name = "Bitte trag deinen Namen ein.";
  if (!/^\d{5}$/.test(plz)) fehler.plz = "Bitte gib deine fünfstellige Postleitzahl an.";
  if (!/^[+()/\d\s.-]{6,}$/.test(telefon) || telefon.replace(/\D/g, "").length < 6) {
    fehler.telefon = "Bitte gib eine Telefonnummer an, unter der wir dich erreichen.";
  }
  if (daten.einwilligung !== true) fehler.datenschutz = "Bitte bestätige die Datenschutzhinweise.";
  if (Object.keys(fehler).length) return Response.json({ ok: false, fehler }, { status: 422 });

  /* Fangfeld gefüllt: still annehmen. Sehr schnell ausgefüllt: um erneutes
     Senden bitten, damit keine echte Anfrage unbemerkt verloren geht. */
  if (text(daten.fangfeld, 200)) return Response.json({ ok: true });
  const begonnen = typeof daten.begonnen === "number" ? daten.begonnen : 0;
  if (begonnen && Date.now() - begonnen < 3000) {
    return Response.json({ ok: false, meldung: "Das ging sehr schnell. Bitte tippe noch einmal auf „Mein Wunschbad anfragen“." }, { status: 429 });
  }

  const vorher = vorgang && zuletzt.get(vorgang);
  if (vorher && Date.now() - vorher < 3_600_000) return Response.json({ ok: true });

  const p = objekt(daten.projekt);
  const b = objekt(p.beratung);
  const m = modell(text(p.modell, 40));
  const raum = text(p.raum, 40);
  const namen = (w: unknown) =>
    liste(w)
      .map((s) => modell(s)?.name)
      .filter(Boolean)
      .join(", ");

  const zeilen = (
    [
      ["Name", name],
      ["Telefon", telefon],
      ["Postleitzahl", plz],
      ["Wunschbad", m ? `Bad ${m.name} (${m.id}, ${kollektion(m.klasse).name} ${m.klasse})` : "Noch unentschieden"],
      ["Beispielpreis", m ? `${euro(preis(m))}, ${AUSSTATTUNG_HINWEIS}. Preisstand: ${PREISSTAND}` : ""],
      ["Musterraum", m ? `${raummass(m)}, ${flaeche(m)}` : ""],
      ["Raumgröße", raum === RAUM_OFFEN || RAUMGROESSEN.some((r) => r.label === raum) ? raum : ""],
      [
        "Sonderwünsche",
        liste(p.upgrades)
          .filter((u) => WUENSCHE.some((x) => x.label === u) && !enthalten(m, u))
          .join(", "),
      ],
      ["Favoriten", namen(p.favoriten)],
      ["Verglichen", namen(p.vergleich)],
      [
        "Aus der Beratung",
        [text(b.stil, 40), text(b.raum, 40), text(b.art, 40), text(b.stauraum, 40) && `Stauraum: ${text(b.stauraum, 40)}`, typeof b.budget === "number" && `Ausstattung bis ${euro(b.budget)}`]
          .filter(Boolean)
          .join(" · "),
      ],
      [
        "Stückliste",
        m
          ? stueckliste(m)
              .map((z) => `${z.nr}. ${z.name}${z.kbn ? ` (KBN ${z.kbn})` : ""}, ${menge(z)}${z.extra ? ` – ${z.extra}` : ""}`)
              .join("; ")
          : "",
      ],
      ["Quelle", text(daten.quelle, 200)],
      ["Vorgangsnummer", vorgang],
    ] as [string, string][]
  ).filter(([, w]) => w);

  const live = process.env.ANFRAGE_LIVE === "1";
  const wunsch = m ? `Bad ${m.name}` : "Wunschbad offen";
  /* Beide Wege zugleich. Angekommen ist die Anfrage, wenn einer klappt. */
  const [ergebnis, imCrm] = await Promise.all([
    versende({
      betreff: `${live ? "" : "TESTANFRAGE – "}BADEXPERTE: ${wunsch} – ${name}`,
      text: zeilen.map(([k, w]) => `${k}: ${w}`).join("\n"),
      html: `<h2 style="font-family:Arial">BADEXPERTE – Wunschbad-Anfrage</h2><table style="font-family:Arial;border-collapse:collapse">${zeilen
        .map(([k, w]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${maskiere(k)}</td><td style="padding:4px 0"><b>${maskiere(w)}</b></td></tr>`)
        .join("")}</table>`,
    }),
    anCrm({
      vorgang,
      betreff: wunsch,
      name,
      telefon,
      quelle: text(daten.quelle, 200),
      angaben: zeilen.filter(([k]) => k !== "Quelle" && k !== "Vorgangsnummer"),
      test: !live,
    }),
  ]);

  if (!ergebnis.zugestellt) console.error(`Anfrage nicht zugestellt: ${ergebnis.grund}`);
  if (!ergebnis.zugestellt && !imCrm) {
    return Response.json(
      { ok: false, meldung: `Deine Anfrage konnte nicht gesendet werden. Versuch es bitte erneut oder ruf uns an: ${TELEFON}.` },
      { status: 502 },
    );
  }

  if (vorgang) zuletzt.set(vorgang, Date.now());
  return Response.json({ ok: true });
}
