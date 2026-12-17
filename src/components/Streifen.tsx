"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { Pfeil } from "./Teile";

/* Karten nebeneinander, mit Einrasten. Wischen kommt vom Browser, mit der
   Tastatur holt der Fokus die nächste Karte ins Bild. Pfeile gibt es nur,
   wenn wirklich etwas außerhalb liegt. */

const PFEIL =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-anthrazit bg-white text-anthrazit transition-colors hover:bg-hell disabled:opacity-30 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit";

export function Streifen({ name, children, className = "gap-3 sm:gap-4", unten }: { name: string; children: ReactNode; className?: string; unten?: ReactNode }) {
  const band = useRef<HTMLUListElement>(null);
  const [rand, setRand] = useState({ links: false, rechts: false });

  useEffect(() => {
    const ul = band.current;
    if (!ul) return;
    const messen = () => {
      const links = ul.scrollLeft > 4;
      const rechts = ul.scrollLeft + ul.clientWidth < ul.scrollWidth - 4;
      setRand((r) => (r.links === links && r.rechts === rechts ? r : { links, rechts }));
    };
    const b = new ResizeObserver(messen);
    b.observe(ul);
    /* Karten kommen dazu oder fallen weg: die Breite des Bands bleibt gleich */
    const k = new MutationObserver(messen);
    k.observe(ul, { childList: true });
    ul.addEventListener("scroll", messen, { passive: true });
    return () => {
      b.disconnect();
      k.disconnect();
      ul.removeEventListener("scroll", messen);
    };
  }, []);

  const schiebe = (richtung: number) => band.current?.scrollBy({ left: richtung * band.current.clientWidth * 0.8, behavior: "auto" });
  const pfeile = rand.links || rand.rechts;

  return (
    <div>
      <ul
        aria-label={name}
        className={`-mx-4 flex snap-x snap-mandatory overflow-x-auto px-4 py-1 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:-mx-6 sm:px-6 sm:[scroll-padding-inline:1.5rem] [&::-webkit-scrollbar]:hidden ${className}`}
        ref={band}
      >
        {children}
      </ul>
      {(pfeile || unten) && (
        <div className="mt-4 flex min-h-11 items-center justify-between gap-4">
          <div className="min-w-0">{unten}</div>
          {pfeile && (
            <div className="flex shrink-0 gap-2">
              <button aria-label={`${name}: zurück`} className={PFEIL} data-pfeil="-1" disabled={!rand.links} onClick={() => schiebe(-1)} type="button">
                <Pfeil links />
              </button>
              <button aria-label={`${name}: weiter`} className={PFEIL} data-pfeil="1" disabled={!rand.rechts} onClick={() => schiebe(1)} type="button">
                <Pfeil />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
