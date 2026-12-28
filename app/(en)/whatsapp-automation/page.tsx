import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("en", "whatsapp-automation");

export default function Page() {
  return <><Schema lang="en" topic="whatsapp-automation" /><Guide lang="en" topic="whatsapp-automation" /></>;
}