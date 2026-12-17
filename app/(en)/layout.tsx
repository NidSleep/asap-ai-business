import { SiteRoot, viewport } from "../site-root";
import { pageMetadata } from "@/lib/seo";

export { viewport };
export const metadata = pageMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteRoot lang="en">{children}</SiteRoot>;
}
