import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("zh", "pricing");

export default function Page() {
  return <><Schema lang="zh" topic="pricing" /><Guide lang="zh" topic="pricing" /></>;
}
