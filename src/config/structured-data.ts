import {
  siteName,
  siteDescription,
  siteOrigin,
} from "@/config/seo";

import { siteConfig } from "@/config/site";

export type StructuredData = Record<string, unknown>;

const context = "https://schema.org";

const address = {
  "@type": "PostalAddress",
  addressLocality: "Colombo 06",
  addressRegion: "Western Province",
  addressCountry: "LK",
};

function absoluteUrl(path: string): string | undefined {
  if (!siteOrigin) return undefined;

  return new URL(path, siteOrigin).toString();
}

/* ==========================================
   BUSINESS AND WEBSITE IDENTITY
========================================== */

export function getHomeStructuredData(): StructuredData {
  const organization: StructuredData = {
    "@type": "Organization",

    ...(siteOrigin
      ? {
          "@id": `${siteOrigin}/#organization`,
          url: absoluteUrl("/"),
        }
      : {}),

    name: siteName,
    ...(siteOrigin
  ? {
      logo: absoluteUrl(
        "/images/brand/sk-short-stays-logo.png"
      ),
    }
  : {}),

    description: siteDescription,

    telephone: "+94777956449",

    address,

    areaServed: {
      "@type": "City",
      name: "Colombo",
    },

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+94777956449",
      contactType: "reservations",
    },
  };

  const graph: StructuredData[] = [organization];

  if (siteOrigin) {
    graph.push({
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: absoluteUrl("/"),
      name: siteName,
      description: siteDescription,
      inLanguage: "en-LK",

      publisher: {
        "@id": `${siteOrigin}/#organization`,
      },
    });
  }

  return {
    "@context": context,
    "@graph": graph,
  };
}

/* ==========================================
   PROPERTY AND ACCOMMODATION DETAILS
========================================== */

export function getAccommodationStructuredData():
  StructuredData {

  return {
    "@context": context,
    "@type": "Accommodation",

    ...(siteOrigin
      ? {
          "@id": `${siteOrigin}/the-stay#residence`,
          url: absoluteUrl("/the-stay"),
        }
      : {}),

    name: "SK Short Stays Residence",

    description:
      `Furnished short-stay accommodation in Colombo 06, Sri Lanka. ` +
      `Two bedrooms, including one air-conditioned bedroom, ` +
      `one washroom, a furnished living area, kitchen facilities and Wi-Fi. ` +
      `Advertised daily rate: LKR ${siteConfig.dailyRate}. ` +
      `Final rates and availability are subject to confirmation.`,

    address,

    telephone: "+94777956449",

    numberOfBedrooms: 2,

    numberOfBathroomsTotal: 1,

    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Wi-Fi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Kitchen",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "One air-conditioned bedroom",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Furnished living area",
        value: true,
      },
    ],
  };
}

/* ==========================================
   BREADCRUMB NAVIGATION
========================================== */

const breadcrumbPaths: Record<string, string> = {
  "The Residence": "/the-stay",
  "Property Gallery": "/gallery",
  "Discover Colombo": "/location",
  "Reservations": "/contact",
  "Privacy Policy": "/privacy",
};

export function getBreadcrumbStructuredData(
  pageName: string
): StructuredData | null {
  const path = breadcrumbPaths[pageName];

  if (!path || !siteOrigin) {
    return null;
  }

  return {
    "@context": context,
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pageName,
        item: absoluteUrl(path),
      },
    ],
  };
}
