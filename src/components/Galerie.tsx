"use client";

import { useState } from "react";

import type { Bild } from "@/lib/katalog";

import { useWischen } from "./MausZiehen";
import { Foto, Marke } from "./Teile";

/** Großes Bild mit kleinen darunter; alle zeigen dasselbe Musterbad */
export function Galerie({ bilder, name }: { bilder: (Bild & { titel: string })[]; name: string }) {
  const [aktiv, setAktiv] = useState(0);
  const b = bilder[aktiv];
  const zug = useWischen((um) => setAktiv((aktiv + um + bilder.length) % bilder.length));
  return (
    <div>
      <figure>
        <div className="relative aspect-[3/2] overflow-hidden rounded-foto bg-buehne" {...zug}>
          <Foto bild={b} key={b.src} sizes="(min-width: 1024px) 760px, 100vw" zuerst={aktiv === 0} />
          <Marke>Visualisierung</Marke>
        </div>
        <figcaption aria-live="polite" className="mt-2 text-sm text-leise">
          {b.titel}. Kein Foto eines fertigen Projekts.
        </figcaption>
      </figure>
      <div aria-label={`Ansichten von Bad ${name}`} className="mt-2 grid grid-cols-4 gap-2" role="group">
        {bilder.map((x, i) => (
          <button
            aria-label={x.titel}
            aria-pressed={i === aktiv}
            className="relative aspect-[4/3] overflow-hidden rounded-[7px] border-2 border-transparent aria-pressed:border-anthrazit focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-anthrazit"
            key={x.src}
            onClick={() => setAktiv(i)}
            type="button"
          >
            <Foto bild={{ ...x, alt: "" }} sizes="180px" />
          </button>
        ))}
      </div>
    </div>
  );
}
