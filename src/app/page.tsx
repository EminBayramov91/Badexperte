import type { Metadata } from "next";
import Link from "next/link";

import { Arbeiten, Erweiterungen } from "@/components/Auswahl";
import { Fragen } from "@/components/Klappen";
import { LiveKnopf, TerminKnopf } from "@/components/Knoepfe";
import { Kollektion } from "@/components/Kollektion";
import { DatenStart } from "@/components/Seitendaten";
import { Streifen } from "@/components/Streifen";
import { Klassen, Suche } from "@/components/Suche";
import { ABSCHNITT, Badbild, Foto, KNOPF, KONTUR, Klappenkopf, RAHMEN, Schild, TEXTLINK, Titel } from "@/components/Teile";
import { Themenband } from "@/components/Themenband";
import { WohnVision } from "@/components/WohnVision";
import { ARBEITEN } from "@/lib/auswahl";
import { ABLAUF, FAQ, REFERENZ, TELEFON, TELEFON_LINK, VERLAUF, VERZEICHNIS, VORTEILE, WISSEN } from "@/lib/inhalt";
import { AUSSTATTUNG_HINWEIS, BAEDERZAHL, KOLLEKTIONEN, MINDESTPREIS, PREIS_FUSSNOTE, VISUALISIERUNG_HINWEIS, euro, modell, type Modell } from "@/lib/katalog";
import { alleGeprueft } from "@/lib/raeume";

/* ---------------------------------------------------------------------------
   BADEXPERTE Frankfurt — Startseite

   Aufbau nach Paket 002 vom 16.12.: kurz zeigen, Einzelheiten auf Wunsch.
   Punkte, Grundriss und Produktliste eines Bads stehen auf seiner Seite.
   Die Sprungmarken der früheren Fassung gelten weiter.
--------------------------------------------------------------------------- */

export const metadata: Metadata = { alternates: { canonical: "/" } };

/* Widersprechen sich Karte und Stückliste, bricht der Bau hier ab */
alleGeprueft();

const H2 = "kopf text-[1.85rem] sm:text-[2.2rem]";

const KARTEN = [
  {
    id: "region",
    titel: "Dein Badexperte im Rhein-Main-Gebiet.",
    text: "Ob Eigentumswohnung im Nordend, Altbau in Bornheim oder Einfamilienhaus in Sachsenhausen – wir prüfen, welches Wunschbad zu deiner Immobilie passt.",
    bild: { src: "/bilder/themen/region.webp", alt: "Frankfurt am Main mit Mainufer und Innenstadt" },
  },
  {
    id: "foerderung",
    titel: "Dein Bad für die Zukunft.",
    text: "Bei geeigneten Maßnahmen zur Barrierereduzierung können Fördermöglichkeiten infrage kommen. Voraussetzungen vor Beauftragung prüfen.",
    bild: { src: "/bilder/themen/foerderung.webp", alt: "Beispielbild: Bad mit schwellenloser Dusche, Klappsitz und Haltegriff" },
  },
];

function HeroBad({ slug, sizes, className, zuerst = false }: { slug: string; sizes: string; className: string; zuerst?: boolean }) {
  const m = modell(slug) as Modell;
  return (
    <Link aria-label={`Bad ${m.name} ansehen`} className={`relative block overflow-hidden rounded-foto focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-anthrazit ${className}`} href={`/bad/${slug}`}>
      <Badbild m={m} sizes={sizes} zuerst={zuerst} />
      <span className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5">
        <Schild m={m} />
      </span>
    </Link>
  );
}

export default function Startseite() {
  return (
    <main id="inhalt">
      <DatenStart fragen={FAQ} />
      {/* ---------------- Hero mit Suche ---------------- */}
      <section className="bg-hell">
        <div className={`${RAHMEN} grid gap-x-12 gap-y-6 pb-8 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:grid-rows-[auto_1fr] lg:pb-12 lg:pt-10`}>
          <div>
            <h1 className="font-semibold text-leise">Badexperte Frankfurt am Main – dein neues Badezimmer</h1>
            <p className="kopf mt-3 text-[2.5rem] font-extrabold leading-none min-[400px]:text-[2.75rem] sm:text-[4rem] lg:text-[3.5rem] xl:text-[4.1rem]">
              {BAEDERZAHL}.
              <br />
              Ein Lieblingsbad.
            </p>
            <p className="mt-4 max-w-[520px] text-lg">Entdecke dein neues Badezimmer. Passend zu deinem Geschmack, deinem Zuhause und deinem Budget.</p>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              <HeroBad className="col-span-2 aspect-[4/3] sm:aspect-[16/9]" sizes="(min-width: 1328px) 660px, (min-width: 1024px) 50vw, 100vw" slug="sofia" zuerst />
              <HeroBad className="aspect-[6/5] max-lg:hidden" sizes="330px" slug="emma" />
              <HeroBad className="aspect-[6/5] max-lg:hidden" sizes="330px" slug="isabella" />
            </div>
            <p className="mt-2 text-sm text-leise">{VISUALISIERUNG_HINWEIS}</p>
          </div>

          <div>
            <Suche />
            <p className="mt-4">
              <strong>Badausstattung ab {euro(MINDESTPREIS)}.</strong> {AUSSTATTUNG_HINWEIS}. <span className="text-sm text-leise">{PREIS_FUSSNOTE}</span>
            </p>
            <p className="mt-1">
              Lieber erzählen? <LiveKnopf className={TEXTLINK}>Digital LiveBeratung starten</LiveKnopf>
            </p>
          </div>
        </div>
      </section>

      <div className="border-y border-linie bg-white">
        <ul className={`${RAHMEN} grid grid-cols-2 gap-x-6 gap-y-1.5 py-3.5 text-[0.95rem] font-bold leading-snug lg:flex lg:justify-between`}>
          <li>Kostenloser Vor-Ort-Termin</li>
          <li>Individuell anpassbar</li>
          <li>Konkrete Produktauswahl</li>
          <li>Sanierung aus einer Hand</li>
        </ul>
      </div>

      {/* ---------------- Badwelten und Raumgrößen ---------------- */}
      <section className={`${ABSCHNITT} overflow-x-clip`} id="badwelten">
        <div className={RAHMEN}>
          <Titel text="Ob du morgens schnell in den Tag starten, abends entspannen oder dein Badezimmer für die Zukunft modernisieren möchtest – entdecke die Möglichkeiten für dein Zuhause.">
            Dein Badezimmer. So individuell wie dein Leben.
          </Titel>
        </div>
        <div className="mt-7">
          <Themenband />
        </div>
        <div className={`${RAHMEN} pt-9`} id="klassen">
          <h3 className="kopf text-[1.5rem]">Für jede Raumgröße die passende Idee.</h3>
          <p className="mb-5 mt-1.5 max-w-[760px]">Nicht jedes Badezimmer braucht viel Platz. Entscheidend ist, wie gut die vorhandene Fläche genutzt wird.</p>
          <Klassen />
        </div>
      </section>

      {/* ---------------- Kollektion ---------------- */}
      <section className={`bg-hell ${ABSCHNITT}`} id="kollektion">
        <div className={RAHMEN}>
          <Titel text="Entdecke deine Favoriten, vergleiche die Ausstattung und finde dein persönliches Wunschbad.">Welches Bad wird deins?</Titel>
          <Kollektion />
          <p className="mt-6 text-sm text-leise">
            Musterbäder, noch keine freigegebenen Angebote. {PREIS_FUSSNOTE} {VISUALISIERUNG_HINWEIS}
          </p>
        </div>
      </section>

      {/* ---------------- LiveBeratung ---------------- */}
      <section className="bg-anthrazit text-white" id="beratung">
        <div className={`${RAHMEN} grid items-center gap-x-12 gap-y-6 py-10 lg:grid-cols-[1.3fr_1fr] lg:py-12`}>
          <div>
            <h2 className="kopf text-[1.85rem] sm:text-[2.4rem]">Du musst noch nicht wissen, welches Bad zu dir passt. Dafür sind wir da.</h2>
            <p className="mt-3 max-w-[620px] text-lg text-white/85">Erzähl uns einfach von deinem Badezimmer und deinen Wünschen. Wir zeigen dir passende Bäder aus unserer Kollektion.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <LiveKnopf className={KNOPF}>LiveBeratung starten</LiveKnopf>
              <p className="text-sm text-white/80">Per Text, ohne Anmeldung. Du siehst jederzeit, was notiert ist.</p>
            </div>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-foto max-lg:hidden">
            <Foto bild={(modell("nora") as Modell).bild} sizes="520px" />
          </div>
        </div>
      </section>

      {/* ---------------- Individuelle Ausstattung ---------------- */}
      <section className={ABSCHNITT} id="erweiterungen">
        <div className={RAHMEN}>
          <Titel text="Ergänze die Ausstattung, die deinen Alltag schöner macht. Tippe auf ein Bild, um mehr zu erfahren.">Wunschbad gefunden? Jetzt mach es zu deinem Bad.</Titel>
          <Erweiterungen />
        </div>
      </section>

      {/* ---------------- Preise und Leistungen ---------------- */}
      <section className={`bg-hell ${ABSCHNITT}`} id="technik">
        <div className={RAHMEN}>
          <Titel text="Du weißt, was die definierte Ausstattung deines Wunschbads kostet. Welche handwerklichen Arbeiten zusätzlich notwendig sind, hängt vom Zustand deines Badezimmers und deinen Wünschen ab. Wir prüfen, was erhalten bleiben kann und was erneuert werden muss.">
            Dein Wunschbad zum Festpreis. Deine Sanierung nach Bedarf.
          </Titel>

          <div className="mt-7 grid gap-4 lg:grid-cols-2 lg:gap-5">
            <div className="rounded-foto bg-white p-5 sm:p-7">
              <h3 className="kopf text-[1.45rem]">Deine Badausstattung</h3>
              <p className="mt-2">Produktfestpreis für die ausdrücklich aufgeführten Produkte und Mengen.</p>
              <dl className="mt-3">
                {KOLLEKTIONEN.map((k) => (
                  <div className="flex items-baseline justify-between gap-4 border-t border-linie py-2" key={k.klasse}>
                    <dt>
                      <strong>{k.name}</strong>{" "}
                      <span className="text-sm text-leise">
                        {k.klasse}, {k.groesse}
                      </span>
                    </dt>
                    <dd className="kopf whitespace-nowrap text-[1.3rem]">{euro(k.preis)}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-linie pt-2.5 font-bold">{AUSSTATTUNG_HINWEIS}</p>
              <p className="text-sm text-leise">Beispielpreise inkl. MwSt.; Fliesen, Lieferkosten und Montagezubehör weisen wir gesondert aus.</p>
            </div>
            <div className="rounded-foto bg-white p-5 sm:p-7">
              <h3 className="kopf text-[1.45rem]">Deine Handwerksleistungen</h3>
              <p className="mt-2">Individuell nach Bedarf. Keine pauschalen Handwerkerpreise. Dein vollständiges Angebot erhältst du nach dem kostenlosen Vor-Ort-Termin und vor der Beauftragung.</p>
              <h4 className="mt-4 border-t border-linie pt-4 font-bold">Was kostet dein fertiges Bad?</h4>
              <p className="mt-1">
                Nach dem kostenlosen Vor-Ort-Termin erhältst du ein verbindliches Gesamtangebot zum Festpreis für den vereinbarten Leistungsumfang inklusive Mehrwertsteuer. Darin sind alle vereinbarten Produkte, Materialien und Arbeiten nachvollziehbar aufgeführt. Verdeckte Schäden werden gesondert bewertet; zusätzliche Arbeiten erfolgen erst nach deiner Zustimmung.
              </p>
              <TerminKnopf className="mt-4" />
            </div>
          </div>

          <div className="mt-9" id="arbeiten">
            <h3 className="kopf text-[1.5rem]">Welche Arbeiten braucht dein neues Bad?</h3>
            <p className="mt-1.5 max-w-[760px]">Entdecke die sieben Leistungsbereiche. Du musst nicht selbst entscheiden, welche Arbeiten technisch notwendig sind. Das prüfen wir gemeinsam vor Ort.</p>
            <Arbeiten />
          </div>
        </div>
      </section>

      {/* ---------------- Referenzen und WohnVision ---------------- */}
      <section className={ABSCHNITT} id="referenzen">
        <div className={RAHMEN}>
          <Titel text="Entdecke, welche Veränderungen mit durchdachter Badplanung und fachgerechter Umsetzung möglich sind.">So kann dein Bad nach einer Sanierung aussehen.</Titel>
          <div className="mt-7 grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:gap-5">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-foto bg-buehne">
                <Foto bild={REFERENZ.bild} sizes="(min-width: 1024px) 750px, 100vw" />
              </div>
              <figcaption className="mt-2">
                <strong>{REFERENZ.titel}.</strong> {REFERENZ.text}
              </figcaption>
            </figure>
            <ul className="grid grid-cols-2 content-start gap-x-3 gap-y-3.5 sm:grid-cols-4 lg:grid-cols-2 lg:gap-x-5">
              {REFERENZ.weitere.map((b) => (
                <li key={b.src}>
                  <figure>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-foto bg-buehne">
                      <Foto bild={b} sizes="(min-width: 1024px) 250px, 50vw" />
                    </div>
                    <figcaption className="mt-1.5 text-sm leading-snug">{b.titel}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-sm text-leise">Fotos ausgeführter Projekte der RADEX Objektmanagement GmbH. Es sind keine Bäder aus der Badexperte-Kollektion.</p>

          <details className="group/klappe mt-4 border-y border-linie">
            <Klappenkopf>
              <h3 className="kopf text-[1.3rem]">Die Veränderung entdecken: ein Bad, fünf Aufnahmen</h3>
            </Klappenkopf>
            <div className="pb-5">
              <p className="mb-3">Komplette Badsanierung, modernes Duschbad: von den Fliesenarbeiten bis zum fertigen Raum.</p>
              <Streifen name="Aufnahmen der Badsanierung">
                {VERLAUF.map((b, i) => (
                  <li className="w-[58%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-4rem)/5)]" key={b.src}>
                    <figure>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-foto bg-buehne">
                        <Foto bild={b} sizes="(min-width: 1024px) 245px, (min-width: 640px) 30vw, 58vw" />
                      </div>
                      <figcaption className="mt-1.5 text-sm">
                        {i + 1}. {b.titel}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </Streifen>
            </div>
          </details>

          <div className="mt-10 grid gap-x-12 gap-y-6 rounded-foto bg-hell p-5 sm:p-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center" id="wohnvision">
            <div>
              <h2 className={H2}>Dein altes Bad. Ganz neu gedacht.</h2>
              <p className="mt-3 text-lg">Wie könnte dein Lieblingsbad in deinem eigenen Zuhause aussehen?</p>
              <p className="mt-3 text-sm">Vorschau der geplanten WohnVision: Du siehst dein Foto neben dem Wunschbad. Dein Foto bleibt auf deinem Gerät.</p>
            </div>
            <WohnVision />
          </div>
        </div>
      </section>

      {/* ---------------- Vorteile, Ablauf, Region, Förderung ---------------- */}
      <section className={`bg-hell ${ABSCHNITT}`} id="ablauf">
        <div className={RAHMEN}>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2">
            <div id="vorteile">
              <h2 className={H2}>Mehr Vorfreude. Weniger Aufwand für dich.</h2>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {VORTEILE.map((v) => (
                  <li className="border-t border-[#c9bfae] py-3" key={v.titel}>
                    <strong className="block leading-snug">{v.titel}</strong>
                    <span className="text-[0.98rem]">{v.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={H2}>Bad kann so einfach sein.</h2>
              <ol className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {ABLAUF.map((s, i) => (
                  <li className="flex gap-3 border-t border-[#c9bfae] py-3" key={s.titel}>
                    <span aria-hidden="true" className="kopf w-6 shrink-0 text-[1.7rem] font-extrabold">
                      {i + 1}
                    </span>
                    <span>
                      <strong className="block leading-snug">{s.titel}</strong>
                      <span className="text-[0.98rem]">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 md:gap-5">
            {KARTEN.map((k) => (
              <div className="flex items-stretch overflow-hidden rounded-foto bg-white" id={k.id} key={k.id}>
                <div className="relative w-28 shrink-0 sm:w-44">
                  <Foto bild={k.bild} sizes="(min-width: 640px) 260px, 420px" />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="kopf text-[1.25rem]">{k.titel}</h3>
                  <p className="mt-1.5 text-[0.98rem]">{k.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Fragen ---------------- */}
      <section className={ABSCHNITT} id="faq">
        <div className={`${RAHMEN} grid gap-x-14 gap-y-6 lg:grid-cols-[0.6fr_1.4fr]`}>
          <div>
            <h2 className={H2}>Häufige Fragen</h2>
            <p className="mt-3">
              Deine Frage ist nicht dabei? <LiveKnopf className={TEXTLINK}>LiveBeratung starten</LiveKnopf>
            </p>
          </div>
          <Fragen fragen={FAQ} />
        </div>
      </section>

      {/* ---------------- Abschluss ---------------- */}
      <section className="bg-anthrazit text-white" id="anfrage">
        <div className={`${RAHMEN} grid items-center gap-x-12 gap-y-6 py-12 lg:grid-cols-[1.25fr_1fr] lg:py-16`}>
          <div>
            <h2 className="kopf text-[2.1rem] sm:text-[2.9rem]">Dein neues Bad ist näher, als du denkst.</h2>
            <p className="mt-3 max-w-[560px] text-lg text-white/85">Du hast die Vorstellungen. Gemeinsam machen wir daraus dein persönliches Badprojekt.</p>
            <TerminKnopf className="mt-6 min-h-14 px-7 text-[1.1rem]">Jetzt kostenlosen Vor-Ort-Termin vereinbaren</TerminKnopf>
            <p className="mt-3 text-white/85">
              Kostenlos · Unverbindlich · Persönlich. Oder ruf an:{" "}
              <a className="font-semibold text-white underline underline-offset-4" href={TELEFON_LINK}>
                {TELEFON}
              </a>
            </p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-foto lg:aspect-[3/2]">
            <Foto bild={(modell("isabella") as Modell).bild} sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        </div>
      </section>

      {/* ---------------- Ankerverzeichnis und Badwissen ---------------- */}
      <section className={`bg-hell ${ABSCHNITT}`}>
        <div className={RAHMEN}>
          <nav aria-labelledby="verzeichnis">
            <h2 className="kopf text-[1.6rem]" id="verzeichnis">
              Alles rund um dein neues Bad.
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
              {VERZEICHNIS.map((g) => (
                <div key={g.gruppe}>
                  <p className="border-b-2 border-anthrazit pb-1.5 font-bold">{g.gruppe}</p>
                  <ul className="mt-1">
                    {g.links.map(([t, z]) => (
                      <li key={t}>
                        <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline sm:min-h-9" href={z}>
                          {t}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <div className="mt-10" id="wissen">
            <h2 className="kopf text-[1.6rem] sm:text-[2.1rem]">Gute Entscheidungen beginnen mit dem richtigen Wissen.</h2>
            <div className="mt-5 grid items-start gap-3 lg:grid-cols-2 lg:gap-x-5">
              {WISSEN.map((w) => (
                <details className="group/klappe overflow-hidden rounded-foto bg-white pr-4" id={w.id} key={w.id} suppressHydrationWarning>
                  <Klappenkopf>
                    <span className="-my-3 flex min-w-0 items-center gap-4">
                      <span className="relative block min-h-24 w-28 shrink-0 self-stretch sm:w-36">
                        <Foto bild={{ ...w.bild, alt: "" }} sizes="150px" />
                      </span>
                      <span className="min-w-0 py-2">
                        <span aria-level={3} className="kopf block text-[1.15rem] sm:text-[1.25rem]" role="heading">
                          {w.titel}
                        </span>
                        <span className="mt-1 block text-sm leading-snug text-leise">{w.anriss}</span>
                      </span>
                    </span>
                  </Klappenkopf>
                  <div className="space-y-5 py-4 pl-4 sm:pl-5">
                    {w.abschnitte.map((a) => (
                      <div id={a.id} key={a.titel}>
                        <h4 className="font-bold">{a.titel}</h4>
                        {a.text.map((t) => (
                          <p className="mt-1.5" key={t}>
                            {t}
                          </p>
                        ))}
                        {a.link && (
                          <Link className={TEXTLINK} href={a.link.ziel}>
                            {a.link.text}
                          </Link>
                        )}
                      </div>
                    ))}
                    {w.arbeiten &&
                      ARBEITEN.map((a) => (
                        <div id={a.id} key={a.id}>
                          <h4 className="font-bold">{a.titel}</h4>
                          <p className="mt-1.5">
                            {a.leistung} {a.nutzen}
                          </p>
                          <p className="mt-1.5">{a.bedarf}</p>
                        </div>
                      ))}
                  </div>
                </details>
              ))}
            </div>
            <Link className={`${KONTUR} mt-5`} href="/#kollektion">
              Zurück zu den Bädern
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
