import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("zh", "privacy");

export default function Page() {
  return <><Schema lang="zh" topic="privacy" /><Guide lang="zh" topic="privacy" /></>;
}
