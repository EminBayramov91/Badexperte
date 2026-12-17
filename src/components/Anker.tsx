"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Sprungmarken, die in einer geschlossenen Klappe liegen: erst alle Klappen
   darüber öffnen, dann hinrollen. Ohne das führen Links wie /#altbau auf die
   Überschrift der zugeklappten Karte oder ins Leere. */
function zeige(hash: string) {
  let id = "";
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }
  const ziel = id ? document.getElementById(id) : null;
  if (!ziel) return;
  const klappe = ziel.closest("details");
  if (!klappe) return;
  for (let k: HTMLDetailsElement | null = klappe; k; k = k.parentElement?.closest("details") ?? null) {
    k.open = true;
  }
  /* auch wenn der Browser die Klappe schon selbst geöffnet hat: er rollt dann oft zu früh */
  ziel.scrollIntoView();
}

export function Anker() {
  const pfad = usePathname();

  useEffect(() => {
    /* zweiter Anlauf, wenn Schrift und Bilder sitzen; nicht, wenn schon jemand rollt */
    let selbst = false;
    const gerollt = () => {
      selbst = true;
    };
    const erst = window.setTimeout(() => zeige(window.location.hash), 60);
    const dann = window.setTimeout(() => {
      if (!selbst) zeige(window.location.hash);
    }, 900);
    window.addEventListener("wheel", gerollt, { passive: true });
    window.addEventListener("touchstart", gerollt, { passive: true });
    window.addEventListener("keydown", gerollt);
    return () => {
      window.clearTimeout(erst);
      window.clearTimeout(dann);
      window.removeEventListener("wheel", gerollt);
      window.removeEventListener("touchstart", gerollt);
      window.removeEventListener("keydown", gerollt);
    };
  }, [pfad]);

  useEffect(() => {
    const klick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href*='#']");
      if (!(a instanceof HTMLAnchorElement) || a.pathname !== window.location.pathname) return;
      const { hash } = a;
      window.setTimeout(() => zeige(hash), 60);
    };
    const wechsel = () => zeige(window.location.hash);
    document.addEventListener("click", klick);
    window.addEventListener("hashchange", wechsel);
    return () => {
      document.removeEventListener("click", klick);
      window.removeEventListener("hashchange", wechsel);
    };
  }, []);
  return null;
}
