"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/* Kopf, Fuß und Leisten gehören zur Website, nicht zum CRM (app/crm/). */
export function NurWebsite({ children }: { children: ReactNode }) {
  const pfad = usePathname();
  return pfad === "/crm" || pfad?.startsWith("/crm/") ? null : children;
}
