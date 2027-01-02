import type { MetadataRoute } from "next";
import { pagePaths } from "@/lib/seo";
import { topics } from "@/lib/guides";
import { langs } from "@/lib/locales";

export const dynamic = "force-static";

// Only real canonical pages. Do not mark every build as a content change.
export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...topics].flatMap((topic) => {
    const { url, alternates } = pagePaths(topic);
    return langs.map((lang) => ({ url: url[lang], alternates: { languages: alternates } }));
  });
}