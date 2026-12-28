import Image from "next/image";
import { guidePath, guides, topics, type Topic } from "@/lib/guides";
import { locales, type Lang } from "@/lib/locales";
import { demo } from "@/lib/content";
import { DemoLink, DemoHint } from "./demo-link";

const link = "inline-flex min-h-11 items-center text-sm font-semibold text-brand-strong underline-offset-4 hover:underline focus-visible:outline-2";

export function GuideLinks({ lang, current, salesOnly = false }: { lang: Lang; current?: Topic; salesOnly?: boolean }) {
  return (
    <nav aria-label={salesOnly ? (lang === "zh" ? "销售指南" : "Sales guides") : (lang === "zh" ? "实用指南" : "Guides")}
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
  const cn = lang === "zh", other = cn ? "en" : "zh";
  const copy = guides[topic][lang];
  return (
    <div className="mx-auto max-w-6xl px-safe text-ink">
      <a href="#main" className="sr-only focus:not-sr-only">{cn ? "跳到主要内容" : "Skip to main content"}</a>
      <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border">
        <a href={locales[lang].path}><Image width={724} height={160} className="w-40" src="/tronsales-light.png" alt="TronSales" loading="eager" /></a>
        <a className={link} href={guidePath(other, topic)} hrefLang={locales[other].html} lang={locales[other].html}>{locales[other].label}</a>
      </header>
      <main id="main" tabIndex={-1} className="grid gap-12 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20 lg:py-20">
        <div>
          <nav aria-label={cn ? "当前位置" : "Breadcrumb"} className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
            <a href={locales[lang].path} className={link}>TronSales</a><span aria-hidden="true">/</span><span aria-current="page">{copy.label}</span>
          </nav>
          <h1 className="mt-6 max-w-2xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">{copy.question}</h1>
          <p className="mt-6 text-pretty text-xl text-ink-soft">{copy.answer}</p>
          <DemoLink intent={topic === "privacy" ? "privacy" : "demo"} size="lg" className="mt-8 text-base font-semibold">{topic === "privacy" ? (cn ? "联系 TronSales" : "Contact TronSales") : demo[lang]}</DemoLink>
          <DemoHint className="mt-3" />
          {topic === "pricing" && (
            <a className={`${link} mt-4`} href={guidePath(lang, "whatsapp-automation")}>
              {cn ? "看 WhatsApp 报价后跟进示例" : "See a WhatsApp follow-up example"} →
            </a>
          )}
          {topic === "whatsapp-automation" && (
            <a className={`${link} mt-4`} href={guidePath(lang, "pricing")}>
              {cn ? "查看价格，算算每月几单能回本" : "Check pricing and calculate your break-even point"} →
            </a>
          )}
        </div>
        <article aria-label={copy.label} className="flex flex-col gap-10 lg:pt-16">
          {copy.sections.map(([question, answer]) => (
            <section key={question}>
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight">{question}</h2>
              <p className="mt-3 text-pretty text-lg text-muted-foreground">{answer}</p>
            </section>
          ))}
        </article>
      </main>
      <footer className="border-t border-border py-6"><GuideLinks lang={lang} current={topic} /></footer>
    </div>
  );
}
