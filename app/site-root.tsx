import { Measurement } from "@/components/site/measurement";
import type { Topic } from "@/lib/guides";
import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { LangProvider, type Lang } from "@/lib/i18n";
import { locales } from "@/lib/locales";
import { searchGraph } from "@/lib/seo";
import "./globals.css";

const display = localFont({
  src: "./fonts/bricolage-latin.woff2", weight: "600 800",
  variable: "--font-bricolage", display: "swap",
});
const text = localFont({
  src: "./fonts/instrument-latin.woff2", weight: "400 700",
  variable: "--font-instrument", display: "swap",
});
// One variable subset for the site's actual CJK characters. Native system
// fonts in globals.css cover new characters until the subset is refreshed.
const chinese = localFont({
  src: "./fonts/noto-sc.woff2", weight: "100 900", preload: false,
  variable: "--font-noto-sc", display: "swap", adjustFontFallback: false,
});

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export function SiteRoot({ children, lang }: { children: ReactNode; lang: Lang }) {
  return (
    <html lang={locales[lang].html} className={`${display.variable} ${text.variable} ${chinese.variable} antialiased`}>
      <body className="min-h-dvh">
        <LangProvider lang={lang}>{children}</LangProvider>
        <Measurement lang={lang} />
      </body>
    </html>
  );
}
export function Schema({ lang, topic }: { lang: Lang; topic?: Topic }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(searchGraph(lang, topic)).replace(/</g, "\\u003c") }}
    />
  );
}