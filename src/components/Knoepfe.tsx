"use client";

import type { ReactNode } from "react";

import { TERMIN } from "@/lib/inhalt";
import { merke, oeffne } from "@/lib/projekt";

import { KNOPF } from "./Teile";

/** Die eine Hauptaktion der Website. Mit slug wird das Bad gleich übernommen. */
export function TerminKnopf({ slug, className = "", children = TERMIN }: { slug?: string; className?: string; children?: ReactNode }) {
  return (
    <button className={`${KNOPF} ${className}`} onClick={() => oeffne("termin", slug)} type="button">
      {children}
    </button>
  );
}

export function LiveKnopf({ className, children, slug, wunsch }: { className: string; children: ReactNode; slug?: string; wunsch?: string }) {
  return (
    <button
      className={className}
      onClick={() => {
        if (wunsch) merke([wunsch]);
        oeffne("live", slug);
      }}
      type="button"
    >
      {children}
    </button>
  );
}
