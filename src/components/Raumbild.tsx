import { useId } from "react";

import type { Modell } from "@/lib/katalog";
import { zeichne, type Flaeche, type P2, type Zeichnung } from "@/lib/raum";

import { Foto } from "./Teile";

export const punkte = (p: P2[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function Flaechen({ f, projiziere }: { f: Flaeche[]; projiziere: Zeichnung["projiziere"] }) {
  return f.map((x, i) => {
    const p = punkte(x.p.map(projiziere));
    const stil = { stroke: x.linie ?? "none", strokeWidth: x.staerke, opacity: x.deckkraft, strokeLinejoin: "round" as const };
    return x.offen ? <polyline fill="none" key={i} points={p} {...stil} /> : <polygon fill={x.farbe} key={i} points={p} {...stil} />;
  });
}

/** Die Raumansicht als Zeichnung, ohne Nummern */
export function Raumbild({ z, titel, className = "block h-auto w-full" }: { z: Zeichnung; titel: string; className?: string }) {
  const id = useId();
  const { x, y, b, h } = z.rahmen;
  const f = (liste: Flaeche[]) => <Flaechen f={liste} projiziere={z.projiziere} />;
  return (
    <svg aria-label={titel} className={className} role="img" viewBox={`${x.toFixed(1)} ${y.toFixed(1)} ${b.toFixed(1)} ${h.toFixed(1)}`}>
      <filter height="140%" id={id} width="140%" x="-20%" y="-20%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      {f(z.huelle)}
      {f(z.fugen)}
      {f(z.wandbild)}
      <polygon fill="#fff" filter={`url(#${id})`} opacity="0.3" points={punkte(z.licht.map(z.projiziere))} />
      <g fill="#2a2622" filter={`url(#${id})`} opacity="0.26">
        {z.schatten.map((s, i) => (
          <polygon key={i} points={punkte(s.map(z.projiziere))} />
        ))}
      </g>
      {f(z.flaechen)}
      {f(z.schnitt)}
    </svg>
  );
}

/** Bild eines Musterbads für Karten und Listen. Füllt den umgebenden Rahmen.
    Solange keine Visualisierung da ist, steht hier das Raummodell: ein fremdes
    Foto neben dem Preis würde andere Produkte zeigen als das Paket. */
export function Badbild({ m, sizes, zuerst = false, rand = "p-[5%]" }: { m: Modell; sizes: string; zuerst?: boolean; rand?: string }) {
  if (m.bild) return <Foto bild={m.bild} sizes={sizes} zuerst={zuerst} />;
  return (
    <span className={`absolute inset-0 block bg-buehne ${rand}`}>
      <Raumbild className="block h-full w-full" titel={`Raummodell von Bad ${m.name}`} z={zeichne(m.raum)} />
    </span>
  );
}
