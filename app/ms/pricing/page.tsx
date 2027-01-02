import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("ms", "pricing");

export default function Page() {
  return <><Schema lang="ms" topic="pricing" /><Guide lang="ms" topic="pricing" /></>;
}
