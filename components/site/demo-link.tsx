"use client";

import type { ComponentProps, ReactNode } from "react";
import { ButtonLink } from "@/components/motion/button";
import { whatsappLink, demoVia, type DemoIntent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = Omit<ComponentProps<typeof ButtonLink>, "href" | "target" | "rel" | "children"> & {
  intent?: DemoIntent;
  children: ReactNode;
};

/**
 * Every "Book a demo" style button. Opens the current demo channel in a new
 * tab and tells screen-reader users where they are going, since the visible
 * label alone does not say. Caller props are spread first so they can never
 * replace the destination, intent label, target or rel.
 */
export function DemoLink({ children, intent = "demo", ...rest }: Props) {
  const { t, lang } = useLang();
  return (
    <ButtonLink {...rest} data-wa-intent={intent} href={whatsappLink(lang, intent)} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {t(demoVia.sr)}</span>
    </ButtonLink>
  );
}

/** One quiet line under the main buttons saying where they lead. */
export function DemoHint({ className }: { className?: string }) {
  const { t } = useLang();
  return <p className={cn("text-[13px] text-muted-foreground", className)}>{t(demoVia.hint)}</p>;
}