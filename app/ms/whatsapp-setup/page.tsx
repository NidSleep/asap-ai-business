import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("ms", "whatsapp-setup");

export default function Page() {
  return <><Schema lang="ms" topic="whatsapp-setup" /><Guide lang="ms" topic="whatsapp-setup" /></>;
}
