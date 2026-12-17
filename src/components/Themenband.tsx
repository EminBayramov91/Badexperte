"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

import { MODELLE, THEMEN, type Thema } from "@/lib/katalog";
import { FILTER_LEER, filtere, merke, oeffne, useProjekt, zurKollektion } from "@/lib/projekt";

import { Foto, KNOPF, Pfeil } from "./Teile";

/* ---------------------------------------------------------------------------
   Der SalesSlider (Paket 002): großes Bild, die nächste Karte schaut hervor,
   weiter nach etwa sechs Sekunden. Er wartet unter dem Zeiger, beim Fokus,
   im Hintergrund-Tab und hinter einem offenen Fenster. Wer selbst blättert,
   hält ihn an. Bei reduzierter Bewegung startet er nicht von selbst.

   Jede Karte filtert den echten Katalog. Passt kein Bad, öffnet sie die
   LiveBeratung statt eine leere Liste zu zeigen.
--------------------------------------------------------------------------- */

const TAKT = 6000;

const BEDIENUNG =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-[1.5px] border-anthrazit bg-white px-2.5 font-semibold transition-colors hover:bg-hell focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit";

const treffer = (t: Thema) => MODELLE.filter(t.passt).length;

export function Themenband() {
  const { fenster, vergleichOffen } = useProjekt();
  const [aktiv, setAktiv] = useState(0);
  const [laeuft, setLaeuft] = useState(true);
  const [haelt, setHaelt] = useState({ zeiger: false, fokus: false, verdeckt: false, sichtbar: false });
  const band = useRef<HTMLUListElement>(null);
  /* wohin gerade geblättert wird, damit schnelles Tippen keine Karte verschluckt */
  const ziel = useRef<number | null>(null);
  const anzahl = THEMEN.length;
  const spielt = laeuft && haelt.sichtbar && !haelt.zeiger && !haelt.fokus && !haelt.verdeckt && !fenster && !vergleichOffen;

  const zeige = useCallback(
    (n: number) => {
      const ul = band.current;
      const nr = (n + anzahl) % anzahl;
      const karte = ul?.children[nr] as HTMLElement | undefined;
      if (!ul || !karte) return;
      ziel.current = nr;
      const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ul.scrollTo({ left: karte.offsetLeft - ul.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), behavior: ruhig ? "instant" : "smooth" });
    },
    [anzahl],
  );

  useEffect(() => {
    const ul = band.current;
    if (!ul) return;
    const start = window.setTimeout(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLaeuft(false);
    }, 0);
    const beobachter = new IntersectionObserver(([e]) => setHaelt((h) => ({ ...h, sichtbar: e.isIntersecting })), { threshold: 0.4 });
    beobachter.observe(ul);
    const tab = () => setHaelt((h) => ({ ...h, verdeckt: document.hidden }));
    document.addEventListener("visibilitychange", tab);
    return () => {
      window.clearTimeout(start);
      beobachter.disconnect();
      document.removeEventListener("visibilitychange", tab);
    };
  }, []);

  useEffect(() => {
    if (!spielt) return;
    const t = window.setTimeout(() => zeige(aktiv + 1), TAKT);
    return () => window.clearTimeout(t);
  }, [spielt, aktiv, zeige]);

  /** welche Karte links eingerastet ist; am rechten Ende die letzte */
  function gescrollt() {
    const ul = band.current;
    if (!ul) return;
    const schritt = (ul.children[1] as HTMLElement).offsetLeft - (ul.children[0] as HTMLElement).offsetLeft;
    const ende = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 4;
    const nr = ende ? anzahl - 1 : Math.min(anzahl - 1, Math.round(ul.scrollLeft / schritt));
    setAktiv(nr);
    if (Math.abs(ul.scrollLeft - nr * schritt) < 4 && nr === ziel.current) ziel.current = null;
  }

  const selbst = (n: number) => {
    setLaeuft(false);
    zeige(n);
  };
  const blaettere = (um: number) => selbst((ziel.current ?? aktiv) + um);

  function taste(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    blaettere(e.key === "ArrowLeft" ? -1 : 1);
  }

  const waehle = (t: Thema) => {
    if (t.wunsch) merke([t.wunsch]);
    if (!treffer(t)) return oeffne("live");
    filtere({ ...FILTER_LEER, thema: t.id });
    zurKollektion();
  };

  return (
    <div
      aria-label="Badwelten"
      aria-roledescription="Slider"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHaelt((h) => ({ ...h, fokus: false }));
      }}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setHaelt((h) => ({ ...h, fokus: true }));
      }}
      onKeyDown={taste}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHaelt((h) => ({ ...h, zeiger: true }));
      }}
      onPointerLeave={() => setHaelt((h) => ({ ...h, zeiger: false }))}
      role="group"
    >
      <ul
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:gap-5 sm:px-6 sm:[scroll-padding-inline:1.5rem] min-[83rem]:px-[calc((100%-80rem)/2)] min-[83rem]:[scroll-padding-inline:calc((100%-80rem)/2)] [&::-webkit-scrollbar]:hidden"
        onScroll={gescrollt}
        onTouchStart={() => {
          ziel.current = null;
          setLaeuft(false);
        }}
        ref={band}
      >
        {THEMEN.map((t, i) => {
          const n = treffer(t);
          return (
            <li
              aria-label={`${i + 1} von ${anzahl}: ${t.titel}`}
              className="relative flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-foto bg-hell sm:w-[78%] lg:block lg:h-[27rem] lg:w-[58rem]"
              key={t.id}
            >
              <div className="relative aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
                <Foto bild={t.bild} sizes="(min-width: 1024px) 928px, (min-width: 640px) 78vw, 86vw" />
              </div>
              <div className="relative flex flex-1 flex-col items-start p-4 sm:p-6 lg:absolute lg:bottom-5 lg:left-5 lg:w-[25rem] lg:rounded-[7px] lg:bg-white lg:p-6 lg:shadow-[0_2px_14px_rgb(28_30_31/0.2)]">
                <p className="text-sm font-semibold text-leise">
                  {t.titel} · {n ? `${n} ${n === 1 ? "Bad" : "Bäder"}` : "persönliche Beratung"}
                </p>
                <h3 className="kopf mt-1.5 text-[1.4rem] sm:text-[1.7rem]">{t.kopf}</h3>
                <p className="mt-2">{t.text}</p>
                <div className="mt-auto pt-4">
                  <button className={KNOPF} onClick={() => waehle(t)} type="button">
                    {t.knopf}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4">
        <button aria-label="Vorheriges Thema" className={BEDIENUNG} data-pfeil="-1" onClick={() => blaettere(-1)} type="button">
          <Pfeil links />
        </button>
        <div className="flex">
          {THEMEN.map((t, i) => (
            <button
              aria-current={i === aktiv ? "true" : undefined}
              aria-label={`Thema ${i + 1} von ${anzahl}: ${t.titel}`}
              className="flex h-11 w-6 items-center justify-center rounded focus-visible:outline-3 focus-visible:outline-anthrazit"
              key={t.id}
              onClick={() => selbst(i)}
              type="button"
            >
              <span className={`h-2.5 rounded-full transition-all ${i === aktiv ? "w-5 bg-anthrazit" : "w-2.5 bg-[#b3a894]"}`} />
            </button>
          ))}
        </div>
        <button aria-label="Nächstes Thema" className={BEDIENUNG} data-pfeil="1" onClick={() => blaettere(1)} type="button">
          <Pfeil />
        </button>
        <button className={`${BEDIENUNG} w-28`} onClick={() => setLaeuft(!laeuft)} type="button">
          {laeuft ? "Pause" : "Abspielen"}
        </button>
      </div>
    </div>
  );
}
