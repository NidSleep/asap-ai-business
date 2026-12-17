export const locales = {
  en: { path: "/", html: "en", label: "English", og: "en_MY" },
  zh: { path: "/zh", html: "zh-Hans", label: "中文", og: "zh_MY" },
} as const;

export type Lang = keyof typeof locales;
