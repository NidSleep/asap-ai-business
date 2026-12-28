import { Guide } from "@/components/site/guides";
import { pageMetadata } from "@/lib/seo";
import { Schema } from "../../site-root";

export const metadata = pageMetadata("zh", "whatsapp-automation");

export default function Page() {
  return <><Schema lang="zh" topic="whatsapp-automation" /><Guide lang="zh" topic="whatsapp-automation" /></>;
}