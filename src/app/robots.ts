import type { MetadataRoute } from "next";

/* Gesperrt, solange die Seite nicht freigegeben ist (SITE_INDEX, siehe
   layout.tsx). Danach alles außer der Anfragenverwaltung und der Schnittstelle. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_INDEX !== "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/crm", "/api/"] },
    sitemap: `${process.env.SITE_URL ?? "https://badexperte.vercel.app"}/sitemap.xml`,
  };
}
