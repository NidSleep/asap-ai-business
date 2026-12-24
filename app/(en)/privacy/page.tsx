import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("en", "privacy");

export default function Page() {
  return <><Schema lang="en" topic="privacy" /><Guide lang="en" topic="privacy" /></>;
}
