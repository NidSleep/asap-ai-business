import { SiteRoot, viewport } from "../site-root";
import { pageMetadata } from "@/lib/seo";

export { viewport };
export const metadata = pageMetadata("zh");

export default function ChineseLayout({ children }: LayoutProps<"/zh">) {
  return <SiteRoot lang="zh">{children}</SiteRoot>;
}
