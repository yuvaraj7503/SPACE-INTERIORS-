import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

interface PageSEOParams {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-living.jpg",
}: PageSEOParams): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path === "/" ? "" : path}`;
  const fullTitle =
    path === "/"
      ? `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`
      : `${title} | ${SITE_CONFIG.shortName}`;

  const defaultKeywords = [
    "Interior Designers in Tamil Nadu",
    "Best Interior Design Company in Tamil Nadu",
    "SPACE INTERIORS PRIVATE LIMITED",
    "Luxury Home Interiors",
    "Home Interior Designers",
  ];

  return {
    title: fullTitle,
    description,
    keywords: Array.from(new Set([...keywords, ...defaultKeywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.url}${image}`,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_CONFIG.url}${image}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "InteriorDesignBusiness",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.shortName,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/logo.png`,
    image: `${SITE_CONFIG.url}/images/hero-living.jpg`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: SITE_CONFIG.serviceLocations.map((city) => ({
      "@type": "City",
      name: `${city}, Tamil Nadu`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:00",
      },
    ],
    sameAs: Object.values(SITE_CONFIG.social),
  };
}

export function getServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: params.serviceType,
    name: params.name,
    description: params.description,
    url: `${SITE_CONFIG.url}${params.path}`,
    provider: {
      "@type": "InteriorDesignBusiness",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: {
      "@type": "State",
      name: "Tamil Nadu, India",
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
