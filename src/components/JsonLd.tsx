import { site } from "@/lib/site";

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const ogImage = `${site.url}/opengraph-image.jpg`;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      alternateName: [...site.alternateNames],
      url: site.url,
      logo: {
        "@type": "ImageObject",
        "@id": `${site.url}/#logo`,
        url: `${site.url}/logo-512.png`,
        contentUrl: `${site.url}/logo-512.png`,
        width: 512,
        height: 512,
        caption: site.name,
      },
      image: { "@id": `${site.url}/#logo` },
      description: site.description,
      disambiguatingDescription: site.disambiguatingDescription,
      slogan: site.slogan,
      knowsAbout: [...site.knowsAbout],
      areaServed: { "@type": "Country", name: site.country },
      audience: {
        "@type": "EducationalAudience",
        educationalRole: "student",
        audienceType: "Filipino students",
        geographicArea: { "@type": "Country", name: site.country },
      },
      ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      alternateName: site.shortName,
      url: site.url,
      description: site.metaDescription,
      inLanguage: site.language,
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: site.url,
      name: site.name,
      description: site.metaDescription,
      inLanguage: site.language,
      isPartOf: { "@id": websiteId },
      about: { "@id": orgId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImage,
        width: 1200,
        height: 630,
      },
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so the payload can never close the <script> tag.
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
