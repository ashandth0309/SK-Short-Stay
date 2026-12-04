import type { Metadata } from "next";

export const siteName = "SK Short Stays";

export const siteTitle =
  "SK Short Stays | Furnished Short Stay in Colombo 06";

export const siteDescription =
  "Discover a welcoming furnished short-stay home in Colombo 06, Sri Lanka. Two bedrooms, Wi-Fi, kitchen facilities and direct booking enquiries from LKR 12,000 per day.";

function getSiteOrigin(): string | undefined {
  const configuredUrl = process.env.SITE_URL?.trim();

  if (!configuredUrl) return undefined;

  try {
    const url = new URL(configuredUrl);

    if (url.protocol !== "https:") {
      return undefined;
    }

    return url.origin;
  } catch {
    return undefined;
  }
}

export const siteOrigin = getSiteOrigin();

export const indexingEnabled =
  process.env.NODE_ENV === "production" &&
  process.env.SEO_INDEXING === "true" &&
  Boolean(siteOrigin);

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

export function createPageMetadata({
  title,
  description,
  path,
  image = "/images/brand/sk-short-stays-social.jpg",
}: PageSEO): Metadata {
  const canonical = siteOrigin
    ? new URL(path, siteOrigin).toString()
    : undefined;

  const imageUrl = siteOrigin
    ? new URL(image, siteOrigin).toString()
    : undefined;

  return {
    title: {
      absolute: title,
    },

    description,

    robots: defaultRobots,

    ...(canonical
      ? {
          alternates: {
            canonical,
          },
        }
      : {}),

    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      locale: "en_LK",

      ...(canonical
        ? { url: canonical }
        : {}),

      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                alt: "SK Short Stays furnished accommodation in Colombo",
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,

      ...(imageUrl
        ? { images: [imageUrl] }
        : {}),
    },
  };
}
