import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("zh", "whatsapp-setup");

export default function Page() {
  return <><Schema lang="zh" topic="whatsapp-setup" /><Guide lang="zh" topic="whatsapp-setup" /></>;
}
