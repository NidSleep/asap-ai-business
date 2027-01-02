import Image from "next/image";
import { guidePath, guides, topics, type Topic } from "@/lib/guides";
import type { Copy } from "@/lib/i18n";
import { locales, type Lang } from "@/lib/locales";
import { demo, skip } from "@/lib/content";
import { DemoLink, DemoHint } from "./demo-link";
import { LangMenu, LangSwitch } from "./header";

const link = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-strong underline-offset-4 hover:underline focus-visible:outline-2";

const copy = {
  salesGuides: { en: "Sales guides", zh: "销售指南", ms: "Panduan jualan" },
  guides: { en: "Guides", zh: "实用指南", ms: "Panduan" },
  breadcrumb: { en: "Breadcrumb", zh: "当前位置", ms: "Anda di sini" },
  contact: { en: "Contact TronSales", zh: "联系 TronSales", ms: "Hubungi TronSales" },
  toAutomation: { en: "See a WhatsApp follow-up example", zh: "看 WhatsApp 报价后跟进示例", ms: "Lihat contoh susulan WhatsApp" },
  toPricing: { en: "Check pricing and calculate your break-even point", zh: "查看价格，算算每月几单能回本", ms: "Semak harga dan kira titik pulang modal anda" },
} satisfies Record<string, Copy>;

export function GuideLinks({ lang, current, salesOnly = false }: { lang: Lang; current?: Topic; salesOnly?: boolean }) {
  return (
    <nav aria-label={(salesOnly ? copy.salesGuides : copy.guides)[lang]}
      className={salesOnly ? "mt-6 flex flex-col items-start" : "flex flex-wrap items-center gap-x-6"}>
      {topics.filter(topic => topic !== current && (!salesOnly || topic !== "privacy")).map(topic => (
        <a className={link} key={topic} href={guidePath(lang, topic)}>
          {guides[topic][lang].label}{salesOnly && <span aria-hidden="true" className="ml-2">→</span>}
        </a>
      ))}
    </nav>
  );
}

export function Guide({ lang, topic }: { lang: Lang; topic: Topic }) {
  const page = guides[topic][lang];
  return (
    <div className="mx-auto max-w-6xl px-safe text-ink">
      <a href="#main" className="sr-only focus:not-sr-only">{skip[lang]}</a>
      <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border">
        <a href={locales[lang].path} className="shrink-0"><Image width={724} height={160} className="w-40" src="/tronsales-light.png" alt="TronSales" loading="eager" /></a>
        <LangMenu topic={topic} />
      </header>
      <main id="main" tabIndex={-1} className="grid gap-12 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20 lg:py-20">
        <div>
          <nav aria-label={copy.breadcrumb[lang]} className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
            <a href={locales[lang].path} className={link}>TronSales</a><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span>
          </nav>
          <h1 className="mt-6 max-w-2xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">{page.question}</h1>
          <p className="mt-6 text-pretty text-xl text-ink-soft">{page.answer}</p>
          <DemoLink intent={topic === "privacy" ? "privacy" : "demo"} size="lg" className="mt-8 text-base font-semibold">{topic === "privacy" ? copy.contact[lang] : demo[lang]}</DemoLink>
          <DemoHint className="mt-3" />
          {topic === "pricing" && (
            <a className={`${link} mt-4`} href={guidePath(lang, "whatsapp-automation")}>
              {copy.toAutomation[lang]} →
            </a>
          )}
          {topic === "whatsapp-automation" && (
            <a className={`${link} mt-4`} href={guidePath(lang, "pricing")}>
              {copy.toPricing[lang]} →
            </a>
          )}
        </div>
        <article aria-label={page.label} className="flex flex-col gap-10 lg:pt-16">
          {page.sections.map(([question, answer]) => (
            <section key={question}>
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight">{question}</h2>
              <p className="mt-3 text-pretty text-lg text-muted-foreground">{answer}</p>
            </section>
          ))}
        </article>
      </main>
      <footer className="flex flex-col gap-2 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
        <GuideLinks lang={lang} current={topic} />
        <LangSwitch topic={topic} />
      </footer>
    </div>
  );
}
