import { SiteRoot, viewport } from "../site-root";
import { pageMetadata } from "@/lib/seo";

export { viewport };
export const metadata = pageMetadata("ms");

export default function MalayLayout({ children }: LayoutProps<"/ms">) {
  return <SiteRoot lang="ms">{children}</SiteRoot>;
}
