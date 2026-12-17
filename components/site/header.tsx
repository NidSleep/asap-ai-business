"use client";

import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/motion/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/motion/tabs";
import Image from "next/image";
import { AGENT_URL, hero, nav } from "@/lib/content";
import { useLang, type Lang } from "@/lib/i18n";

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <Tabs value={lang} onValueChange={(v) => setLang(v as Lang)} variant="segment">
      <TabsList
        aria-label={lang === "zh" ? "语言" : "Language"}
        className="rounded-full bg-white/[0.06] p-1"
      >
        <TabsTrigger value="en" className="rounded-full px-3 text-xs" indicatorClassName="rounded-full">
          EN
        </TabsTrigger>
        <TabsTrigger value="zh" className="rounded-full px-3 text-xs" indicatorClassName="rounded-full">
          中文
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

export function Brand() {
  return (
    <a href="#top" aria-label="TronSales" className="inline-flex min-h-11 shrink-0 items-center">
      <Image
        src="/tronsales-dark.png"
        alt="tronsales.ai"
        width={724}
        height={160}
        loading="eager"
        className="h-auto w-[min(45vw,176px)] md:max-lg:w-[136px]"
      />
    </a>
  );
}

export function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-3 px-5 sm:px-8 md:max-lg:px-4 lg:gap-8">
        <Brand />
        <nav aria-label="Primary" className="hidden items-center gap-3 md:flex lg:gap-7">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] md:max-lg:text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <LangSwitch />
          <ButtonLink
            href={AGENT_URL}
            target="_blank"
            rel="noopener"
            size="sm"
            className="hidden h-9 px-4 text-[13px] sm:inline-flex"
          >
            {t(hero.cta)}
            <ArrowUpRight className="size-3.5" />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
