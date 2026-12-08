import type { MetadataRoute } from "next";
import { siteOrigin, indexingEnabled } from "../config/seo";
import { photos, photoPath } from "../config/property";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexingEnabled ? [{ url: new URL("/", siteOrigin).href, images: photos.map(photo => new URL(photoPath(photo), siteOrigin).href) }] : [];
}
