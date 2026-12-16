import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Ausstattungspreis } from "@/components/Badbuehne";
import { Badraum } from "@/components/Badraum";
import { Einbau } from "@/components/Einbau";
import { Herzknopf, Karte, Vergleichshaken } from "@/components/Kollektion";
import { Foto, RAHMEN } from "@/components/Teile";
import { AnfrageKnopf, Erweiterungen } from "@/components/Wuensche";
import { MODELLE, flaeche, groesse, kollektion, modell, raummass } from "@/lib/katalog";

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
    ...(m.status === "draft" ? { robots: { index: false, follow: true } } : {}),
    openGraph: { images: [m.bild.src] },
  };
}

export default async function Badseite({ params }: { params: Promise<{ slug: string }> }) {
  const m = modell((await params).slug);
  if (!m) notFound();
  const k = kollektion(m.klasse);
  /* zuerst das zweite Bad derselben Größe, dann je eines der anderen */
  const weitere = [...MODELLE.filter((x) => x.slug !== m.slug && x.klasse === m.klasse), ...MODELLE.filter((x) => x.klasse !== m.klasse && x.id.endsWith(m.id.slice(-1)))];

  return (
    <main id="inhalt">
      <div className={`${RAHMEN} pb-16 pt-5 sm:pb-20`}>
        <Link className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href="/#kollektion">
          Zur Badkollektion
        </Link>

        <div className="mt-3 grid gap-x-14 gap-y-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-semibold text-leise">
              {k.name} · {m.klasse}, {groesse(m)}
            </p>
            <h1 className="kopf mt-1 text-[2.6rem] font-extrabold sm:text-[3.6rem]">Bad {m.name}</h1>
            <p className="mt-2 max-w-[600px] text-lg">{m.text}</p>
            <dl className="mt-6 grid grid-cols-2 border-t border-linie sm:grid-cols-4">
              {[
                ["Musterraum", raummass(m)],
                ["Fläche", flaeche(m)],
                ["Dusche/Wanne", m.art],
                ["Stil", m.stil],
              ].map(([t, w]) => (
                <div className="border-b border-linie py-3 pr-3" key={t}>
                  <dt className="text-sm text-leise">{t}</dt>
                  <dd className="font-bold">{w}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-foto bg-hell p-5 sm:p-7">
            <Ausstattungspreis m={m} />
            <div className="mt-5">
              <AnfrageKnopf slug={m.slug} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <Vergleichshaken m={m} />
              <Herzknopf m={m} />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Badraum m={m} />
        </div>

        <figure className="mt-8 grid items-center gap-5 sm:grid-cols-[minmax(0,320px)_1fr] sm:gap-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-foto bg-linie">
            <Foto bild={m.bild} sizes="(min-width: 640px) 320px, 100vw" />
          </div>
          <figcaption className="max-w-[520px]">
            <strong className="block">Beispielfoto</strong>
            So kann ein neues Bad wirken. Raum und Produkte auf dem Foto sind andere als im Paket.
          </figcaption>
        </figure>
      </div>

      <section className="border-t border-linie py-16 sm:py-20">
        <div className={RAHMEN}>
          <Einbau kompakt />
        </div>
      </section>

      <section className="bg-hell py-16 sm:py-20">
        <div className={RAHMEN}>
          <h2 className="kopf text-[2rem]">Sonderwünsche</h2>
          <p className="mt-1.5">Nicht im Ausstattungspreis enthalten. Wähle aus, was dir wichtig ist, wir prüfen es beim Aufmaß.</p>
          <Erweiterungen />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={RAHMEN}>
          <h2 className="kopf text-[2rem]">Weitere Bäder</h2>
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
