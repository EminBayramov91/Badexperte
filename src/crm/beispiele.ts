import "server-only";

import { randomUUID } from "node:crypto";

import { tagInBerlin, tagPlus } from "@/crm/datum";
import type { Datenbank } from "@/crm/db";
import { MARKE } from "@/crm/marke";

/* Erfundene Anfragen, nur für diesen Rechner. Die Telefonnummern stammen aus
   den Bereichen, die die Bundesnetzagentur für Filme frei hält, die Adressen
   enden auf example.org. Niemand wird versehentlich angerufen. */

interface Beispiel {
  vorStunden: number;
  betreff: string;
  name: string;
  telefon: string;
  email: string;
  nachricht?: string;
  quelle: string;
  angaben: [string, string][];
  status?: string;
  rueckrufIn?: number;
  notizen?: string[];
}

const BEISPIELE: Beispiel[] = [
  {
    vorStunden: 4,
    betreff: "Bad Sofia",
    name: "Jonas Muster",
    telefon: "0171 39200 14",
    email: "",
    quelle: "badexperte.vercel.app",
    angaben: [
      ["Postleitzahl", "63067"],
      ["Wunschbad", "Bad Sofia"],
      ["Favoriten", "Sofia, Emma"],
    ],
  },
  {
    vorStunden: 74,
    betreff: "Bad Isabella",
    name: "Nora Vorlage",
    telefon: "069 90009 418",
    email: "",
    quelle: "badexperte.vercel.app",
    angaben: [
      ["Postleitzahl", "60316"],
      ["Wunschbad", "Bad Isabella"],
    ],
    status: "kontakt",
    rueckrufIn: 0,
    notizen: ["Fragt nach einer größeren Wanne. Maße kommen per Telefon."],
  },
  {
    vorStunden: 410,
    betreff: "Wunschbad offen",
    name: "Ole Fiktiv",
    telefon: "0171 39200 82",
    email: "",
    quelle: "badexperte.vercel.app",
    angaben: [["Postleitzahl", "34117"]],
    status: "absage",
    notizen: ["Wohnt in Kassel, zu weit entfernt."],
  },
];

export async function legeBeispieleAn(d: Datenbank) {
  for (const b of BEISPIELE) {
    const id = randomUUID();
    const zeit = new Date(Date.now() - b.vorStunden * 3_600_000);
    await d.frage(
      `insert into anfragen (id, schluessel, marke, eingegangen, betreff, name, telefon, email, nachricht, quelle, angaben, test, status, rueckruf)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, true, $12, $13::date)`,
      [
        id,
        `beispiel:${id}`,
        MARKE.id,
        zeit,
        b.betreff,
        b.name,
        b.telefon,
        b.email,
        b.nachricht ?? "",
        b.quelle,
        JSON.stringify(b.angaben),
        b.status ?? "neu",
        b.rueckrufIn === undefined ? null : tagPlus(tagInBerlin(), b.rueckrufIn),
      ],
    );
    for (const [i, text] of (b.notizen ?? []).entries()) {
      await d.frage("insert into verlauf (anfrage, zeit, art, text) values ($1, $2, 'notiz', $3)", [id, new Date(zeit.getTime() + (i + 1) * 1_800_000), text]);
    }
  }
}
