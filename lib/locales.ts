export const locales = {
  en: { path: "/", html: "en", label: "English", short: "EN", og: "en_MY" },
  zh: { path: "/zh", html: "zh-Hans", label: "中文", short: "中文", og: "zh_MY" },
  ms: { path: "/ms", html: "ms", label: "Bahasa Melayu", short: "BM", og: "ms_MY" },
} as const;

export type Lang = keyof typeof locales;
/** Every public language, in display order. English is the unmatched-language fallback. */
export const langs = Object.keys(locales) as Lang[];
