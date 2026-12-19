import { site } from "@/lib/site";

const BASE_URL = "https://www.voryncapital.com";

/**
 * Organization / FinancialService + WebSite JSON-LD.
 *
 * Gives Google a structured description of the business so it can build a brand
 * entity for "Voryn Capital" and show a knowledge panel / rich result. Rendered
 * once from the root layout.
 */
export default function StructuredData() {
  const graph = [
    {
      "@type": ["Organization", "FinancialService"],
      "@id": `${BASE_URL}/#organization`,
      name: site.name,
      alternateName: site.shortName,
      url: BASE_URL,
      // TODO: export the Voryn mark as a square PNG (512x512, transparent or white
      // background) to public/images/logo.png, then uncomment. Google uses this for
      // the knowledge-panel logo. Leave it out rather than pointing at a 404.
      // logo: `${BASE_URL}/images/logo.png`,
      description: site.description,
      slogan: site.tagline,
      parentOrganization: {
        "@type": "Organization",
        name: site.group,
      },
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Taj Tower, Upper Hill",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      areaServed: {
        "@type": "Country",
        name: "Kenya",
      },
      openingHours: "Mo-Sa 08:00-17:00",
      currenciesAccepted: "KES",
      paymentAccepted: "M-Pesa",
      sameAs: Object.values(site.socials).filter((url) => url && url !== "#"),
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: site.name,
      description: site.description,
      inLanguage: "en-KE",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
  ];

  return (
    <script
      type="application/ld+json"
      // JSON-LD is static, generated from our own config - safe to inline.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
