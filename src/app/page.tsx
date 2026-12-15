import type { Metadata } from "next";
import Link from "next/link";

import { Anfrage } from "@/components/Anfrage";
import { Berater } from "@/components/Berater";
import { Klassenkarten, Kollektion } from "@/components/Kollektion";
import { Foto, Haken, KNOPF, RAHMEN, Schild, Titel } from "@/components/Teile";
import { Erweiterungen, WohnVision } from "@/components/Wuensche";
import { ABLAUF, WISSEN } from "@/lib/inhalt";
import { ENTHALTEN, modell, type Modell } from "@/lib/katalog";

/* ---------------------------------------------------------------------------
   BADEXPERTE Frankfurt — Startseite

   Reihenfolge und Wortlaut nach index.html (Design V3). Rechts im Hero
   stehen drei Bäder aus dem Katalog mit Preisschild statt einer Grafik:
   Auswahl ist das Versprechen der Seite.
--------------------------------------------------------------------------- */

export const metadata: Metadata = { alternates: { canonical: "/" } };

function HeroBad({ slug, sizes, className, zuerst = false }: { slug: string; sizes: string; className: string; zuerst?: boolean }) {
  const m = modell(slug) as Modell;
  return (
    <Link aria-label={`Bad ${m.name} ansehen`} className={`group relative block overflow-hidden rounded-foto focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lime ${className}`} href={`/bad/${slug}`}>
      <Foto bild={m.bild} sizes={sizes} zuerst={zuerst} />
      <span className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5">
        <Schild name={`Bad ${m.name}`} preis={m.preis} />
      </span>
    </Link>
  );
}

export default function Startseite() {
  return (
    <main id="inhalt">
      {/* ---------------- Hero ---------------- */}
      <section className="bg-navy text-white">
        <div className={`${RAHMEN} grid gap-10 pb-12 pt-8 sm:pb-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-10`}>
          <div>
            <h1 className="font-semibold text-white/85">Badexperte Frankfurt am Main – dein neues Badezimmer</h1>
            <p className="kopf mt-4 text-[2.6rem] font-extrabold leading-none min-[400px]:text-[2.85rem] sm:text-[4.6rem] lg:text-[3.7rem] xl:text-[4.6rem]">
              <span className="text-lime">100 Bäder.</span>
              <br />
              Ein Lieblingsbad.
            </p>
            <p className="mt-6 max-w-[520px] text-lg text-white/90">Entdecke dein neues Badezimmer. Passend zu deinem Geschmack, deinem Zuhause und deinem Budget.</p>
            <div className="mt-7">
              <p className="font-semibold">Badpakete ab</p>
              <p className="kopf text-[2.9rem] font-extrabold text-lime">9.999 €</p>
              <p className="max-w-[460px] text-sm text-white/80">Beispielpreis für definiertes Badpaket zzgl. erforderlicher Installationstechnik.</p>
            </div>
            <Link className={`${KNOPF} mt-7 min-h-14 px-7 text-[1.1rem] focus-visible:outline-lime`} href="#kollektion">
              Entdecke die Badkollektion
            </Link>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              <HeroBad className="col-span-2 aspect-[16/10]" sizes="(min-width: 1024px) 660px, 100vw" slug="sofia" zuerst />
              <HeroBad className="aspect-square sm:aspect-[4/3]" sizes="(min-width: 1024px) 330px, 50vw" slug="emma" />
              <HeroBad className="aspect-square sm:aspect-[4/3]" sizes="(min-width: 1024px) 330px, 50vw" slug="isabella" />
            </div>
            <p className="mt-2.5 text-sm text-white/75">Beispielfotos aus der geplanten Kollektion</p>
          </div>
        </div>
      </section>

      <div className="bg-lime">
        <ul className={`${RAHMEN} flex flex-col gap-x-12 gap-y-1 py-4 font-bold sm:flex-row sm:flex-wrap sm:justify-between`}>
          <li>100 Wunschbäder</li>
          <li>Individuell anpassbar</li>
          <li>Unverbindlich anfragen</li>
          <li>Frankfurt und Rhein-Main-Gebiet</li>
        </ul>
      </div>

      {/* ---------------- Preiswelten ---------------- */}
      <section className="py-16 sm:py-24" id="klassen">
        <div className={RAHMEN}>
          <Titel marke="Finde deine Preiswelt">Guter Geschmack. Für jedes Budget.</Titel>
          <Klassenkarten />
        </div>
      </section>

      {/* ---------------- Kollektion ---------------- */}
      <section className="bg-hell py-16 sm:py-24" id="kollektion">
        <div className={RAHMEN}>
          <Titel marke="Dein digitaler Badausstellungsraum">Welches Bad wird deins?</Titel>
          <Kollektion />
          <p className="mt-10 text-sm text-leise">
            Neun Musterbäder aus der geplanten Kollektion. Keine freigegebenen Angebote. Stil und Dusche oder Badewanne richten sich nach dem Beispielfoto.
          </p>
        </div>
      </section>

      {/* ---------------- Berater ---------------- */}
      <section className="bg-navy py-16 text-white sm:py-24" id="beratung">
        <div className={RAHMEN}>
          <Titel hell marke="Dein Badexperte Live">
            100 Bäder sind dir zu viel? Ich finde das richtige für dich.
          </Titel>
          <Berater />
        </div>
      </section>

      {/* ---------------- Badpaket und Technik ---------------- */}
      <section className="py-16 sm:py-24" id="technik">
        <div className={RAHMEN}>
          <Titel marke="Unsere Badpakete">Mehr als nur ein schönes Bad.</Titel>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-foto">
              <Foto bild={{ src: "/bilder/arbeit/fliesen.webp", alt: "Fliesenarbeiten in einem Bad während der Sanierung" }} sizes="(min-width: 1024px) 620px, 100vw" />
            </div>
            <div>
              <h3 className="kopf text-[1.6rem]">Dein Badezimmerpaket</h3>
              <p className="mt-1.5 text-lg">Definierte Ausstattung und Ausbauleistungen.</p>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {ENTHALTEN.map((e) => (
                  <li className="flex items-center gap-3 border-b border-linie py-3 font-semibold" key={e}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-lime">
                      <Haken className="h-4 w-4" />
                    </span>
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-leise">Jeweils im festgelegten Leistungs- und Mengenumfang.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-hell py-16 sm:py-24" id="installationstechnik">
        <div className={RAHMEN}>
          <Titel marke="Die Technik hinter deinem Bad">Außen schön. Innen fachgerecht.</Titel>
          <div className="mt-9 grid gap-8 md:grid-cols-2">
            {[
              {
                titel: "Sanitärpaket",
                text: "Trinkwasser- und Abwasserleitungen, Vorwandinstallation, Anschlüsse für Dusche, WC und Waschplatz.",
                bild: { src: "/bilder/arbeit/sanitaer.webp", alt: "Vorwandinstallation und Anschlüsse in einem Bad im Umbau" },
              },
              {
                titel: "Elektropaket",
                text: "Leitungen, Steckdosen, Schalter, Beleuchtung, Spiegelanschlüsse und erforderliche Schutzmaßnahmen.",
                bild: { src: "/bilder/arbeit/elektro.webp", alt: "Elektroinstallation in einem Raum während der Sanierung" },
              },
            ].map((t) => (
              <article className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-6" key={t.titel}>
                <div className="relative aspect-square overflow-hidden rounded-foto">
                  <Foto bild={t.bild} sizes="190px" />
                </div>
                <div>
                  <h3 className="kopf text-[1.5rem]">{t.titel}</h3>
                  <p className="mt-1.5 hyphens-auto">{t.text}</p>
                  <p className="mt-2 font-bold">Individuell nach Bestand und Bedarf.</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-9 max-w-[760px] text-lg">
            Erforderliche Technik wird separat geprüft und kalkuliert. Vor Beauftragung erhältst du ein vollständiges Gesamtangebot.
          </p>
        </div>
      </section>

      {/* ---------------- Erweiterungen ---------------- */}
      <section className="py-16 sm:py-24" id="erweiterungen">
        <div className={RAHMEN}>
          <Titel marke="Dein Bad kann noch mehr">Wunschbad gefunden? Mach es einzigartig.</Titel>
          <Erweiterungen />
          <p className="mt-4 text-sm text-leise">Beispielfotos. Jede Erweiterung prüfen wir auf Machbarkeit. Deine Auswahl landet in der Anfrage.</p>
        </div>
      </section>

      {/* ---------------- WohnVision ---------------- */}
      <section className="bg-lime py-16 sm:py-20" id="wohnvision">
        <div className={`${RAHMEN} grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14`}>
          <div>
            <Titel>Dein altes Bad. Ganz neu gedacht.</Titel>
            <p className="mt-4 text-lg">Wie könnte dein Lieblingsbad in deinem eigenen Zuhause aussehen?</p>
            <p className="mt-4 text-sm">Vorschau der geplanten WohnVision: Du siehst dein Foto neben dem Wunschbad. Dein Foto wird nicht übertragen und nicht gespeichert.</p>
          </div>
          <WohnVision />
        </div>
      </section>

      {/* ---------------- Ablauf ---------------- */}
      <section className="py-16 sm:py-24" id="ablauf">
        <div className={RAHMEN}>
          <Titel marke="Vom Wunschbad zum neuen Bad">So einfach geht’s.</Titel>
          <ol className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {ABLAUF.map((s, i) => (
              <li className="border-t-4 border-navy pt-4" key={s.titel}>
                <span className="kopf block text-[2.6rem] font-extrabold">{i + 1}</span>
                <h3 className="kopf mt-2 text-[1.35rem]">{s.titel}</h3>
                <p className="mt-1">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Anfrage ---------------- */}
      <section className="bg-navy py-16 text-white sm:py-24" id="anfrage">
        <div className={`${RAHMEN} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`}>
          <div>
            <Titel hell marke="Dein Wunschbad ist näher als du denkst">
              Gefällt dir? Passt vielleicht perfekt.
            </Titel>
            <ol className="mt-7 space-y-3 text-lg">
              <li>1. Wir rufen dich zurück.</li>
              <li>2. Wir klären Maße und Technik.</li>
              <li>3. Du bekommst ein vollständiges Gesamtangebot.</li>
            </ol>
          </div>
          <Anfrage />
        </div>
      </section>

      {/* ---------------- Region ---------------- */}
      <section className="py-16 sm:py-24">
        <div className={`${RAHMEN} grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14`}>
          <Titel marke="Dein Badexperte vor Ort">100 Badideen. Für Frankfurt.</Titel>
          <p className="text-lg">
            Ob Eigentumswohnung im Nordend, Altbau in Bornheim oder Einfamilienhaus in Sachsenhausen – wir prüfen, welches Wunschbad zu deiner Immobilie passt.
          </p>
        </div>
      </section>

      {/* ---------------- Badwissen ---------------- */}
      <section className="bg-hell py-16 sm:py-24" id="wissen">
        <div className={`${RAHMEN} grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14`}>
          <Titel marke="Badexperte Badwissen">Alles rund um dein neues Bad in Frankfurt.</Titel>
          <div className="border-t-2 border-navy">
            {WISSEN.map((w, i) => (
              <details className="group border-b border-[#b9c5bd]" id={w.id} key={w.id} open={i === 0}>
                <summary className="flex min-h-14 items-center justify-between gap-4 py-3.5">
                  <h3 className="kopf text-[1.2rem]">{w.frage}</h3>
                  <span aria-hidden="true" className="relative h-5 w-5 shrink-0 before:absolute before:left-0 before:top-[9px] before:h-[2.5px] before:w-5 before:bg-navy after:absolute after:left-[8.75px] after:top-0 after:h-5 after:w-[2.5px] after:bg-navy group-open:after:hidden" />
                </summary>
                <div className="max-w-[720px] pb-5">
                  {w.antwort.map((a) => (
                    <p className="mb-2" key={a}>
                      {a}
                    </p>
                  ))}
                  <Link className="inline-flex min-h-11 items-center font-bold underline decoration-lime decoration-4 underline-offset-4" href={w.link.ziel}>
                    {w.link.text}
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
