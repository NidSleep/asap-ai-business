import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("ms", "whatsapp-automation");

export default function Page() {
  return <><Schema lang="ms" topic="whatsapp-automation" /><Guide lang="ms" topic="whatsapp-automation" /></>;
}