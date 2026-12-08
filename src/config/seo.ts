import type { Metadata } from "next";
import { property, indexingEnabled as propertyIndexing, photos, photoPath } from "./property";

export const siteName = property.name;
export const siteTitle = property.title;
export const siteDescription = property.description;
export const siteOrigin = property.url;
export const indexingEnabled = propertyIndexing;
export const defaultRobots: Metadata["robots"] = {
  index: indexingEnabled,
  follow: indexingEnabled,
  googleBot: {
    index: indexingEnabled,
    follow: indexingEnabled,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

interface PageSEO {
  title: string;
  description: string;
  path: string;
  image?: string;
}

// Only the homepage is canonical in the single-page release.
export function createPageMetadata({ title, description, image }: PageSEO): Metadata {
  const hero = photos.find(p => p.id === "living-room") ?? photos[0];
  const canonical = new URL("/", siteOrigin).href;
  const imageUrl = new URL(image ?? photoPath(hero), siteOrigin).href;
  return {
    metadataBase: new URL(siteOrigin),
    title: { absolute: title },
    description,
    applicationName: siteName,
    alternates: { canonical },
    robots: defaultRobots,
    formatDetection: { telephone: false },
    openGraph: {
      type: "website", siteName, title, description, url: canonical, locale: "en_LK",
      images: [{ url: imageUrl, alt: hero.alt, ...(!image ? { width: hero.width, height: hero.height } : {}) }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: imageUrl, alt: hero.alt }] },
  };
}

export const homeMetadata = createPageMetadata({ title: siteTitle, description: siteDescription, path: "/" });
