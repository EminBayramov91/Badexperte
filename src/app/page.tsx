import type { Metadata } from "next";
import Link from "next/link";

import { Anfrage } from "@/components/Anfrage";
import { Badbuehne } from "@/components/Badbuehne";
import { Berater } from "@/components/Berater";
import { Einbau } from "@/components/Einbau";
import { Kollektion } from "@/components/Kollektion";
import { Badbild } from "@/components/Raumbild";
import { KNOPF, RAHMEN, Schild, Titel } from "@/components/Teile";
import { Erweiterungen, WohnVision } from "@/components/Wuensche";
import { ABLAUF, WISSEN } from "@/lib/inhalt";
import { AUSSTATTUNG_HINWEIS, modell, type Modell } from "@/lib/katalog";

/* ---------------------------------------------------------------------------
   BADEXPERTE Frankfurt — Startseite

   Reihenfolge nach index.html (Design V3); die Präsentation der drei
   Kollektionen und der Preis- und Leistungsteil nach dem Briefing vom
   15.12.2026. Im Hero stehen drei Bäder aus dem Katalog mit Preisschild.
--------------------------------------------------------------------------- */

export const metadata: Metadata = { alternates: { canonical: "/" } };

function HeroBad({ slug, sizes, className, zuerst = false }: { slug: string; sizes: string; className: string; zuerst?: boolean }) {
  const m = modell(slug) as Modell;
  return (
    <Link aria-label={`Bad ${m.name} ansehen`} className={`group relative block overflow-hidden rounded-foto focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-anthrazit ${className}`} href={`/bad/${slug}`}>
      <Badbild m={m} rand={zuerst ? "px-[4%] pb-[7.25rem] pt-4 sm:py-4 sm:pl-[30%] sm:pr-5" : "px-3 pb-[7.5rem] pt-3"} sizes={sizes} zuerst={zuerst} />
      <span className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5">
        <Schild m={m} />
      </span>
    </Link>
  );
}

export default function Startseite() {
  return (
    <main id="inhalt">
      {/* ---------------- Hero ---------------- */}
      <section className="bg-hell">
        <div className={`${RAHMEN} grid gap-10 pb-12 pt-8 sm:pb-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-10`}>
          <div>
            <h1 className="font-semibold text-leise">Badexperte Frankfurt am Main – dein neues Badezimmer</h1>
            <p className="kopf mt-4 text-[2.6rem] font-extrabold leading-none min-[400px]:text-[2.85rem] sm:text-[4.6rem] lg:text-[3.7rem] xl:text-[4.6rem]">
              Sechs Bäder.
              <br />
              Ein Lieblingsbad.
            </p>
            <p className="mt-6 max-w-[520px] text-lg">Entdecke dein neues Badezimmer. Passend zu deinem Geschmack, deinem Zuhause und deinem Budget.</p>
            <div className="mt-7">
              <p className="font-semibold">Badausstattung ab</p>
              <p className="kopf text-[2.9rem] font-extrabold">9.999 €</p>
              <p className="font-bold">{AUSSTATTUNG_HINWEIS}</p>
              <p className="text-sm text-leise">Beispielpreis. Den Einbau bieten wir nach dem Aufmaß an.</p>
            </div>
            <Link className={`${KNOPF} mt-7 min-h-14 px-7 text-[1.1rem]`} href="#klassen">
              Bäder ansehen
            </Link>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              <HeroBad className="col-span-2 aspect-[4/3] sm:aspect-[3/2]" sizes="(min-width: 1024px) 660px, 100vw" slug="isabella" zuerst />
              {/* auf dem Telefon wäre das Preisschild breiter als die halbe Kachel */}
              <HeroBad className="aspect-[6/5] max-sm:hidden" sizes="420px" slug="emma" />
              <HeroBad className="aspect-[6/5] max-sm:hidden" sizes="420px" slug="sofia" />
            </div>
            <p className="mt-2.5 text-sm text-leise">Visualisierungen von Musterbädern, keine Fotos fertiger Projekte.</p>
          </div>
        </div>
      </section>

      <div className="border-y border-linie bg-white">
        <ul className={`${RAHMEN} flex flex-col gap-x-12 gap-y-1 py-4 font-bold sm:flex-row sm:flex-wrap sm:justify-between`}>
          <li>Drei Raumgrößen</li>
          <li>Individuell anpassbar</li>
          <li>Unverbindlich anfragen</li>
          <li>Frankfurt und Rhein-Main-Gebiet</li>
        </ul>
      </div>

      {/* ---------------- Die drei Kollektionen ---------------- */}
      <section className="py-16 sm:py-24" id="klassen">
        <div className={RAHMEN}>
          <Titel marke="Wähle deine Raumgröße">Sieh dich um. Jedes Teil hat eine Nummer.</Titel>
          <Badbuehne />
        </div>
      </section>

      {/* ---------------- Kollektion ---------------- */}
      <section className="bg-hell py-16 sm:py-24" id="kollektion">
        <div className={RAHMEN}>
          <Titel marke="Dein digitaler Badausstellungsraum">Welches Bad wird deins?</Titel>
          <Kollektion />
          <p className="mt-10 text-sm text-leise">
            Sechs Musterbäder, noch keine freigegebenen Angebote. Welche Produkte zum Bad gehören, siehst du, wenn du es öffnest. Ob ein Bad in deinen Raum passt, zeigt erst das Aufmaß.
          </p>
        </div>
      </section>

      {/* ---------------- Berater ---------------- */}
      <section className="bg-anthrazit py-16 text-white sm:py-24" id="beratung">
        <div className={RAHMEN}>
          <Titel hell marke="Dein Badexperte Live">
            Noch unsicher? Ich finde das richtige Bad für dich.
          </Titel>
          <Berater />
        </div>
      </section>

      {/* ---------------- Preis und Einbau ---------------- */}
      <section className="py-16 sm:py-24" id="technik">
        <div className={RAHMEN}>
          <Titel marke="So setzt sich dein Preis zusammen">Erst die Ausstattung. Dann der Einbau.</Titel>
          <Einbau />
        </div>
      </section>

      {/* ---------------- Erweiterungen ---------------- */}
      <section className="bg-hell py-16 sm:py-24" id="erweiterungen">
        <div className={RAHMEN}>
          <Titel marke="Dein Bad kann noch mehr">Wunschbad gefunden? Mach es einzigartig.</Titel>
          <Erweiterungen />
          <p className="mt-4 text-sm text-leise">
            Beispielfotos. Sonderwünsche sind nicht im Ausstattungspreis enthalten. Wir prüfen, ob sie machbar sind, und bieten sie einzeln an. Deine Auswahl landet in der Anfrage.
          </p>
        </div>
      </section>

      {/* ---------------- WohnVision ---------------- */}
      <section className="py-16 sm:py-20" id="wohnvision">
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
      <section className="bg-hell py-16 sm:py-24" id="ablauf">
        <div className={RAHMEN}>
          <Titel marke="Vom Wunschbad zum neuen Bad">So einfach geht’s.</Titel>
          <ol className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {ABLAUF.map((s, i) => (
              <li className="border-t-4 border-anthrazit pt-4" key={s.titel}>
                <span className="kopf block text-[2.6rem] font-extrabold">{i + 1}</span>
                <h3 className="kopf mt-2 text-[1.35rem]">{s.titel}</h3>
                <p className="mt-1">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Anfrage ---------------- */}
      <section className="bg-anthrazit py-16 text-white sm:py-24" id="anfrage">
        <div className={`${RAHMEN} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`}>
          <div>
            <Titel hell marke="Dein Wunschbad ist näher als du denkst">
              Gefällt dir? Passt vielleicht perfekt.
            </Titel>
            <ol className="mt-7 space-y-3 text-lg">
              <li>1. Wir rufen dich zurück.</li>
              <li>2. Wir messen auf und prüfen die Technik.</li>
              <li>3. Du bekommst ein vollständiges Gesamtangebot.</li>
            </ol>
          </div>
          <Anfrage />
        </div>
      </section>

      {/* ---------------- Region ---------------- */}
      <section className="py-16 sm:py-24">
        <div className={`${RAHMEN} grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14`}>
          <Titel marke="Dein Badexperte vor Ort">Neue Bäder für Frankfurt.</Titel>
          <p className="text-lg">
            Ob Eigentumswohnung im Nordend, Altbau in Bornheim oder Einfamilienhaus in Sachsenhausen – wir prüfen, welches Wunschbad zu deiner Immobilie passt.
          </p>
        </div>
      </section>

      {/* ---------------- Badwissen ---------------- */}
      <section className="bg-hell py-16 sm:py-24" id="wissen">
        <div className={`${RAHMEN} grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14`}>
          <Titel marke="Badexperte Badwissen">Alles rund um dein neues Bad in Frankfurt.</Titel>
          <div className="border-t-2 border-anthrazit">
            {WISSEN.map((w, i) => (
              <details className="group border-b border-[#c9bfae]" id={w.id} key={w.id} open={i === 0}>
                <summary className="flex min-h-14 items-center justify-between gap-4 py-3.5">
                  <h3 className="kopf text-[1.2rem]">{w.frage}</h3>
                  <span aria-hidden="true" className="relative h-5 w-5 shrink-0 before:absolute before:left-0 before:top-[9px] before:h-[2.5px] before:w-5 before:bg-anthrazit after:absolute after:left-[8.75px] after:top-0 after:h-5 after:w-[2.5px] after:bg-anthrazit after:transition-transform after:duration-[380ms] group-[&[open]:not([data-schliesst])]:after:rotate-90" />
                </summary>
                <div className="max-w-[720px] pb-5">
                  {w.antwort.map((a) => (
                    <p className="mb-2" key={a}>
                      {a}
                    </p>
                  ))}
                  <Link className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href={w.link.ziel}>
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
