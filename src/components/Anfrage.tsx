"use client";

import { useRef, useState } from "react";

import { DATENSCHUTZ, TELEFON, TELEFON_LINK } from "@/lib/inhalt";
import { AUSSTATTUNG_HINWEIS, KOLLEKTIONEN, MODELLE, RAUMGROESSEN, RAUM_OFFEN, enthalten, euro, modell, preis } from "@/lib/katalog";
import { setze, upgrade, useProjekt } from "@/lib/projekt";

import { Badbild } from "./Raumbild";
import { FELD, KNOPF } from "./Teile";

type Fehler = Partial<Record<"name" | "plz" | "telefon" | "datenschutz", string>>;

export function Anfrage() {
  const p = useProjekt();
  const m = modell(p.modell);
  /* was das gewählte Bad schon hat, ist kein Sonderwunsch mehr */
  const wuensche = p.upgrades.filter((u) => !enthalten(m, u));
  const [fehler, setFehler] = useState<Fehler>({});
  const [meldung, setMeldung] = useState("");
  const [status, setStatus] = useState<"offen" | "sendet" | "fertig">("offen");
  const begonnen = useRef(0);
  const vorgang = useRef("");
  const form = useRef<HTMLFormElement>(null);

  const zeigeFehler = (f: Fehler) => {
    setFehler(f);
    const erstes = (["telefon", "name", "plz", "datenschutz"] as const).find((k) => f[k]);
    if (erstes) form.current?.querySelector<HTMLInputElement>(`[name=${erstes}]`)?.focus();
  };

  const senden = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sendet") return;
    const d = new FormData(e.currentTarget);
    const wert = (k: string) => String(d.get(k) ?? "").trim();

    const f: Fehler = {};
    if (wert("telefon").replace(/\D/g, "").length < 6) f.telefon = "Bitte gib eine Telefonnummer an, unter der wir dich erreichen.";
    if (!wert("name")) f.name = "Bitte trag deinen Namen ein.";
    if (!/^\d{5}$/.test(wert("plz"))) f.plz = "Bitte gib deine fünfstellige Postleitzahl an.";
    if (!d.get("datenschutz")) f.datenschutz = "Bitte bestätige die Datenschutzhinweise.";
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
          name: wert("name"),
          plz: wert("plz"),
          telefon: wert("telefon"),
          einwilligung: true,
          fangfeld: wert("webseite"),
          begonnen: begonnen.current,
          vorgang: vorgang.current,
          quelle: window.location.host,
          projekt: {
            modell: p.modell,
            raum: p.raum,
            upgrades: wuensche,
            favoriten: p.favoriten,
            vergleich: p.vergleich,
            beratung: p.beratung,
          },
        }),
      });
      const a = (await r.json()) as { ok: boolean; fehler?: Fehler; meldung?: string };
      if (a.ok) return setStatus("fertig");
      setStatus("offen");
      if (a.fehler) return zeigeFehler(a.fehler);
      setMeldung(a.meldung ?? `Deine Anfrage konnte nicht gesendet werden. Ruf uns gerne an: ${TELEFON}.`);
    } catch {
      setStatus("offen");
      setMeldung(`Keine Verbindung. Deine Eingaben sind noch da. Versuch es erneut oder ruf uns an: ${TELEFON}.`);
    }
  };

  if (status === "fertig") {
    return (
      <div className="rounded-[14px] bg-hell p-6 text-anthrazit sm:p-10" role="status">
        <p className="kopf text-[1.8rem]">Danke, deine Anfrage ist bei uns.</p>
        <p className="mt-3 text-lg">Wir rufen dich zurück und besprechen {m ? `Bad ${m.name}` : "dein Wunschbad"} mit dir. Bis dahin ist nichts verbindlich.</p>
      </div>
    );
  }

  const feld = (name: keyof Fehler) => ({
    name,
    "aria-invalid": !!fehler[name],
    "aria-describedby": fehler[name] ? `fehler-${name}` : undefined,
  });
  const hinweis = (name: keyof Fehler) =>
    fehler[name] && (
      <span className="mt-1 block text-sm font-semibold text-fehler" id={`fehler-${name}`}>
        {fehler[name]}
      </span>
    );

  return (
    <form
      className="rounded-[14px] bg-white p-5 text-anthrazit sm:p-8"
      noValidate
      onFocus={() => {
        begonnen.current ||= Date.now();
      }}
      onSubmit={senden}
      ref={form}
    >
      <div className="flex items-center gap-4 rounded-foto bg-hell p-3">
        {m && (
          <span className="relative block h-20 w-24 shrink-0 overflow-hidden rounded-[7px]">
            <Badbild m={m} rand="p-1" sizes="96px" />
          </span>
        )}
        <p aria-live="polite">
          <span className="kopf block text-[1.25rem]">{m ? `Bad ${m.name}` : "Noch kein Wunschbad ausgewählt"}</span>
          <span className="text-sm text-leise">{m ? `${euro(preis(m))} Beispielpreis. ${AUSSTATTUNG_HINWEIS}.` : "Kein Problem, wir beraten dich am Telefon."}</span>
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold">
          Dein Wunschbad
          <select className={`${FELD} mt-1.5 font-medium`} onChange={(e) => setze({ modell: e.target.value })} value={p.modell}>
            <option value="">Noch unentschieden</option>
            {KOLLEKTIONEN.map((k) => (
              <optgroup key={k.klasse} label={`${k.name}, ${k.groesse}`}>
                {MODELLE.filter((x) => x.klasse === k.klasse).map((x) => (
                  <option key={x.slug} value={x.slug}>
                    Bad {x.name} ({x.klasse}, {x.art})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block font-semibold">
          Raumgröße
          <select className={`${FELD} mt-1.5 font-medium`} onChange={(e) => setze({ raum: e.target.value })} value={p.raum}>
            <option>{RAUM_OFFEN}</option>
            {RAUMGROESSEN.map((r) => (
              <option key={r.label}>{r.label}</option>
            ))}
          </select>
        </label>
      </div>

      {wuensche.length > 0 && (
        <div className="mt-4">
          <p className="font-semibold">Deine Sonderwünsche</p>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {wuensche.map((u) => (
              <li key={u}>
                <button aria-label={`${u} entfernen`} className="inline-flex min-h-11 items-center gap-2 rounded-knopf bg-hell px-3 text-sm font-semibold hover:bg-buehne" onClick={() => upgrade(u)} type="button">
                  {u} <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold sm:col-span-2">
          Telefonnummer *
          <input autoComplete="tel" className={`${FELD} mt-1.5`} maxLength={40} required type="tel" {...feld("telefon")} />
          {hinweis("telefon")}
        </label>
        <label className="block font-semibold">
          Dein Name *
          <input autoComplete="name" className={`${FELD} mt-1.5`} maxLength={80} required {...feld("name")} />
          {hinweis("name")}
        </label>
        <label className="block font-semibold">
          Postleitzahl *
          <input autoComplete="postal-code" className={`${FELD} mt-1.5`} inputMode="numeric" maxLength={5} required {...feld("plz")} />
          {hinweis("plz")}
        </label>
      </div>
      <input aria-hidden="true" autoComplete="off" className="absolute -left-[9999px] h-px w-px" name="webseite" tabIndex={-1} />

      <label className="mt-5 flex items-start gap-3 text-[0.95rem]">
        <input className="mt-0.5 h-6 w-6 shrink-0 accent-anthrazit" required type="checkbox" {...feld("datenschutz")} />
        <span>
          Ich habe die{" "}
          <a className="font-semibold underline underline-offset-2" href={DATENSCHUTZ} rel="noopener" target="_blank">
            Datenschutzhinweise
          </a>{" "}
          gelesen.
          {hinweis("datenschutz")}
        </span>
      </label>

      {meldung && (
        <p className="mt-4 rounded-knopf border-2 border-fehler p-3 font-semibold text-fehler" role="alert">
          {meldung}
        </p>
      )}

      <button className={`${KNOPF} mt-5 min-h-14 w-full px-7 text-[1.1rem]`} disabled={status === "sendet"} type="submit">
        {status === "sendet" ? "Wird gesendet …" : "Mein Wunschbad anfragen"}
      </button>
      <p className="mt-3 text-sm text-leise">
        Kostenlos · Unverbindlich · Keine Kaufverpflichtung. Lieber anrufen?{" "}
        <a className="font-semibold text-anthrazit underline underline-offset-2" href={TELEFON_LINK}>
          {TELEFON}
        </a>
      </p>
    </form>
  );
}
