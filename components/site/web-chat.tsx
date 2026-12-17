"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight, MessageCircleMore, RotateCcw, X } from "lucide-react";
import { DEMO, demoVia } from "@/lib/content";
import { useLang, type Lang } from "@/lib/i18n";
import styles from "./web-chat.module.css";

const copy = {
  en: {
    launch: "Chat with TronSales AI", short: "Chat", close: "Close chat", clear: "Clear chat",
    intro: "What would you like to know?", subtitle: "AI assistant",
    scope: "Ask about pricing, WhatsApp setup or how TronSales fits your business.",
    data: "Your questions go to OpenAI. OpenAI normally keeps abuse monitoring logs for up to 30 days. This site forgets the conversation after 30 minutes of inactivity.",
    caution: "Don’t share contact details, passwords or customer data. This chat won’t contact anyone or book an appointment automatically.",
    agree: "Agree and start chat", session: "Starting chat…", message: "Waiting for a reply…", reset: "Clearing chat…",
    log: "Conversation", me: "You", ask: "Ask about TronSales…", send: "Send", reminder: "AI can make mistakes.",
    expired: "Your session expired. Agree again to start a new chat.",
    private: "Please remove any personal or sensitive details before sending again.",
    limit: "Chat limit reached. Please try again later.",
    unavailable: "AI chat is unavailable. Please try again or use the link below.",
    failedReset: "Couldn’t confirm the chat was cleared. Please retry.",
    discard: "Discard draft", fallback: "Open Telegram", demo: "Book a demo",
  },
  zh: {
    launch: "咨询 TronSales AI", short: "咨询", close: "关闭聊天", clear: "清空对话",
    intro: "想了解什么？", subtitle: "AI 助手",
    scope: "可以问我价格、WhatsApp 接入方式，或 TronSales 是否适合你的业务。",
    data: "你的问题会发送给 OpenAI。OpenAI 通常会保留滥用监测日志，最长 30 天。连续 30 分钟没有互动后，本站的对话记忆会失效。",
    caution: "请勿提供联系方式、密码或客户资料。本次对话不会自动联系任何人或安排预约。",
    agree: "同意并开始对话", session: "正在启动对话…", message: "正在等待回复…", reset: "正在清空对话…",
    log: "对话记录", me: "你", ask: "输入你想了解的问题…", send: "发送", reminder: "AI 回答可能有误。",
    expired: "会话已过期，请重新同意后再开始对话。",
    private: "请删除个人或敏感资料后再发送。",
    limit: "已达对话上限，请稍后再试。",
    unavailable: "AI 对话暂时无法使用，请稍后重试或使用下方链接。",
    failedReset: "无法确认对话是否已清空，请重试。",
    discard: "丢弃草稿", fallback: "打开 Telegram", demo: "预约演示",
  },
};

type Action = "session" | "message" | "reset";
type Turn = { id: string; question: string; parts: string[] };
type State = {
  open: boolean; busy: Action | null; csrf: string; turns: Turn[];
  draft: string; error: string; expires: number;
  pending?: { text: string; id: string };
};
const initial: State = { open: false, busy: null, csrf: "", turns: [], draft: "", error: "", expires: 0 };
const limit = 600;
const idle = 30 * 60 * 1000;
const subscribe = () => () => {};

// No dead launcher in server HTML or when JavaScript is disabled.
export function WebChat() {
  const { lang } = useLang();
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  return ready ? <Chat key={lang} lang={lang} /> : null;
}

function Chat({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [state, setState] = useState(initial);
  const { open, busy, csrf, turns, draft, error, expires } = state;
  const panel = useRef<HTMLDialogElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const intro = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const active = useRef<AbortController | null>(null);

  useEffect(() => () => {
    active.current?.abort();
    active.current = null;
  }, []);

  useEffect(() => {
    const box = panel.current, view = window.visualViewport;
    if (!open || !box) return;
    const root = document.documentElement, previous = root.style.overflow;
    root.style.overflow = "hidden";
    const resize = () => {
      if (!view) return;
      box.style.setProperty("--height", `${view.height}px`);
      box.style.setProperty("--lift", `${Math.max(0, window.innerHeight - view.height - view.offsetTop)}px`);
    };
    resize();
    view?.addEventListener("resize", resize);
    view?.addEventListener("scroll", resize);
    return () => {
      root.style.overflow = previous;
      view?.removeEventListener("resize", resize);
      view?.removeEventListener("scroll", resize);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !panel.current?.open) return;
    (csrf ? field : intro).current?.focus({ preventScroll: true });
  }, [open, csrf]);

  useEffect(() => {
    const box = thread.current;
    if (open && box) box.scrollTop = box.scrollHeight;
  }, [open, turns, busy, error]);

  useEffect(() => {
    if (!expires || busy) return;
    const timer = window.setTimeout(() => {
      if (!active.current) setState(s => s.expires === expires ? { ...initial, open: s.open, error: c.expired } : s);
    }, Math.max(0, expires - Date.now()));
    return () => window.clearTimeout(timer);
  }, [busy, expires, c]);

  async function request(action: Action) {
    const text = draft.trim();
    // One synchronous lock across all actions, including while the dialog is closed.
    if (active.current || busy || !panel.current?.open) return;
    if (action === "session" ? !!csrf : !csrf) return;
    if (action === "message" && (!text || draft.length > limit)) return;
    if (expires && Date.now() >= expires) {
      setState({ ...initial, open, draft, error: c.expired });
      return;
    }
    const controller = new AbortController();
    active.current = controller;
    // Allow the 48s relay and 55s host deadlines to settle first.
    const timer = window.setTimeout(() => controller.abort(), 60000);
    let status = 0;
    try {
      // A missed reply may still have been processed. Only a new message needs a new ID.
      const id = action !== "message" ? "" : state.pending?.text === text ? state.pending.id : crypto.randomUUID();
      setState(s => ({ ...s, busy: action, error: "", pending: id ? { text, id } : s.pending }));
      const body = action === "session" ? { consent: true, lang } : action === "message" ? { text, requestId: id } : {};
      const response = await fetch(`/api/tronsales-web/${action}`, {
        method: "POST", credentials: "same-origin", cache: "no-store", redirect: "error",
        headers: { "Content-Type": "application/json", ...(csrf ? { "X-CSRF-Token": csrf } : {}) },
        body: JSON.stringify(body), signal: controller.signal,
      });
      status = response.status;
      if (status !== 200) throw new Error();
      const data: unknown = await response.json();
      if (active.current !== controller) return;
      if (controller.signal.aborted || !data || typeof data !== "object") throw new Error();
      const next = Date.now() + idle;
      if (action === "message") {
        const parts = "parts" in data ? data.parts : null;
        if (!Array.isArray(parts) || !parts.length || !parts.every(p => typeof p === "string" && p.trim())) throw new Error();
        setState(s => ({ ...s, busy: null, expires: next, draft: "", pending: undefined, turns: [...s.turns, { id, question: text, parts }] }));
      } else {
        const token = "csrf" in data ? data.csrf : null;
        if (typeof token !== "string" || !token.trim()) throw new Error();
        setState(s => ({ ...initial, open: s.open, csrf: token, expires: next, draft: action === "session" ? s.draft : "" }));
      }
    } catch {
      if (active.current !== controller) return;
      if (status === 410 && csrf) {
        setState(s => ({ ...initial, open: s.open, draft: s.draft, error: c.expired }));
      } else {
        const reason = status === 422 ? c.private : status === 429 ? c.limit : c.unavailable;
        setState(s => ({ ...s, busy: null, error: action === "reset" ? `${c.failedReset} ${reason}` : reason }));
      }
    } finally {
      window.clearTimeout(timer);
      if (active.current === controller) active.current = null;
    }
  }

  return (
    <div className={styles.widget} data-nosnippet="">
      <button ref={launch} type="button" className={styles.launch} aria-label={c.launch}
        aria-haspopup="dialog" aria-expanded={open} aria-controls="tron-chat"
        onClick={() => { panel.current?.showModal(); setState(s => ({ ...s, open: true })); }}>
        <MessageCircleMore size={24} aria-hidden="true" /><span>{c.short}</span>
      </button>
      <dialog id="tron-chat" ref={panel} className={styles.dialog} aria-labelledby="tron-chat-name"
        onClose={() => {
          if (panel.current?.open) return;
          setState(s => ({ ...s, open: false }));
          launch.current?.focus({ preventScroll: true });
        }}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className={styles.inner}>
          <div className={styles.bar}>
            <MessageCircleMore size={25} aria-hidden="true" />
            <div id="tron-chat-name"><strong>TronSales</strong><span>{c.subtitle}</span></div>
            {(csrf || draft) && <button type="button" title={csrf ? c.clear : c.discard} aria-label={csrf ? c.clear : c.discard}
              disabled={!!busy} onClick={() => csrf ? void request("reset") : setState(s => ({ ...s, draft: "" }))}>
              <RotateCcw size={18} aria-hidden="true" /></button>}
            <button type="button" title={c.close} aria-label={c.close} onClick={() => panel.current?.close()}>
              <X size={22} aria-hidden="true" /></button>
          </div>
          {!csrf ? (
            <div className={styles.notice}>
              <h2 ref={intro} tabIndex={-1}>{c.intro}</h2>
              <p>{c.scope}</p><div id="tron-privacy"><p>{c.data}</p><p>{c.caution}</p></div>
              {error && <p role="alert" className={styles.error}>{error}</p>}
              <button type="button" className={styles.agree} aria-describedby="tron-privacy" disabled={!!busy} onClick={() => void request("session")}>
                {busy ? c.session : c.agree}
              </button>
            </div>
          ) : (
            <div className={styles.thread} ref={thread} tabIndex={0} role="log" aria-label={c.log} aria-live="polite" aria-relevant="additions">
              {!turns.length && <p className={styles.reply}>{c.scope}</p>}
              {turns.map(turn => <div key={turn.id}>
                <p className={styles.question} dir="auto"><span className={styles.sr}>{c.me}: </span>{turn.question}</p>
                {turn.parts.map((part, i) => <p key={i} className={styles.reply} dir="auto"><span className={styles.sr}>TronSales AI: </span>{part}</p>)}
              </div>)}
              {busy && <p role="status" className={styles.pending}>{c[busy]}</p>}
              {error && <p role="alert" className={styles.error}>{error}</p>}
            </div>
          )}
          <div className={styles.footer}>
            {csrf && <form className={styles.entry} onSubmit={e => { e.preventDefault(); void request("message"); }}>
              <textarea ref={field} aria-label={c.ask} placeholder={c.ask} rows={1} maxLength={limit} value={draft}
                autoComplete="off" spellCheck={false} enterKeyHint="send" readOnly={!!busy}
                onChange={e => { const value = e.currentTarget.value; setState(s => ({ ...s, draft: value, error: "" })); }}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                    e.preventDefault(); if (!e.repeat) void request("message");
                  }
                }} />
              <button type="submit" aria-label={c.send} disabled={!!busy || !draft.trim() || draft.length > limit}>
                <ArrowUp size={21} aria-hidden="true" /></button>
            </form>}
            <div className={styles.links}>
              {csrf && <small>{draft.length > 500 ? `${draft.length} / ${limit}` : c.reminder}</small>}
              <a href={DEMO.url} target="_blank" rel="noopener noreferrer">
                {DEMO.via === "telegram" ? c.fallback : c.demo}<ArrowUpRight size={15} aria-hidden="true" />
                <span className={styles.sr}>{demoVia[DEMO.via].sr[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
