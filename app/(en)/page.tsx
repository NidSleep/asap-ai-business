import Landing from "@/components/site/landing";
import { GuideLinks } from "@/components/site/guides";
import { Schema } from "../site-root";

export default function Page() {
  return <><Schema lang="en" /><Landing links={<GuideLinks lang="en" />} /></>;
}
