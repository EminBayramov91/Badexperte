import { TELEFON_LINK } from "@/lib/inhalt";

/* Strukturierte Daten für Suchmaschinen. Nur, was auf der Seite steht: kein
   Preis (Beispielpreise sind kein Angebot), keine Bewertung, keine Adresse. */

const BASIS = process.env.SITE_URL ?? "https://badexperte.vercel.app";

function Daten({ graph }: { graph: object[] }) {
  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} type="application/ld+json" />;
}

const fragenliste = (fragen: { frage: string; antwort: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: fragen.map((f) => ({ "@type": "Question", name: f.frage, acceptedAnswer: { "@type": "Answer", text: f.antwort } })),
});

export function DatenStart({ fragen }: { fragen: { frage: string; antwort: string }[] }) {
  return (
    <Daten
      graph={[
        { "@type": "WebSite", "@id": `${BASIS}/#website`, url: BASIS, name: "Badexperte Frankfurt", inLanguage: "de", publisher: { "@id": `${BASIS}/#anbieter` } },
        { "@type": "Organization", "@id": `${BASIS}/#anbieter`, name: "RADEX Objektmanagement GmbH", brand: { "@type": "Brand", name: "Badexperte Frankfurt" }, telephone: TELEFON_LINK.replace("tel:", ""), areaServed: "Rhein-Main-Gebiet" },
        fragenliste(fragen),
      ]}
    />
  );
}

export function DatenBad({ slug, name, bild, fragen }: { slug: string; name: string; bild: { src: string; alt: string }; fragen: { frage: string; antwort: string }[] }) {
  const url = `${BASIS}/bad/${slug}`;
  return (
    <Daten
      graph={[
        { "@type": "WebPage", "@id": url, url, name: `Bad ${name}`, inLanguage: "de", isPartOf: { "@id": `${BASIS}/#website` }, primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${BASIS}${bild.src}`, caption: bild.alt } },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Badkollektion", item: `${BASIS}/#kollektion` },
            { "@type": "ListItem", position: 2, name: `Bad ${name}`, item: url },
          ],
        },
        fragenliste(fragen),
      ]}
    />
  );
}
