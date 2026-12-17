import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Arbeiten, Erweiterungen } from "@/components/Auswahl";
import { Badraum } from "@/components/Badraum";
import { Galerie } from "@/components/Galerie";
import { Fragen } from "@/components/Klappen";
import { LiveKnopf, TerminKnopf } from "@/components/Knoepfe";
import { Herzknopf, Karte, Vergleichshaken } from "@/components/Kollektion";
import { DatenBad } from "@/components/Seitendaten";
import { ABSCHNITT, Ausstattungspreis, KONTUR, RAHMEN, TEXTLINK } from "@/components/Teile";
import { BEITRAEGE, fragenZu } from "@/lib/badwissen";
import { AUSSTATTUNG_HINWEIS, MODELLE, euro, flaeche, freigegeben, groesse, kollektion, modell, preis, raummass } from "@/lib/katalog";
import { pruefe, raumdaten, stueckliste } from "@/lib/raeume";

export const dynamicParams = false;

export function generateStaticParams() {
  return MODELLE.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = modell((await params).slug);
  if (!m) return {};
  const k = kollektion(m.klasse);
  return {
    title: `Bad ${m.name}: ${k.name} ${m.klasse}, ${k.groesse}`,
    description: `Bad ${m.name} aus der Kollektion ${k.name} für Bäder ${k.groesse}. Alle Produkte im Raum ansehen, anpassen und unverbindlich anfragen.`,
    alternates: { canonical: `/bad/${m.slug}` },
    /* Entwürfe nie indexieren, auch wenn die Startseite schon freigegeben ist */
    ...(freigegeben(m) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { images: [m.bild.src] },
  };
}

const H2 = "kopf text-[1.85rem] sm:text-[2.2rem]";

/* Aufbau nach Paket 002: Bild, Preis und Termin zuerst, dann der Raum mit
   allen Produkten, was nicht im Preis ist, Wünsche, Einbau, Fragen, Wissen. */
export default async function Badseite({ params }: { params: Promise<{ slug: string }> }) {
  const m = modell((await params).slug);
  if (!m) notFound();
  pruefe(m);
  const k = kollektion(m.klasse);
  const { raum, ansichten } = raumdaten(m.slug);
  const zeilen = stueckliste(m.slug);
  const ohne = zeilen.filter((z) => z.extra);
  const beitraege = BEITRAEGE[m.slug] ?? [];
  /* zuerst das zweite Bad derselben Größe, dann je eines der anderen */
  const weitere = [...MODELLE.filter((x) => x.slug !== m.slug && x.klasse === m.klasse), ...MODELLE.filter((x) => x.klasse !== m.klasse && x.id.endsWith(m.id.slice(-1)))].slice(0, 3);

  const sprung: [string, string][] = [
    ["Im Raum umsehen", "#raum"],
    ["Alle Produkte", "#produkte"],
    ["Nicht im Preis", "#nicht-enthalten"],
    ["Ausstattung ergänzen", "#wuensche"],
    ["Einbau", "#einbau"],
    ["Fragen", "#fragen"],
    ...(beitraege.length ? [[`Wissen zu Bad ${m.name}`, "#badwissen"] as [string, string]] : []),
    ["Referenzen", "/#referenzen"],
  ];

  return (
    <main id="inhalt">
      <DatenBad bild={m.bild} fragen={fragenZu(m)} name={m.name} slug={m.slug} />
      <div className={`${RAHMEN} pb-12 pt-3 sm:pb-16`}>
        <Link className={TEXTLINK} href="/#kollektion">
          Zur Badkollektion
        </Link>

        <div className="mt-2 grid gap-x-10 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0 max-lg:order-2">
            <Galerie bilder={[{ ...m.bild, titel: "Gesamter Raum" }, ...ansichten]} name={m.name} />
          </div>
          <div className="max-lg:contents">
            <div className="max-lg:order-1">
              <p className="font-semibold text-leise">
                {k.name} · {m.klasse}, {groesse(m)}
              </p>
              <h1 className="kopf mt-1 text-[2.5rem] font-extrabold sm:text-[3.2rem]">Bad {m.name}</h1>
              <p className="mt-2 text-lg">{m.text}</p>
            </div>
            <div className="max-lg:order-3">
              <div className="rounded-foto bg-hell p-5 lg:mt-5">
                <Ausstattungspreis m={m} />
                <TerminKnopf className="mt-4 w-full" slug={m.slug} />
                <LiveKnopf className={`${KONTUR} mt-2 w-full`} slug={m.slug}>
                  In der LiveBeratung besprechen
                </LiveKnopf>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <Vergleichshaken m={m} />
                  <Herzknopf m={m} />
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-x-6">
                {[
                  ["Musterraum", raummass(m)],
                  ["Fläche", flaeche(m)],
                  ["Dusche/Wanne", m.art],
                  ["Stil", m.stil],
                ].map(([t, w]) => (
                  <div className="border-t border-linie py-2" key={t}>
                    <dt className="text-sm text-leise">{t}</dt>
                    <dd className="font-bold">{w}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-12" id="raum">
          <h2 className={H2}>Sieh dich um. Jedes Teil hat eine Nummer.</h2>
          <p className="mb-5 mt-2 max-w-[760px]">Tippe auf eine Nummer im Bild, im Grundriss oder in der Liste. Daneben stehen Hersteller, Artikelnummer, Maße und der Link zum Produkt.</p>
          <Badraum m={m} raum={raum} zeilen={zeilen} />
        </div>

        <div className="mt-8 rounded-foto bg-hell p-5 sm:p-6" id="nicht-enthalten">
          <h3 className="kopf text-[1.3rem]">Nicht im Preis von {euro(preis(m))} enthalten</h3>
          <ul className="mt-2 space-y-1">
            {ohne.map((z) => (
              <li key={z.nr}>
                <strong>{z.name}:</strong> {z.ersatz?.hinweis ?? z.extra}
              </li>
            ))}
            <li>
              <strong>Lieferkosten und Montagezubehör:</strong> stehen gesondert im Angebot.
            </li>
            <li>
              <strong>Einbau und Sanierung:</strong> bieten wir nach dem kostenlosen Vor-Ort-Termin an.
            </li>
          </ul>
        </div>
      </div>

      <section className={`border-t border-linie ${ABSCHNITT}`} id="wuensche">
        <div className={RAHMEN}>
          <h2 className={H2}>Mach Bad {m.name} zu deinem Bad.</h2>
          <p className="mt-2 max-w-[760px]">Ergänze die Ausstattung, die deinen Alltag schöner macht. Tippe auf ein Bild, um mehr zu erfahren.</p>
          <Erweiterungen slug={m.slug} />
        </div>
      </section>

      <section className={`bg-hell ${ABSCHNITT}`} id="einbau">
        <div className={RAHMEN}>
          <h2 className={H2}>Der Einbau: nach Bedarf, mit vollständigem Angebot</h2>
          <p className="mt-2 max-w-[820px]">
            {euro(preis(m))} ist ein Beispielpreis. {AUSSTATTUNG_HINWEIS}. Nach dem kostenlosen Vor-Ort-Termin erhältst du ein verbindliches Gesamtangebot zum Festpreis für den vereinbarten Leistungsumfang inklusive Mehrwertsteuer. Verdeckte Schäden werden gesondert bewertet; zusätzliche Arbeiten erfolgen erst nach deiner Zustimmung.
          </p>
          <Arbeiten />
        </div>
      </section>

      <section className={ABSCHNITT} id="fragen">
        <div className={`${RAHMEN} grid gap-x-14 gap-y-6 lg:grid-cols-[0.6fr_1.4fr]`}>
          <h2 className={H2}>Fragen zu Bad {m.name}</h2>
          <Fragen fragen={fragenZu(m)} />
        </div>
      </section>

      <section className="bg-anthrazit text-white" id="anfrage">
        <div className={`${RAHMEN} py-12`}>
          <h2 className="kopf text-[2.1rem] sm:text-[2.7rem]">Dein neues Bad ist näher, als du denkst.</h2>
          <p className="mt-3 max-w-[620px] text-lg text-white/85">Wir messen bei dir aus und prüfen, wie Bad {m.name} in deinen Raum passt.</p>
          <TerminKnopf className="mt-5 min-h-14 px-7 text-[1.1rem]" slug={m.slug} />
          <p className="mt-3 text-white/85">Kostenlos · Unverbindlich · Persönlich</p>
        </div>
      </section>

      <section className={`bg-hell ${ABSCHNITT}`}>
        <div className={RAHMEN}>
          <nav aria-label={`Auf der Seite von Bad ${m.name}`}>
            <ul className="flex flex-wrap gap-x-6">
              {sprung.map(([t, z]) => (
                <li key={z}>
                  <Link className={TEXTLINK} href={z}>
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {beitraege.length > 0 && (
            <div className="mt-8" id="badwissen">
              <h2 className="kopf text-[1.6rem] sm:text-[2.1rem]">Wissen zu Bad {m.name}</h2>
              <div className="mt-4 grid gap-x-10 gap-y-7 lg:grid-cols-3">
                {beitraege.map((b) => (
                  <article className="border-t-2 border-anthrazit pt-3" key={b.titel}>
                    <h3 className="kopf text-[1.25rem]">{b.titel}</h3>
                    {b.text.map((t) => (
                      <p className="mt-2" key={t}>
                        {t}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={ABSCHNITT}>
        <div className={RAHMEN}>
          <h2 className="kopf text-[1.6rem] sm:text-[2.1rem]">Weitere Bäder</h2>
          <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden">
            {weitere.map((x) => (
              <li className="w-[82%] shrink-0 snap-start sm:w-auto" key={x.slug}>
                <Karte m={x} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
