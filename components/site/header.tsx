"use client";

import { ArrowUpRight, Check, ChevronDown, Languages, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DemoLink } from "@/components/site/demo-link";
import Image from "next/image";
import { demo, nav, skip } from "@/lib/content";
import { guidePath, type Topic } from "@/lib/guides";
import { useLang, type Copy } from "@/lib/i18n";
import { langs, locales, type Lang } from "@/lib/locales";
import { cn } from "@/lib/utils";

// Keep crawlable hrefs and retain the user's campaign and section on switch.
function keepLocation(event: React.MouseEvent<HTMLAnchorElement>) {
  const link = event.currentTarget;
  link.search = window.location.search;
  link.hash = window.location.hash;
}

const langCopy = {
  group: "Language / 语言 / Bahasa",
  current: { en: "Language", zh: "语言", ms: "Bahasa" } as Copy,
};

const langHref = (code: Lang, topic?: Topic) => (topic ? guidePath(code, topic) : locales[code].path);

/**
 * Language picker, the way Stripe, Notion and Intercom do it: small text,
 * out of the way of "Book a demo". It lives in the footer, and on phones also
 * in the menu so it is reachable without scrolling the whole page. Each
 * option has a 44px tap area even though it reads as small text. Every link
 * keeps the current page (topic), query and section.
 */
export function LangSwitch({ className, topic }: { className?: string; topic?: Topic }) {
  const { lang } = useLang();
  return (
    <div role="group" aria-label={langCopy.group} className={cn("inline-flex flex-wrap items-center gap-1 text-[14px]", className)}>
      <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
      {langs.map((code, i) => (
        <span key={code} className="inline-flex items-center gap-1">
          {i > 0 ? <span className="text-muted-foreground/50" aria-hidden="true">·</span> : null}
          <a
            href={langHref(code, topic)}
            hrefLang={locales[code].html}
            lang={locales[code].html}
            onClick={keepLocation}
            aria-current={lang === code ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap px-1.5",
              lang === code
                ? "font-semibold text-ink"
                : "text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline",
            )}
          >
            {locales[code].label}
          </a>
        </span>
      ))}
    </div>
  );
}

/**
 * Compact header picker: a native <details> disclosure, so the three crawlable
 * links are in the served HTML and it opens without JavaScript. Script only
 * adds closing on Escape and on a tap outside.
 */
export function LangMenu({ className, topic }: { className?: string; topic?: Topic }) {
  const { lang, t } = useLang();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onPointer = (e: PointerEvent) => {
      if (el.open && !el.contains(e.target as Node)) el.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <details ref={ref} data-lang-menu="" className={cn("group relative", className)}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-2.5 text-sm font-medium text-ink transition-colors hover:bg-secondary focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
        <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">{t(langCopy.current)}: </span>
        <span className="sm:hidden">{locales[lang].short}</span>
        <span className="hidden sm:inline">{locales[lang].label}</span>
        <ChevronDown className="size-3.5 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
      </summary>
      <ul className="absolute right-0 top-full z-[60] mt-2 w-max min-w-44 rounded-2xl border border-border bg-white p-1.5 shadow-[0_18px_30px_-20px_rgb(22_19_31/0.35)]">
        {langs.map((code) => (
          <li key={code}>
            <a
              href={langHref(code, topic)}
              hrefLang={locales[code].html}
              lang={locales[code].html}
              onClick={keepLocation}
              aria-current={lang === code ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center justify-between gap-4 rounded-xl px-3 text-[15px] transition-colors hover:bg-secondary",
                lang === code ? "font-semibold text-ink" : "text-muted-foreground hover:text-ink",
              )}
            >
              {locales[code].label}
              {lang === code ? <Check className="size-4 text-brand-strong" aria-hidden="true" /> : null}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Brand() {
  return (
    <a href="#top" aria-label="TronSales" className="inline-flex min-h-11 shrink-0 items-center">
      <Image
        src="/tronsales-light.png"
        alt="TronSales"
        width={724}
        height={160}
        loading="eager"
        className="h-auto w-[clamp(114px,calc(100vw-226px),174px)] md:max-lg:w-[144px]"
      />
    </a>
  );
}

const menuCopy = {
  open: { en: "Open menu", zh: "打开菜单", ms: "Buka menu" },
  close: { en: "Close menu", zh: "关闭菜单", ms: "Tutup menu" },
};

/** Phones and small tablets: the section links and language, one tap away. */
function MobileMenu() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={t(open ? menuCopy.close : menuCopy.open)}
        className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-secondary"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="px-safe absolute inset-x-0 top-full border-b border-border bg-white pb-4 pt-2 shadow-[0_18px_30px_-20px_rgb(22_19_31/0.35)]"
          >
            <nav aria-label="Sections">
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center border-b border-border/70 text-[17px] font-medium text-ink"
                    >
                      {t(item.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <LangSwitch className="mt-2" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/80 backdrop-blur-xl">
      <a
        href="#main"
        className="absolute left-4 top-2 z-[60] -translate-y-20 rounded-full bg-ink px-4 py-2.5 text-[14px] font-semibold text-white focus-visible:translate-y-0"
      >
        {t(skip)}
      </a>
      <div className="relative mx-auto flex h-16 max-w-[1200px] items-center gap-2 px-safe md:gap-3 lg:gap-8">
        <Brand />
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex lg:gap-3">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-[15px] text-muted-foreground transition-colors hover:text-ink">
              {t(item.label)}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <LangMenu className="hidden xl:block" />
          {/* The one action that matters, on every screen size. 44px for touch, compact for a mouse. */}
          <DemoLink size="sm" className="h-11 whitespace-nowrap px-3.5 text-[13px] font-semibold pointer-fine:h-9 sm:px-4">
            {t(demo)}
            <ArrowUpRight className="size-3.5 max-[359px]:hidden" />
          </DemoLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
