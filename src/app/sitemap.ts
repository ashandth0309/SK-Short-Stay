import type { MetadataRoute } from "next";

import {
  siteOrigin,
  indexingEnabled,
} from "@/config/seo";

const publicRoutes = [
  "/",
  "/the-stay",
  "/gallery",
  "/location",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled || !siteOrigin) {
    return [];
  }

  return publicRoutes.map((route) => ({
    url: new URL(route, siteOrigin).toString(),
  }));
}
