import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("en", "whatsapp-setup");

export default function Page() {
  return <><Schema lang="en" topic="whatsapp-setup" /><Guide lang="en" topic="whatsapp-setup" /></>;
}
