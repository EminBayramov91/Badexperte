import Image from "next/image";

import { AUSSTATTUNG_HINWEIS, euro, preis, type Bild, type Modell } from "@/lib/katalog";

/* Bausteine ohne Zustand */

const FOKUS = "focus-visible:outline-3 focus-visible:outline-offset-2";

export const KNOPF = `inline-flex min-h-12 items-center justify-center gap-2 rounded-knopf bg-lime px-5 py-2.5 text-center font-bold leading-tight text-anthrazit transition-colors hover:bg-lime-hell focus-visible:outline-anthrazit disabled:opacity-50 ${FOKUS}`;
export const KONTUR = `inline-flex min-h-12 items-center justify-center gap-2 rounded-knopf border-[1.5px] border-anthrazit bg-white px-5 py-2.5 text-center font-semibold leading-tight text-anthrazit transition-colors hover:bg-hell focus-visible:outline-anthrazit disabled:opacity-40 ${FOKUS}`;
/** Auswahlknopf in Filtern: aria-pressed steuert die Farbe */
export const CHIP = `inline-flex min-h-11 items-center rounded-knopf border-[1.5px] border-[#948a7b] bg-white px-4 font-semibold text-anthrazit transition-colors hover:border-anthrazit aria-pressed:border-anthrazit aria-pressed:bg-anthrazit aria-pressed:text-white focus-visible:outline-anthrazit ${FOKUS}`;
export const FELD =
  "min-h-12 w-full rounded-knopf border-[1.5px] border-[#948a7b] bg-white px-3.5 text-anthrazit focus-visible:border-anthrazit focus-visible:outline-3 focus-visible:outline-anthrazit aria-[invalid=true]:border-fehler";

export const RAHMEN = "mx-auto w-full max-w-[1368px] px-4 sm:px-6";

export function Foto({ bild, sizes, zuerst = false }: { bild: Bild; sizes: string; zuerst?: boolean }) {
  return (
    <Image
      alt={bild.alt}
      className="object-cover"
      fetchPriority={zuerst ? "high" : undefined}
      fill
      loading={zuerst ? "eager" : "lazy"}
      sizes={sizes}
      src={bild.src}
      style={bild.fokus ? { objectPosition: bild.fokus } : undefined}
    />
  );
}

export function Haken({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 20 20">
      <path d="m4.5 10.5 3.6 3.6 7.4-8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
    </svg>
  );
}

export function Herz({ voll = false, className = "h-6 w-6" }: { voll?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill={voll ? "currentColor" : "none"} viewBox="0 0 24 24">
      <path
        d="M12 20.2S3.8 15.4 3.8 9.3A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8.2 2.5c0 6.1-8.2 10.9-8.2 10.9Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function Titel({ marke, children, hell = false }: { marke?: string; children: React.ReactNode; hell?: boolean }) {
  return (
    <div className="max-w-[820px]">
      {marke && <p className={`text-[0.95rem] font-semibold ${hell ? "text-white/80" : "text-leise"}`}>{marke}</p>}
      <h2 className="kopf mt-1.5 text-[2.1rem] sm:text-[2.75rem]">{children}</h2>
    </div>
  );
}

/** Das Preisschild: der Preis gilt nur für die Ausstattung, das steht immer mit drauf */
export function Schild({ m, klein = false }: { m: Modell; klein?: boolean }) {
  return (
    <span className="schild inline-block">
      <span className="block text-[0.8rem] font-semibold">
        Bad {m.name}
        {m.status !== "freigegeben" && <span className={klein ? "max-sm:block max-sm:font-normal" : ""}>{klein ? <span className="max-sm:hidden"> · </span> : " · "}Beispielpreis</span>}
      </span>
      <span className="kopf block text-[1.5rem] font-extrabold max-[359px]:text-[1.3rem]">
        <span className="whitespace-nowrap">{euro(preis(m))}</span>
      </span>
      <span className="block max-w-[11.5rem] text-[0.78rem] leading-snug">
        {/* auf schmalen Kacheln die Kurzform, der volle Satz steht im Hero darüber */}
        {klein && <span className="sm:hidden">Nur Ausstattung</span>}
        <span className={klein ? "max-sm:hidden" : ""}>{AUSSTATTUNG_HINWEIS}</span>
      </span>
    </span>
  );
}
