/* Ein Feld für beides: Telefonnummer oder E-Mail. Browser und Server prüfen
   mit derselben Regel, sonst lehnt der eine ab, was der andere annimmt. */

const EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[a-zA-Z]{2,}$/;

export function pruefeKontakt(wert: string): { telefon: string; email: string } {
  const w = wert.trim();
  if (EMAIL.test(w)) return { telefon: "", email: w };
  const ziffern = w.replace(/\D/g, "").length;
  return { telefon: /^[+()/\d\s.-]+$/.test(w) && ziffern >= 6 && ziffern <= 15 ? w : "", email: "" };
}

/* --- aus einem getippten Satz ---------------------------------------------- */

const EMAIL_IM_TEXT = /[^\s@,;]+@[^\s@,;]+\.[a-zA-Z]{2,}/;
/* beginnt mit 0 oder +, damit „15.000 €“ oder eine Postleitzahl keine Nummer ist */
const TELEFON_IM_TEXT = /(?:\+|\b0)\d(?:[\d\s/().-]{4,18})\d/;

export function kontaktAus(text: string): { erreichbar?: string; plz?: string } {
  const email = EMAIL_IM_TEXT.exec(text)?.[0].replace(/\.$/, "");
  const telefon = TELEFON_IM_TEXT.exec(email ? text.replace(email, " ") : text)?.[0].trim();
  const erreichbar = email ?? telefon;
  const plz = /(?:^|\D)(\d{5})(?!\d|\s*(?:€|euro))/i.exec(erreichbar ? text.replace(erreichbar, " ") : text)?.[1];
  /* „10000“ ohne weiteres Wort ist eher ein Budget als ein Ort */
  return { ...(erreichbar ? { erreichbar } : {}), ...(plz && !plz.endsWith("000") ? { plz } : {}) };
}
