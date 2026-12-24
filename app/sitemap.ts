import type { MetadataRoute } from "next";
import { pagePaths } from "@/lib/seo";
import { topics } from "@/lib/guides";

export const dynamic = "force-static";

// Only real canonical pages. Do not mark every build as a content change.
export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...topics].flatMap((topic) => {
    const { en, zh, alternates } = pagePaths(topic);
    return [en, zh].map((url) => ({ url, alternates: { languages: alternates } }));
  });
}