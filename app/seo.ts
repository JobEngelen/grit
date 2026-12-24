import type { Metadata } from "next";
import { site, specialityGroups } from "./site";

// Vercel sets this to the production domain, including a custom one once added.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const seoConfig = {
  siteName: site.name,
  canonicalBase: productionHost ? `https://${productionHost}` : "http://localhost:3123",
  locale: "en_AU",
  themeColor: "#f3efe6",
  author: `Cees, ${site.name}`,
  defaultTitle: `${site.name} | Anglesea, Surf Coast and Bellarine`,
  defaultDescription:
    "Stonemason and aquascaper based in Anglesea, working across the Surf Coast and Bellarine. Rock walls, stone cladding, paving, natural ponds, waterfalls and creek beds.",
  defaultOgImage: {
    url: "/share.jpg",
    width: 1200,
    height: 630,
    alt: "Cees beside a hand-laid natural stone wall",
  },
  keywords: [
    site.name,
    "stonemason Anglesea",
    "stonemason Surf Coast",
    "stonemason Bellarine",
    "stone cladding Surf Coast",
    "dry stack retaining walls",
    "boulder retaining walls",
    "crazy paving Surf Coast",
    "reclaimed brick paving",
    "swimming ponds Victoria",
    "natural pond builder Surf Coast",
    "waterfalls and dry creek beds",
  ],
  areaServed: [
    "Anglesea",
    "Aireys Inlet",
    "Torquay",
    "Jan Juc",
    "Bellbrae",
    "Lorne",
    "Surf Coast",
    "Bellarine Peninsula",
  ],
  socials: {
    instagram: site.instagram,
  },
} as const;

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
}: {
  title?: string;
  description: string;
  path: string;
  ogImage?: { url: string; alt: string; width?: number; height?: number };
}): Metadata {
  const cleanPath = path === "/" ? "" : path;
  const canonicalUrl = `${seoConfig.canonicalBase}${cleanPath}`;
  const image = ogImage ?? seoConfig.defaultOgImage;
  const fullTitle = title ? `${title} | ${seoConfig.siteName}` : seoConfig.defaultTitle;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      url: canonicalUrl,
      siteName: seoConfig.siteName,
      title: fullTitle,
      description,
      images: [
        {
          url: image.url,
          width: image.width ?? 1200,
          height: image.height ?? 630,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${seoConfig.canonicalBase}/#business`,
        name: site.name,
        url: seoConfig.canonicalBase,
        description: seoConfig.defaultDescription,
        image: `${seoConfig.canonicalBase}${seoConfig.defaultOgImage.url}`,
        telephone: site.phone,
        ...(site.email ? { email: site.email } : {}),
        founder: {
          "@type": "Person",
          name: "Cees",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Anglesea",
          addressRegion: "VIC",
          addressCountry: "AU",
        },
        areaServed: seoConfig.areaServed.map((name) => ({
          "@type": "Place",
          name: `${name}, VIC, Australia`,
        })),
        sameAs: Object.values(seoConfig.socials),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Stonemasonry, Paving and Aquascapes",
          itemListElement: specialityGroups.map((group) => ({
            "@type": "OfferCatalog",
            name: group.title,
            description: group.intro,
            itemListElement: group.items
              .filter((item) => !item.extra)
              .map((item) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: item.title,
                  description: item.text,
                },
              })),
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${seoConfig.canonicalBase}/#website`,
        url: seoConfig.canonicalBase,
        name: site.name,
        inLanguage: "en-AU",
        publisher: {
          "@id": `${seoConfig.canonicalBase}/#business`,
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${seoConfig.canonicalBase}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
