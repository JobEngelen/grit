import type { Metadata } from "next";
import { site, specialities } from "./site";

export const seoConfig = {
  siteName: site.name,
  canonicalBase: "https://gritlandscapes.com.au",
  locale: "en_AU",
  themeColor: "#f3efe6",
  author: "Cees, GRIT Landscapes",
  defaultTitle: "GRIT Landscapes | Stonework and Landscape Construction in Anglesea",
  defaultDescription:
    "Natural stonework and landscape construction in Anglesea and around. Stone cladding, dry stone walls, retaining walls, paving, steps and garden landscaping laid by hand.",
  defaultOgImage: {
    url: "/images/cees-thumbsup.png",
    width: 1200,
    height: 630,
    alt: "Cees from GRIT Landscapes beside a hand-laid natural stone wall",
  },
  keywords: [
    "GRIT Landscapes",
    "stonemason Anglesea",
    "stonework Anglesea",
    "landscape construction Anglesea",
    "stone cladding Surf Coast",
    "dry stone walls Victoria",
    "retaining walls Anglesea",
    "natural stone paving and steps",
    "garden landscaping Surf Coast",
    "sandstone granite bluestone masonry",
  ],
  areaServed: [
    "Anglesea",
    "Aireys Inlet",
    "Torquay",
    "Jan Juc",
    "Bellbrae",
    "Lorne",
    "Surf Coast",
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
        email: site.email,
        foundingDate: "2019",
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
          name: "Stonework and Landscaping Services",
          itemListElement: specialities.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.text,
            },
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
