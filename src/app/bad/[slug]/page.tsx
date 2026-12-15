import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Herzknopf, Karte, Vergleichshaken } from "@/components/Kollektion";
import { Foto, Haken, RAHMEN, Schild } from "@/components/Teile";
import { AnfrageKnopf, Erweiterungen } from "@/components/Wuensche";
import { ENTHALTEN, KLASSEN, MODELLE, PREISZUSATZ, modell } from "@/lib/katalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return MODELLE.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = modell((await params).slug);
  if (!m) return {};
  return {
    title: `Bad ${m.name}: ${m.klasse}, ${m.raum}`,
    description: `Bad ${m.name} aus der Klasse ${m.klasse} für ${m.raum}, mit ${m.art}. Ausstattung ansehen, anpassen und unverbindlich anfragen.`,
    alternates: { canonical: `/bad/${m.slug}` },
    /* Entwürfe nie indexieren, auch wenn die Startseite schon freigegeben ist */
    ...(m.status === "draft" ? { robots: { index: false, follow: true } } : {}),
    openGraph: { images: [m.bild.src] },
  };
}

export default async function Badseite({ params }: { params: Promise<{ slug: string }> }) {
  const m = modell((await params).slug);
  if (!m) notFound();
  const klasse = KLASSEN.find((k) => k.name === m.klasse)!;
  const weitere = MODELLE.filter((x) => x.klasse === m.klasse && x.slug !== m.slug);
  const hochkant = m.bild.src.match(/luna|emma|mila|nora|ella|victoria/);

  return (
    <main id="inhalt">
      <div className={`${RAHMEN} pb-16 pt-5 sm:pb-24`}>
        <Link className="inline-flex min-h-11 items-center font-semibold underline decoration-lime decoration-4 underline-offset-4" href="/#kollektion">
          Zur Badkollektion
        </Link>

        <div className="mt-3 grid gap-9 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-[92px] lg:self-start">
            <div className={`relative overflow-hidden rounded-foto bg-linie ${hochkant ? "aspect-[4/5] lg:aspect-auto lg:h-[min(780px,calc(100vh-130px))]" : "aspect-[4/3]"}`}>
              <Foto bild={{ ...m.bild, fokus: hochkant ? "50% 60%" : m.bild.fokus }} sizes="(min-width: 1024px) 700px, 100vw" zuerst />
              <span className="absolute left-3 top-3 rounded bg-navy/85 px-2.5 py-1 text-sm font-medium text-white">Beispielfoto, finale Ausstattung folgt</span>
              <Herzknopf className="absolute right-3 top-3" m={m} />
            </div>
          </div>

          <div>
            <p className="font-semibold text-leise">
              {m.klasse} · {m.id}
            </p>
            <h1 className="kopf mt-1 text-[2.6rem] font-extrabold sm:text-[3.6rem]">Bad {m.name}</h1>
            <p className="mt-2 text-lg">{klasse.text}</p>

            <div className="mt-5">
              <Schild frei={m.status === "freigegeben"} gross preis={m.preis} />
              <p className="mt-2 text-sm text-leise">{PREISZUSATZ}</p>
            </div>

            <dl className="mt-6 grid grid-cols-2 border-t border-linie sm:grid-cols-3">
              {[
                ["Raumgröße", m.raum],
                ["Dusche/Wanne", m.art],
                ["Stil", m.stil],
              ].map(([t, w]) => (
                <div className="border-b border-linie py-3 pr-3" key={t}>
                  <dt className="text-sm text-leise">{t}</dt>
                  <dd className="font-bold">{w}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <AnfrageKnopf slug={m.slug} />
              <div className="mt-2">
                <Vergleichshaken m={m} />
              </div>
            </div>

            <section className="mt-8">
              <h2 className="kopf text-[1.5rem]">Vorgesehene Ausstattung</h2>
              <p className="mt-2">
                Waschplatz, {m.art === "Dusche und Wanne" ? "Dusche und Wanne" : m.art}, WC, Fliesen, Spiegel und vereinbarte Ausbauleistungen. Exakte Produkte und Mengen werden noch festgelegt.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="kopf text-[1.5rem]">Im Badpaket enthalten</h2>
              <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                {ENTHALTEN.map((e) => (
                  <li className="flex items-center gap-3 border-b border-linie py-2.5" key={e}>
                    <Haken className="h-5 w-5 shrink-0" />
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-leise">Jeweils im festgelegten Leistungs- und Mengenumfang.</p>
            </section>

            <section className="mt-8 rounded-foto bg-hell p-5">
              <h2 className="kopf text-[1.3rem]">Nicht im Preis: Sanitär und Elektro</h2>
              <p className="mt-1.5">Leitungen und Anschlüsse sind in jedem Haus anders. Wir prüfen sie und kalkulieren sie separat. Vor Beauftragung erhältst du ein vollständiges Gesamtangebot.</p>
            </section>

            <section className="mt-8">
              <h2 className="kopf text-[1.5rem]">Mögliche Erweiterungen</h2>
              <p className="mb-4 mt-1.5">Wähle aus, was dir wichtig ist. Ob es in deinen Raum passt, prüfen wir.</p>
              <Erweiterungen kompakt />
            </section>
          </div>
        </div>
      </div>

      <section className="bg-hell py-16 sm:py-20">
        <div className={RAHMEN}>
          <h2 className="kopf text-[2rem]">Mehr aus {m.klasse}</h2>
          <ul className="mt-7 grid gap-x-6 gap-y-11 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {weitere.map((x) => (
              <li className="flex *:w-full" key={x.slug}>
                <Karte m={x} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
