import Image from "next/image";

import { AUSSTATTUNG_HINWEIS, PREIS_FUSSNOTE, euro, freigegeben, preis, type Bild, type Modell } from "@/lib/katalog";

/* Bausteine ohne Zustand */

const FOKUS = "focus-visible:outline-3 focus-visible:outline-offset-2";

export const KNOPF = `inline-flex min-h-12 items-center justify-center gap-2 rounded-knopf bg-lime px-5 py-2.5 text-center font-bold leading-tight text-anthrazit transition-colors hover:bg-lime-hell focus-visible:outline-anthrazit disabled:opacity-50 ${FOKUS}`;
export const KONTUR = `inline-flex min-h-12 items-center justify-center gap-2 rounded-knopf border-[1.5px] border-anthrazit bg-white px-5 py-2.5 text-center font-semibold leading-tight text-anthrazit transition-colors hover:bg-hell focus-visible:outline-anthrazit disabled:opacity-40 ${FOKUS}`;
/** Auswahlknopf in Filtern: aria-pressed steuert die Farbe */
export const CHIP = `inline-flex min-h-11 items-center rounded-knopf border-[1.5px] border-[#948a7b] bg-white px-4 font-semibold text-anthrazit transition-colors hover:border-anthrazit aria-pressed:border-anthrazit aria-pressed:bg-anthrazit aria-pressed:text-white focus-visible:outline-anthrazit ${FOKUS}`;
export const FELD =
  "min-h-12 w-full rounded-knopf border-[1.5px] border-[#948a7b] bg-white px-3.5 text-anthrazit focus-visible:border-anthrazit focus-visible:outline-3 focus-visible:outline-anthrazit aria-[invalid=true]:border-fehler";
export const TEXTLINK = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

/** Inhalt höchstens 1280 px breit */
export const RAHMEN = "mx-auto w-full max-w-[1328px] px-4 sm:px-6";
export const ABSCHNITT = "py-12 sm:py-16";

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

export function Pfeil({ links = false }: { links?: boolean }) {
  return (
    <svg aria-hidden="true" className={`h-5 w-5 ${links ? "rotate-180" : ""}`} fill="none" viewBox="0 0 20 20">
      <path d="m7.5 4 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
    </svg>
  );
}

export function Kreuz({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 20 20">
      <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
    </svg>
  );
}

export function Titel({ text, children, hell = false }: { text?: React.ReactNode; children: React.ReactNode; hell?: boolean }) {
  return (
    <div className="max-w-[760px]">
      <h2 className="kopf text-[1.85rem] sm:text-[2.5rem]">{children}</h2>
      {text && <p className={`mt-3 text-lg ${hell ? "text-white/85" : ""}`}>{text}</p>}
    </div>
  );
}

/** Kopf einer Klappe mit dem Plus, das sich beim Öffnen dreht. Gehört in <details className="group/klappe">. */
export function Klappenkopf({ children }: { children: React.ReactNode }) {
  return (
    <summary className="flex min-h-14 items-center justify-between gap-4 py-3 focus-visible:outline-3 focus-visible:outline-anthrazit">
      {children}
      <span
        aria-hidden="true"
        className="relative h-5 w-5 shrink-0 before:absolute before:left-0 before:top-[9px] before:h-[2.5px] before:w-5 before:bg-current after:absolute after:left-[8.75px] after:top-0 after:h-5 after:w-[2.5px] after:bg-current after:transition-transform after:duration-[380ms] group-[&[open]:not([data-schliesst])]/klappe:after:rotate-90"
      />
    </summary>
  );
}

/** Bild eines Musterbads. Füllt den umgebenden Rahmen. */
export function Badbild({ m, sizes, zuerst = false }: { m: Modell; sizes: string; zuerst?: boolean }) {
  return <Foto bild={m.bild} sizes={sizes} zuerst={zuerst} />;
}

export function Marke({ children }: { children: React.ReactNode }) {
  return <span className="absolute left-2.5 top-2.5 z-[1] rounded bg-anthrazit px-2 py-1 text-xs font-medium text-white">{children}</span>;
}

/** Das Preisschild: der Preis gilt nur für die Ausstattung, das steht immer mit drauf */
export function Schild({ m }: { m: Modell }) {
  return (
    <span className="schild inline-block">
      <span className="block text-[0.8rem] font-semibold">
        Bad {m.name}
        {!freigegeben(m) && " · Beispielpreis"}
      </span>
      <span className="kopf block text-[1.5rem] font-extrabold max-[359px]:text-[1.3rem]">
        <span className="whitespace-nowrap">{euro(preis(m))}</span>
      </span>
      <span className="block max-w-[11.5rem] text-[0.78rem] leading-snug">{AUSSTATTUNG_HINWEIS}</span>
    </span>
  );
}

/** Preis der Ausstattung mit allem, was direkt daneben stehen muss */
export function Ausstattungspreis({ m }: { m: Modell }) {
  return (
    <div>
      <p className="text-sm font-semibold text-leise">{freigegeben(m) ? "Ausstattungspaket" : "Ausstattungspaket, Beispielpreis"}</p>
      <p className="kopf text-[2.5rem] font-extrabold">{euro(preis(m))}</p>
      <p className="font-bold">{AUSSTATTUNG_HINWEIS}</p>
      <p className="mt-1 text-sm text-leise">{PREIS_FUSSNOTE}</p>
    </div>
  );
}
