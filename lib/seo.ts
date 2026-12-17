import type { Metadata } from "next";
import { locales, type Lang } from "./locales";

export const origin = "https://tronsales.ai";
export const urls = { en: origin + locales.en.path, zh: origin + locales.zh.path };
export const languages = { en: urls.en, "zh-Hans": urls.zh, "x-default": urls.en };

const copy = {
  en: {
    title: "TronSales | WhatsApp AI Sales Chatbot for Malaysia",
    description: "See how TronSales helps Malaysian teams answer WhatsApp, Instagram and Messenger enquiries, follow up with leads and book appointments. Compare plans in RM.",
  },
  zh: {
    title: "TronSales｜马来西亚 WhatsApp AI 销售助手与客户跟进",
    description: "TronSales 帮助马来西亚企业回复 WhatsApp、Instagram 和 Messenger 询问，跟进有意向的顾客、安排预约。查看中英文对话示例、马币参考价格，预约产品演示。",
  },
};

export function pageMetadata(lang: Lang): Metadata {
  const url = urls[lang];
  const image = { url: `${origin}/tronsales-social.png`, width: 1200, height: 630, alt: "TronSales" };
  return {
    metadataBase: new URL(origin),
    ...copy[lang],
    alternates: { canonical: url, languages },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      ...copy[lang], url, siteName: "TronSales", type: "website",
      locale: locales[lang].og, alternateLocale: locales[lang === "en" ? "zh" : "en"].og,
      images: [image],
    },
    twitter: { ...copy[lang], card: "summary_large_image", images: [image] },
  };
}

// Keep stable, domain-based identifiers across both public language versions.
// Plans are indicative only; do not claim ratings, guaranteed results or offers.
export function searchGraph(lang: Lang) {
  const url = urls[lang];
  const organization = { "@id": `${origin}/#organization` };
  const website = { "@id": `${origin}/#website` };
  const service = { "@id": `${origin}/#sales-assistant` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", ...organization,
        name: "TronSales", url: urls.en,
        logo: { "@type": "ImageObject", url: `${origin}/icon.png`, width: 192, height: 192 },
      },
      {
        "@type": "WebSite", ...website, name: "TronSales", url: urls.en,
        publisher: organization, inLanguage: [locales.en.html, locales.zh.html],
      },
      {
        "@type": "Service", ...service, name: "TronSales",
        serviceType: lang === "en" ? "AI sales assistant for WhatsApp, Messenger and Instagram" : "WhatsApp、Messenger 和 Instagram AI 销售助手",
        areaServed: { "@type": "Country", name: "Malaysia" }, provider: organization,
      },
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url,
        name: copy[lang].title, description: copy[lang].description,
        inLanguage: locales[lang].html, isPartOf: website, mainEntity: service,
      },
    ],
  };
}
