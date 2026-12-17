"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Lang } from "./locales";

export type { Lang };
export type Copy = { en: string; zh: string };

type LangContextValue = { lang: Lang; t: (copy: Copy) => string };
const LangContext = createContext<LangContextValue | null>(null);

// The URL determines the language, including the original response, hydration,
// shared links and back/forward. Do not swap languages after the first paint.
export function LangProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  const value = useMemo(() => ({ lang, t: (copy: Copy) => copy[lang] }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
