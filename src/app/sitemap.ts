import type { MetadataRoute } from "next";

import { MODELLE } from "@/lib/katalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const basis = process.env.SITE_URL ?? "https://badexperte.vercel.app";
  return [{ url: basis }, ...MODELLE.filter((m) => m.status === "freigegeben").map((m) => ({ url: `${basis}/bad/${m.slug}` }))];
}
