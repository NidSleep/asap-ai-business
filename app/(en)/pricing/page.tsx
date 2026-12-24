import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("en", "pricing");

export default function Page() {
  return <><Schema lang="en" topic="pricing" /><Guide lang="en" topic="pricing" /></>;
}
