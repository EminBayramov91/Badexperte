import { AUSSTATTUNG_HINWEIS, EINBAU, KOLLEKTIONEN, euro } from "@/lib/katalog";

import { Foto } from "./Teile";

const BILDER = [
  { src: "/bilder/arbeit/sanitaer.webp", alt: "Vorwandinstallation und Anschlüsse in einem Bad im Umbau" },
  { src: "/bilder/arbeit/elektro.webp", alt: "Elektroinstallation in einem Raum während der Sanierung" },
  { src: "/bilder/arbeit/fliesen.webp", alt: "Fliesenarbeiten in einem Bad während der Sanierung" },
];

/** Ausstattung, Einbau und Zusatzarbeiten klar getrennt */
export function Einbau({ kompakt = false }: { kompakt?: boolean }) {
  return (
    <div className={`mt-9 grid gap-x-14 gap-y-12 ${kompakt ? "" : "lg:grid-cols-[0.85fr_1.15fr]"}`}>
      {!kompakt && (
        <div>
          <h3 className="kopf text-[1.6rem]">Ausstattungspaket</h3>
          <p className="mt-1.5 text-lg">Ein fester Preis für die Produkte aus der Liste, in der Menge für den Musterraum. Fliesen, Wandnische und Optionen gehören nicht dazu. Das steht in der Liste jeweils dabei.</p>
          <dl className="mt-5">
            {KOLLEKTIONEN.map((k) => (
              <div className="flex items-baseline justify-between gap-4 border-t border-linie py-3" key={k.klasse}>
                <dt>
                  <span className="block font-bold">{k.name}</span>
                  <span className="text-sm text-leise">
                    {k.klasse}, {k.groesse}
                  </span>
                </dt>
                <dd className="kopf text-[1.4rem] whitespace-nowrap">{euro(k.preis)}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-linie pt-3 font-bold">{AUSSTATTUNG_HINWEIS}</p>
          <p className="mt-1 text-sm text-leise">Beispielpreise inklusive Mehrwertsteuer. Fliesen, Lieferkosten und Montagezubehör weisen wir im Angebot gesondert aus.</p>
          <div className="mt-7 grid grid-cols-3 gap-2.5">
            {BILDER.map((b) => (
              <div className="relative aspect-square overflow-hidden rounded-foto" key={b.src}>
                <Foto bild={b} sizes="(min-width: 1024px) 190px, 33vw" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div>
        <h3 className="kopf text-[1.6rem]">Einbau nach Aufmaß</h3>
        <p className="mt-1.5 text-lg">Diese Arbeiten gehören zu einem neuen Bad. Wie umfangreich sie sind, sehen wir erst vor Ort.</p>
        <ol className={`mt-5 grid gap-x-8 ${kompakt ? "md:grid-cols-2" : "sm:grid-cols-2"}`}>
          {EINBAU.map((e, i) => (
            <li className="flex gap-3 border-t border-linie py-3" key={e.titel}>
              <span className="kopf w-5 shrink-0 text-[1.2rem]">{i + 1}</span>
              <span>
                <span className="block font-bold leading-snug">{e.titel}</span>
                <span className="text-[0.95rem] text-leise">{e.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-[680px] rounded-foto bg-hell p-5">
          <strong>Verbindlich ist erst das Gesamtangebot.</strong> Du bekommst es nach dem Termin vor Ort und vor dem Auftrag, mit allen Kosten inklusive Mehrwertsteuer. Finden wir beim Rückbau verdeckte Schäden, zum Beispiel feuchte Wände, bewerten wir sie einzeln. Zusätzliche Arbeiten führen wir nur aus, wenn du vorher zugestimmt hast.
        </p>
      </div>
    </div>
  );
}
