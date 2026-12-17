"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { ANGABEN, ARBEITEN, enthalten, wunsch } from "@/lib/auswahl";
import { FRAGEN, SCHNELLWUENSCHE, abweichung, naechste, verstehe, vorschlaege, type FrageId } from "@/lib/gespraech";
import { DATENSCHUTZ, TELEFON, TELEFON_LINK, TERMIN } from "@/lib/inhalt";
import { AUSSTATTUNG_HINWEIS, KOLLEKTIONEN, MODELLE, PREIS_FUSSNOTE, RAUMGROESSEN, RAUM_OFFEN, euro, freigegeben, groesse, modell, preis, type Bild } from "@/lib/katalog";
import { kontaktAus, pruefeKontakt } from "@/lib/kontakt";
import { arbeit, kontaktiere, merke, raumIst, setze, upgrade, useProjekt } from "@/lib/projekt";

import { Badbild, FELD, Foto, KNOPF, Kreuz } from "./Teile";

/* ---------------------------------------------------------------------------
   Das eine Projektfenster der Website.

   „live“: links das Gespräch mit dem passenden Badbild, rechts die
   Projekttafel. „termin“: nur die Tafel. Beide lesen und schreiben
   denselben Stand, deshalb gibt es kein zweites Formular und keine Frage
   doppelt. Das Fenster bleibt eingehängt: Gespräch und Eingaben sind nach
   dem Schließen noch da.

   „Danke“ steht erst da, wenn der Server den Empfang bestätigt hat.
--------------------------------------------------------------------------- */

const HELLER_FOKUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white";
const ANTWORT = `min-h-11 rounded-knopf bg-white px-3.5 py-2 text-left font-semibold leading-tight text-anthrazit transition-colors hover:bg-buehne aria-pressed:bg-lime ${HELLER_FOKUS}`;
const ENTFERNEN = "inline-flex min-h-11 items-center gap-2 rounded-knopf bg-buehne px-3 text-left text-sm font-semibold hover:bg-linie focus-visible:outline-3 focus-visible:outline-anthrazit";

interface Zeile {
  von: "berater" | "du";
  text: string;
}

/* ---------------- Gespräch ---------------- */

function Gespraech({ zurTafel }: { zurTafel: () => void }) {
  const p = useProjekt();
  const [verlauf, setVerlauf] = useState<Zeile[]>([]);
  const [ausgelassen, setAusgelassen] = useState<FrageId[]>([]);
  const [eingabe, setEingabe] = useState("");
  const [thema, setThema] = useState<{ bild: Bild; titel: string } | null>(null);
  const strecke = useRef<HTMLDivElement>(null);

  const id = naechste(p, ausgelassen);
  const passend = vorschlaege(p.beratung, p.upgrades);
  const m = modell(p.modell);
  const imBild = m ?? (p.beratung.raum || p.beratung.art || p.beratung.stil ? passend[0] : MODELLE[2]);
  const frage = id ? FRAGEN[id].frage : "Vielen Dank für das Gespräch! Bitte überprüfe deine Wünsche und Kontaktdaten. Du kannst alles noch ändern.";
  const begonnen = verlauf.length > 0;

  useEffect(() => {
    const s = strecke.current;
    if (s) s.scrollTop = s.scrollHeight;
  }, [verlauf, id]);

  const schreibe = (...neu: Zeile[]) => setVerlauf((v) => [...v, ...neu]);

  const antworte = (f: FrageId, wert: string, label: string) => {
    schreibe({ von: "berater", text: frage }, { von: "du", text: label });
    setThema(null);
    if (f === "raum") raumIst(wert);
    else if (f === "art" || f === "stil") setze((x) => ({ beratung: { ...x.beratung, [f]: wert } }));
    else if (f === "wuensche") setze((x) => ({ beratung: { ...x.beratung, wuensche: wert } }));
    else if (f === "bad") {
      if (wert) setze({ modell: wert });
      else setAusgelassen((a) => [...a, "bad"]);
    }
  };

  const senden = (e: React.FormEvent) => {
    e.preventDefault();
    const text = eingabe.trim();
    if (!text) return;
    /* „weiß ich nicht“, „egal“ lässt die laufende Auswahlfrage offen */
    if ((id === "raum" || id === "art" || id === "stil") && /^(?:(?:ich )?wei(?:ß|ss)|keine ahnung|egal)/i.test(text) && !/[\d]|wei(?:ß|ss)e/i.test(text)) {
      const offen = FRAGEN[id].antworten.at(-1)!;
      antworte(id, offen.wert, text);
      return setEingabe("");
    }
    let v = verstehe(text);
    /* Auf die Frage nach dem Namen reicht die blanke Antwort; „Sofia Steinmann“ wählt dann weder Bad noch Stil */
    if (id === "name" && !v.kontakt.name && !v.antwort && !v.wuensche.length && !/[\d@?,]|\b(?:nicht|nein|kein)/i.test(text) && text.split(/\s+/).length <= 4) {
      const n = text.replace(/^ich bin\s+/i, "");
      v = { beratung: {}, wuensche: [], kontakt: { name: n }, worte: [n] };
    }
    const { name, plz, erreichbar } = { ...kontaktAus(text), ...v.kontakt };
    if (name || plz || erreichbar) kontaktiere({ ...(name ? { name } : {}), ...(plz ? { plz } : {}), ...(erreichbar ? { erreichbar } : {}) });
    if (Object.keys(v.beratung).length) setze((x) => ({ ...(v.beratung.raum ? { raum: v.beratung.raum } : {}), beratung: { ...x.beratung, ...v.beratung } }));
    if (v.wuensche.length) merke(v.wuensche);
    if (v.modell) setze({ modell: v.modell });
    if (v.bild) setThema({ bild: v.bild, titel: "Beispielbild" });
    else if (v.modell || Object.keys(v.beratung).length) setThema(null);

    const notiert = [...new Set([name, ...v.worte])].filter(Boolean).join(", ");
    const gemerkt = notiert || plz || erreichbar ? `Notiert: ${notiert || [plz, erreichbar].filter(Boolean).join(", ")}.` : "";
    const hilfe =
      id === "plz" ? "Das habe ich nicht erkannt. Die Postleitzahl hat fünf Ziffern." : id === "erreichbar" ? "Das habe ich nicht erkannt. Schreib eine Telefonnummer oder eine E-Mail-Adresse." : "Das kann ich nicht zuordnen. Schreib zum Beispiel: „6 m², Badewanne, bis 15.000 €“. Alles andere klären wir beim Vor-Ort-Termin.";
    schreibe({ von: "berater", text: frage }, { von: "du", text }, { von: "berater", text: [v.antwort, gemerkt].filter(Boolean).join(" ") || hilfe });
    setEingabe("");
  };

  return (
    <div className="flex min-h-0 flex-col bg-anthrazit text-white">
      <figure className="relative h-32 shrink-0 sm:h-48 lg:h-[34%]">
        {thema ? <Foto bild={thema.bild} sizes="(min-width: 1024px) 620px, 100vw" /> : <Badbild m={imBild} sizes="(min-width: 1024px) 620px, 100vw" />}
        <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded bg-white px-2.5 py-1.5 text-[0.8rem] leading-snug text-anthrazit">
          {thema ? (
            thema.titel
          ) : (
            <>
              <strong>Bad {imBild.name}</strong> · Visualisierung · {euro(preis(imBild))} Beispielpreis. {AUSSTATTUNG_HINWEIS}
            </>
          )}
        </figcaption>
      </figure>

      <div className="min-h-[15rem] flex-1 space-y-2.5 overflow-y-auto overscroll-contain p-4 max-lg:max-h-[46dvh] sm:p-5" ref={strecke} tabIndex={0} aria-label="Gesprächsverlauf" role="log">
        {!begonnen && <p className="text-white/85">Erzähl mir von deinem Wunschbad. Tippe eine Antwort an oder schreib einfach los.</p>}
        {verlauf.map((z, i) => (
          <p className={`w-fit max-w-[88%] rounded-foto px-3.5 py-2 ${z.von === "du" ? "ml-auto bg-white text-anthrazit" : "bg-anthrazit-tief"}`} key={i}>
            <span className="sr-only">{z.von === "du" ? "Du: " : "Berater: "}</span>
            {z.text}
          </p>
        ))}
        <div className="ein" key={id ?? "fertig"}>
          <p className="w-fit max-w-[88%] rounded-foto bg-anthrazit-tief px-3.5 py-2">{frage}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {id &&
              FRAGEN[id].antworten.map((a) => (
                <button className={ANTWORT} key={a.wert} onClick={() => antworte(id, a.wert, a.label)} type="button">
                  {a.label}
                </button>
              ))}
            {id === "wuensche" && (
              <>
                {SCHNELLWUENSCHE.filter((w) => !enthalten(m, w)).map((w) => (
                  <button
                    aria-pressed={p.upgrades.includes(w)}
                    className={ANTWORT}
                    key={w}
                    onClick={() => {
                      if (!p.upgrades.includes(w)) setThema({ bild: wunsch(w)!.bild, titel: `Beispielbild: ${w}` });
                      upgrade(w);
                    }}
                    type="button"
                  >
                    {w}
                  </button>
                ))}
                <button className={`${KNOPF} min-h-11`} onClick={() => antworte("wuensche", "ja", p.upgrades.length ? p.upgrades.join(", ") : "Nichts weiter")} type="button">
                  {p.upgrades.length ? "Weiter" : "Nichts weiter"}
                </button>
              </>
            )}
            {id === "bad" && (
              <>
                {passend.map((x) => {
                  const ab = abweichung(x, p.beratung);
                  return (
                    <button className={`flex w-full items-stretch overflow-hidden rounded-foto bg-white text-left text-anthrazit hover:bg-buehne ${HELLER_FOKUS}`} key={x.slug} onClick={() => antworte("bad", x.slug, `Bad ${x.name}`)} type="button">
                      <span className="relative block w-24 shrink-0">
                        <Badbild m={x} sizes="100px" />
                      </span>
                      <span className="min-w-0 flex-1 px-3 py-2">
                        <span className="block font-bold">
                          Bad {x.name}, {groesse(x)}
                        </span>
                        <span className="block text-sm leading-snug">
                          {x.art}. {euro(preis(x))} Beispielpreis. {AUSSTATTUNG_HINWEIS}
                          {ab && <strong className="block font-semibold">Weicht ab: {ab}</strong>}
                        </span>
                      </span>
                    </button>
                  );
                })}
                <button className={ANTWORT} onClick={() => antworte("bad", "", "Noch unentschieden")} type="button">
                  Noch unentschieden
                </button>
              </>
            )}
            {(id === "name" || id === "plz" || id === "erreichbar") && (
              <button
                className={`min-h-11 px-1 text-sm font-semibold underline underline-offset-4 ${HELLER_FOKUS}`}
                onClick={() => {
                  setAusgelassen((a) => [...a, "name", "plz", "erreichbar"]);
                  zurTafel();
                }}
                type="button"
              >
                Lieber in der Projekttafel eintragen
              </button>
            )}
            {!id && (
              <button className={`${KNOPF} lg:hidden`} onClick={zurTafel} type="button">
                Projekttafel prüfen
              </button>
            )}
          </div>
        </div>
      </div>

      <form className="shrink-0 border-t border-white/20 p-4 sm:px-5" onSubmit={senden}>
        <div className="flex gap-2">
          <input
            aria-label="Deine Nachricht"
            autoComplete="off"
            className="min-h-12 min-w-0 flex-1 rounded-knopf bg-white px-3.5 text-anthrazit placeholder:text-leise focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
            maxLength={300}
            onChange={(e) => setEingabe(e.target.value)}
            placeholder={id === "name" ? "Dein Name" : id === "plz" ? "60316" : id === "erreichbar" ? "Telefon oder E-Mail" : "6 m², Badewanne"}
            value={eingabe}
          />
          <button className={KNOPF} type="submit">
            Senden
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- Projekttafel ---------------- */

type Feld = "name" | "erreichbar" | "plz" | "datenschutz";
type Fehler = Partial<Record<Feld, string>>;

function Posten({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <div className="border-t border-linie py-3">
      <p className="text-sm font-semibold text-leise">{titel}</p>
      {children}
    </div>
  );
}

function Tafel({ zu, live, begonnen }: { zu: () => void; live: boolean; begonnen: number }) {
  const p = useProjekt();
  const m = modell(p.modell);
  /* was das gewählte Bad schon hat, ist kein Wunsch mehr */
  const wuensche = p.upgrades.filter((u) => !enthalten(m, u));
  const angaben = ARBEITEN.filter((a) => p.angaben[a.id]);
  const [haken, setHaken] = useState(false);
  const [fehler, setFehler] = useState<Fehler>({});
  const [meldung, setMeldung] = useState("");
  const [status, setStatus] = useState<"offen" | "sendet" | "fertig">("offen");
  const vorgang = useRef("");
  const form = useRef<HTMLFormElement>(null);

  const zeigeFehler = (f: Fehler) => {
    setFehler(f);
    const erstes = (["name", "plz", "erreichbar", "datenschutz"] as const).find((k) => f[k]);
    if (erstes) form.current?.querySelector<HTMLInputElement>(`[name=${erstes}]`)?.focus();
  };

  const senden = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sendet") return;
    const { name, erreichbar, plz } = p.kontakt;
    const f: Fehler = {};
    if (!name.trim()) f.name = "Bitte trag deinen Namen ein.";
    const k = pruefeKontakt(erreichbar);
    if (!k.telefon && !k.email) f.erreichbar = "Bitte gib eine Telefonnummer oder E-Mail-Adresse an, unter der wir dich erreichen.";
    if (!/^\d{5}$/.test(plz.trim())) f.plz = "Bitte gib deine fünfstellige Postleitzahl an.";
    if (!haken) f.datenschutz = "Bitte bestätige deine Angaben und die Datenschutzhinweise.";
    setMeldung("");
    if (Object.keys(f).length) return zeigeFehler(f);
    setFehler({});

    vorgang.current ||= crypto.randomUUID();
    setStatus("sendet");
    try {
      const r = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          erreichbar: erreichbar.trim(),
          plz: plz.trim(),
          einwilligung: true,
          fangfeld: String(new FormData(e.currentTarget).get("webseite") ?? ""),
          begonnen,
          vorgang: vorgang.current,
          quelle: `${window.location.host}${window.location.pathname}, ${live ? "LiveBeratung" : "Vor-Ort-Termin"}`,
          projekt: { modell: p.modell, raum: p.raum, upgrades: wuensche, angaben: p.angaben, favoriten: p.favoriten, vergleich: p.vergleich, beratung: p.beratung },
        }),
      });
      const a = (await r.json()) as { ok: boolean; fehler?: Fehler; meldung?: string };
      if (a.ok) return setStatus("fertig");
      setStatus("offen");
      if (a.fehler) return zeigeFehler(a.fehler);
      setMeldung(a.meldung ?? "Deine Anfrage konnte noch nicht übermittelt werden. Deine Angaben bleiben erhalten. Bitte versuche es erneut.");
    } catch {
      setStatus("offen");
      setMeldung("Deine Anfrage konnte noch nicht übermittelt werden. Deine Angaben bleiben erhalten. Bitte versuche es erneut.");
    }
  };

  if (status === "fertig") {
    return (
      <div className="p-5 sm:p-7" role="status">
        <p className="kopf text-[1.7rem]">Vielen Dank für deine Anfrage!</p>
        <p className="mt-3 text-lg">Wir melden uns persönlich bei dir, um den kostenlosen Vor-Ort-Termin abzustimmen.</p>
        <p className="mt-3">Bis dahin ist nichts verbindlich.</p>
        <button
          className="mt-4 min-h-11 font-semibold underline underline-offset-4"
          onClick={() => {
            vorgang.current = "";
            setHaken(false);
            setStatus("offen");
          }}
          type="button"
        >
          Noch eine Anfrage vorbereiten
        </button>
      </div>
    );
  }

  const feld = (name: Feld) => ({ name, "aria-invalid": !!fehler[name], "aria-describedby": fehler[name] ? `fehler-${name}` : undefined });
  const hinweis = (name: Feld) =>
    fehler[name] && (
      <span className="mt-1 block text-sm font-semibold text-fehler" id={`fehler-${name}`}>
        {fehler[name]}
      </span>
    );

  return (
    <form className="p-4 sm:p-6" noValidate onSubmit={senden} ref={form}>
      <h3 className="kopf text-[1.4rem]">Deine Projekttafel</h3>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Dein Wunschbad
          <select className={`${FELD} mt-1 text-base font-medium`} onChange={(e) => setze({ modell: e.target.value })} value={p.modell}>
            <option value="">Noch unentschieden</option>
            {KOLLEKTIONEN.map((k) => (
              <optgroup key={k.klasse} label={`${k.name}, ${k.groesse}`}>
                {MODELLE.filter((x) => x.klasse === k.klasse).map((x) => (
                  <option key={x.slug} value={x.slug}>
                    Bad {x.name} ({x.art})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Raumgröße
          <select className={`${FELD} mt-1 text-base font-medium`} onChange={(e) => raumIst(e.target.value)} value={p.raum}>
            <option>{RAUM_OFFEN}</option>
            {RAUMGROESSEN.map((r) => (
              <option key={r.label}>{r.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4">
        {m && (
          <Posten titel={`Bad ${m.name}, Ausstattung`}>
            <div className="mt-1 flex gap-3">
              <span className="relative block h-20 w-28 shrink-0 overflow-hidden rounded-[7px]">
                <Badbild m={m} sizes="112px" />
              </span>
              <p className="leading-snug">
                <strong className="kopf text-[1.3rem]">{euro(preis(m))}</strong>
                {!freigegeben(m) && " Beispielpreis"}
                <span className="block text-sm font-semibold">{AUSSTATTUNG_HINWEIS}</span>
                <span className="block text-sm text-leise">{PREIS_FUSSNOTE}</span>
              </p>
            </div>
          </Posten>
        )}
        <Posten titel="Deine Sonderwünsche">
          {wuensche.length > 0 ? (
            <ul className="mt-1.5 flex flex-wrap gap-2">
              {wuensche.map((u) => (
                <li key={u}>
                  <button aria-label={`${u} entfernen`} className={ENTFERNEN} onClick={() => upgrade(u)} type="button">
                    {u} <Kreuz className="h-4 w-4 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>Noch nichts vorgemerkt.</p>
          )}
          <Link className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" href="/#erweiterungen" onClick={zu}>
            Auswahl ändern
          </Link>
        </Posten>
        <Posten titel="Handwerksleistungen">
          <p>Angebot nach dem Vor-Ort-Termin, noch kein Preis.</p>
          {angaben.length > 0 && (
            <ul className="mt-1.5 flex flex-wrap gap-2">
              {angaben.map((a) => (
                <li key={a.id}>
                  <button aria-label={`Angabe zu ${a.titel} entfernen`} className={ENTFERNEN} onClick={() => arbeit(a.id, "")} type="button">
                    <span>
                      {a.titel}: <span className="font-normal">{ANGABEN[p.angaben[a.id]]}</span>
                    </span>
                    <Kreuz className="h-4 w-4 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Posten>
      </div>

      <div className="grid gap-3 border-t border-linie pt-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Dein Name
          <input autoComplete="name" className={`${FELD} mt-1 text-base`} maxLength={80} onChange={(e) => kontaktiere({ name: e.target.value })} required value={p.kontakt.name} {...feld("name")} />
          {hinweis("name")}
        </label>
        <label className="block text-sm font-semibold">
          Postleitzahl
          <input autoComplete="postal-code" className={`${FELD} mt-1 text-base`} inputMode="numeric" maxLength={5} onChange={(e) => kontaktiere({ plz: e.target.value })} required value={p.kontakt.plz} {...feld("plz")} />
          {hinweis("plz")}
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Telefonnummer oder E-Mail
          <input className={`${FELD} mt-1 text-base`} maxLength={120} onChange={(e) => kontaktiere({ erreichbar: e.target.value })} required value={p.kontakt.erreichbar} {...feld("erreichbar")} />
          {hinweis("erreichbar")}
        </label>
      </div>
      <input aria-hidden="true" autoComplete="off" className="absolute -left-[9999px] h-px w-px" name="webseite" tabIndex={-1} />

      <label className="mt-4 flex items-start gap-3 text-[0.95rem]">
        <input checked={haken} className="mt-0.5 h-6 w-6 shrink-0 accent-anthrazit" onChange={(e) => setHaken(e.target.checked)} required type="checkbox" {...feld("datenschutz")} />
        <span>
          Meine Angaben sind korrekt. Ich habe die{" "}
          <a className="font-semibold underline underline-offset-2" href={DATENSCHUTZ} rel="noopener" target="_blank">
            Datenschutzhinweise
          </a>{" "}
          zur Kenntnis genommen.
          {hinweis("datenschutz")}
        </span>
      </label>

      {meldung && (
        <p className="mt-4 rounded-knopf border-2 border-fehler p-3 font-semibold text-fehler" role="alert">
          {meldung}
        </p>
      )}

      <button className={`${KNOPF} mt-4 min-h-14 w-full text-[1.05rem]`} disabled={status === "sendet"} type="submit">
        {status === "sendet" ? "Wird gesendet …" : "Projektanfrage bestätigen & senden"}
      </button>
      <p className="mt-2 text-sm text-leise">
        Kostenlos · Unverbindlich · Persönlich. Lieber anrufen?{" "}
        <a className="font-semibold text-anthrazit underline underline-offset-2" href={TELEFON_LINK}>
          {TELEFON}
        </a>
      </p>
    </form>
  );
}

/* ---------------- Fenster ---------------- */

export function Projektfenster() {
  const { fenster, modell: slug, upgrades } = useProjekt();
  const d = useRef<HTMLDialogElement>(null);
  const tafel = useRef<HTMLDivElement>(null);
  const [begonnen, setBegonnen] = useState(0);
  const live = fenster === "live";
  const zu = () => setze({ fenster: "" });
  const m = modell(slug);
  const titel = live ? "Dein Badexperte Live" : TERMIN;

  useEffect(() => {
    const x = d.current;
    if (!x) return;
    if (fenster && !x.open) {
      x.showModal();
      setBegonnen((b) => b || Date.now());
    }
    if (!fenster && x.open) x.close();
  }, [fenster]);

  const zurTafel = () => {
    tafel.current?.scrollIntoView({ block: "start" });
    tafel.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true });
  };

  return (
    <dialog
      aria-labelledby="fenster-titel"
      className={`blatt m-auto max-h-none rounded-[14px] bg-white p-0 text-anthrazit max-sm:m-0 max-sm:h-dvh max-sm:w-full max-sm:max-w-none max-sm:rounded-none sm:max-h-[94dvh] ${live ? "sm:w-[min(1180px,calc(100%-2rem))] lg:h-[min(860px,94dvh)]" : "sm:w-[min(640px,calc(100%-2rem))]"}`}
      onClick={(e) => e.target === e.currentTarget && zu()}
      onClose={zu}
      ref={d}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-linie px-4 py-2.5 sm:px-6">
          <div className="min-w-0">
            <h2 className="kopf text-[1.25rem] sm:text-[1.5rem]" id="fenster-titel">
              {titel}
            </h2>
            <p className="text-sm text-leise">{live ? "Digitaler Berater, kein Mensch. Antwortet per Text aus unserem Katalog." : "Kostenlos · Unverbindlich · Persönlich"}</p>
          </div>
          <button aria-label="Schließen" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-hell focus-visible:outline-3 focus-visible:outline-anthrazit" onClick={zu} type="button">
            <Kreuz />
          </button>
        </div>
        {live && (
          <button className="flex min-h-11 shrink-0 items-center justify-between gap-3 bg-hell px-4 text-left text-sm font-semibold lg:hidden" onClick={zurTafel} type="button">
            <span className="truncate">
              {m ? `Bad ${m.name}` : "Wunschbad offen"}
              {upgrades.length > 0 && ` · ${upgrades.length} ${upgrades.length === 1 ? "Wunsch" : "Wünsche"}`}
            </span>
            <span className="shrink-0 underline underline-offset-4">Projekttafel</span>
          </button>
        )}
        <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${live ? "lg:grid lg:grid-cols-[1.1fr_1fr] lg:overflow-hidden" : ""}`}>
          <div className={live ? "lg:grid lg:min-h-0" : "hidden"}>
            <Gespraech zurTafel={zurTafel} />
          </div>
          <div className="lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain" ref={tafel}>
            <Tafel begonnen={begonnen} live={live} zu={zu} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
