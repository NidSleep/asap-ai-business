import { guidePath, guides, type Topic } from "./guides";
import type { Metadata } from "next";
import { langs, locales, type Lang } from "./locales";
import { validNumber } from "./whatsapp.mjs";

export const origin = "https://tronsales.ai";
const byLang = <T,>(f: (lang: Lang) => T) => Object.fromEntries(langs.map((lang) => [lang, f(lang)])) as Record<Lang, T>;
export const urls = byLang((lang) => origin + locales[lang].path);

const copy = {
  en: {
    title: "TronSales | WhatsApp AI Sales Chatbot for Malaysia",
    description: "TronSales helps Malaysian teams answer WhatsApp sales questions, qualify enquiries and arrange demos. Compare DIY and Guided Launch pricing and check number setup.",
  },
  zh: {
    title: "TronSales｜马来西亚 WhatsApp AI 销售助手与客户跟进",
    description: "TronSales 帮助马来西亚企业回复 WhatsApp 咨询、了解顾客需求并安排演示。查看中英文对话示例、自助版与指导启动版参考价格，了解现有号码如何接入。",
  },
  ms: {
    title: "TronSales | Chatbot AI WhatsApp untuk Jualan di Malaysia",
    description: "TronSales bantu bisnes Malaysia balas pertanyaan jualan WhatsApp, kenal pasti keperluan pelanggan dan atur demo. Lihat harga DIY dan Pelancaran Berpandu.",
  },
};

// Describes the actual social image (logo mark and wordmark), not the product.
const imageAlt = {
  en: "TronSales logo and tronsales.ai wordmark",
  zh: "TronSales 标志与 tronsales.ai 字样",
  ms: "Logo TronSales dan tanda nama tronsales.ai",
};
// Matches visible copy (hero and footer); no ratings, outcomes or customer counts.
const about = {
  en: "TronSales is an AI sales system from Malaysia that answers WhatsApp, Messenger and Instagram enquiries, follows up with customers and reports why leads were lost.",
  zh: "TronSales 是来自马来西亚的 AI 销售系统，回复 WhatsApp、Messenger 和 Instagram 询问，跟进顾客，并分析客户流失的原因。",
  ms: "TronSales ialah sistem jualan AI dari Malaysia yang membalas pertanyaan WhatsApp, Messenger dan Instagram, membuat susulan dengan pelanggan dan melaporkan sebab lead terlepas.",
};
const serviceType = {
  en: "AI sales assistant for WhatsApp, Messenger and Instagram",
  zh: "WhatsApp、Messenger 和 Instagram AI 销售助手",
  ms: "Pembantu jualan AI untuk WhatsApp, Messenger dan Instagram",
};
const number = process.env.NEXT_PUBLIC_TRONSALES_WHATSAPP ?? "";

/** One canonical URL per language plus the reciprocal hreflang set (self included). */
export function pagePaths(topic?: Topic) {
  const url = byLang((lang) => (topic ? origin + guidePath(lang, topic) : urls[lang]));
  const alternates: Record<string, string> = Object.fromEntries(langs.map((lang) => [locales[lang].html, url[lang]]));
  alternates["x-default"] = url.en;
  return { url, alternates };
}

export function pageMetadata(lang: Lang, topic?: Topic): Metadata {
  const paths = pagePaths(topic);
  const url = paths.url[lang];
  const { title, description } = topic ? guides[topic][lang] : copy[lang];
  const image = { url: `${origin}/tronsales-social.png`, width: 1200, height: 630, alt: imageAlt[lang] };
  return {
    metadataBase: new URL(origin),
    // Stable URLs for search crawlers and browsers that request the root ICO.
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 96x96 192x192" },
        { url: "/icon.png", type: "image/png", sizes: "192x192" },
      ],
    },
    title, description,
    alternates: { canonical: url, languages: paths.alternates },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      title, description, url, siteName: "TronSales", type: "website",
      locale: locales[lang].og, alternateLocale: langs.filter((l) => l !== lang).map((l) => locales[l].og),
      images: [image],
    },
    twitter: { title, description, card: "summary_large_image", images: [image] },
  };
}

// Keep stable, domain-based identifiers across every public language version.
// Plans are indicative only; do not claim ratings, guaranteed results or offers.
export function searchGraph(lang: Lang, topic?: Topic) {
  const url = pagePaths(topic).url[lang];
  const info = topic ? guides[topic][lang] : copy[lang];
  const breadcrumb = { "@id": `${url}#breadcrumb` };
  const organization = { "@id": `${origin}/#organization` };
  const website = { "@id": `${origin}/#website` };
  const service = { "@id": `${origin}/#sales-assistant` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", ...organization,
        name: "TronSales", url: urls.en, description: about[lang],
        logo: { "@type": "ImageObject", url: `${origin}/icon.png`, width: 192, height: 192 },
        areaServed: { "@type": "Country", name: "Malaysia" },
        ...(validNumber(number) ? {
          contactPoint: {
            "@type": "ContactPoint", contactType: "sales", telephone: `+${number}`,
            url: `https://wa.me/${number}`, availableLanguage: ["English", "Chinese"],
            areaServed: "MY",
          },
        } : {}),
      },
      {
        "@type": "WebSite", ...website, name: "TronSales", alternateName: "tronsales.ai", url: urls.en,
        publisher: organization, inLanguage: langs.map((l) => locales[l].html),
      },
      {
        "@type": "Service", ...service, name: "TronSales",
        serviceType: serviceType[lang],
        areaServed: { "@type": "Country", name: "Malaysia" }, provider: organization,
      },
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url,
        name: info.title, description: info.description,
        inLanguage: locales[lang].html, isPartOf: website,
        ...(topic ? { breadcrumb, about: topic === "privacy" ? website : service } : { mainEntity: service }),
      },
      ...(topic ? [{
        "@type": "BreadcrumbList", ...breadcrumb,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "TronSales", item: urls[lang] },
          { "@type": "ListItem", position: 2, name: guides[topic][lang].label, item: url },
        ],
      }] : []),
    ],
  };
}