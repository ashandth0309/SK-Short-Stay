import type { MetadataRoute } from "next";
import { siteOrigin, indexingEnabled } from "../config/seo";
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Crawlers must be able to read the preview page's noindex directive.
  return { rules: { userAgent: "*", allow: "/" }, ...(indexingEnabled ? { sitemap: new URL("/sitemap.xml", siteOrigin).href } : {}) };
}
