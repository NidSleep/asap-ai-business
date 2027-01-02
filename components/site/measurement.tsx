"use client";

import { useEffect, useState } from "react";
import { createChoice, createMeter, validId } from "@/lib/measurement.mjs";
import { guidePath } from "@/lib/guides";
import type { Lang } from "@/lib/locales";

const id = process.env.NEXT_PUBLIC_TRONSALES_META_PIXEL_ID;
const key = `tronsales:ads:v1:${id}`;
type Choice = "yes" | "no" | null;
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

function install() {
  const win = window as Window & { fbq?: Fbq; _fbq?: Fbq };
  if (win.fbq || win._fbq) throw new Error("Cannot mix measurement integrations");
  const fbq: Fbq = Object.assign((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }, { queue: [] as unknown[][], loaded: true, version: "2.0", push: undefined as unknown as Fbq });
  fbq.push = fbq;
  win.fbq = win._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.referrerPolicy = "no-referrer";
  document.head.appendChild(script);
  return fbq;
}

const copy: Record<Lang, Record<"blocked" | "settings" | "label" | "ask" | "privacy" | "no" | "yes", string>> = {
  en: {
    blocked: "Your browser could not save this choice. Measurement is off on this page.",
    settings: "Cookie settings", label: "Ad measurement",
    ask: "Allow Meta Pixel cookies to measure page views and WhatsApp clicks? You can book either way.",
    privacy: "Privacy", no: "Decline", yes: "Allow",
  },
  zh: {
    blocked: "浏览器无法保存选择，本页不会继续统计。",
    settings: "Cookie 设置", label: "广告衡量",
    ask: "允许 Meta Pixel 使用 Cookie 统计页面浏览和 WhatsApp 点击？拒绝也可以预约。",
    privacy: "隐私说明", no: "拒绝", yes: "同意",
  },
  ms: {
    blocked: "Pelayar anda tidak dapat menyimpan pilihan ini. Pengukuran dimatikan di halaman ini.",
    settings: "Tetapan kuki", label: "Pengukuran iklan",
    ask: "Benarkan kuki Meta Pixel mengukur paparan halaman dan klik WhatsApp? Anda tetap boleh tempah demo jika menolak.",
    privacy: "Privasi", no: "Tolak", yes: "Benarkan",
  },
};

const meter = createMeter(id, install);
const stored = createChoice(() => localStorage, key);
const choice = (): Choice => stored.read();

function sync(value: Choice) {
  try {
    meter.sync(value, location.href, document.referrer);
  } catch { /* Unavailable measurement must not interrupt a WhatsApp enquiry. */ }
}

export function Measurement({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const c = copy[lang];
  useEffect(() => {
    if (!validId(id) || location.origin !== "https://tronsales.ai") return;
    function restore() {
      setAvailable(true);
      const stored = choice();
      setOpen(stored === null && !location.pathname.endsWith("/privacy"));
      sync(stored);
    }
    function selected(e: MouseEvent) {
      if (!e.isTrusted || e.defaultPrevented || !(e.target instanceof Element)) return;
      const link = e.target.closest<HTMLAnchorElement>("a[data-wa-intent]");
      if (link?.origin !== "https://wa.me") return;
      try { meter.click(choice(), location.href, document.referrer, link.dataset.waIntent); }
      catch { /* Never prevent native navigation. */ }
    }
    function changed(e: StorageEvent) {
      if (e.key === null || e.key === key) restore();
    }
    restore();
    window.addEventListener("pageshow", restore);
    window.addEventListener("storage", changed);
    document.addEventListener("click", selected);
    return () => {
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("storage", changed);
      document.removeEventListener("click", selected);
    };
  }, []);
  if (!validId(id) || !available) return null;
  function choose(value: Choice) {
    const saved = stored.write(value ?? "no");
    sync(choice());
    setBlocked(!saved);
    // A decline always closes the panel (measurement is already off); an allow that
    // could not be saved stays open so the visitor sees why nothing changed.
    if (saved || value !== "yes") setOpen(false);
  }
  const btn = "min-h-11 flex-1 rounded-xl border border-brand-strong px-3 text-sm font-semibold text-brand-strong hover:underline active:scale-[0.98] focus-visible:outline-2";
  return (
    <div className="mx-auto max-w-6xl px-safe pb-6 text-sm text-ink" data-nosnippet>
      <p role="status" className={blocked ? "mb-2" : "sr-only"}>{blocked ? c.blocked : ""}</p>
      <button type="button" data-measure="settings" className="min-h-11 font-semibold underline underline-offset-4" aria-expanded={open} onClick={() => setOpen(!open)}>{c.settings}</button>
      {open && (
        <aside aria-label={c.label} className="fixed inset-x-4 bottom-4 z-50 ml-auto max-h-[70dvh] max-w-sm overflow-auto rounded-2xl border border-border bg-white p-4 shadow-lg">
          <p className="text-pretty">{c.ask}{" "}
            <a className="text-brand-strong underline" href={guidePath(lang, "privacy")}>{c.privacy}</a>
          </p>
          <div className="mt-3 flex gap-3">
            <button className={btn} type="button" data-measure="no" onClick={() => choose("no")}>{c.no}</button>
            <button className={btn} type="button" data-measure="yes" onClick={() => choose("yes")}>{c.yes}</button>
          </div>
        </aside>
      )}
    </div>
  );
}