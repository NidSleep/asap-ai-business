import type { MetadataRoute } from "next";
import { languages, urls } from "@/lib/seo";

export const dynamic = "force-static";

// Only real canonical pages. Do not mark every build as a content change.
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(urls).map((url) => ({ url, alternates: { languages } }));
}
