import type { MetadataRoute } from "next";

import {
  siteOrigin,
  indexingEnabled,
} from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    ...(indexingEnabled && siteOrigin
      ? {
          sitemap: `${siteOrigin}/sitemap.xml`,
        }
      : {}),
  };
}
