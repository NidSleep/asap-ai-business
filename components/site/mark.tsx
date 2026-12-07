import { cn } from "@/lib/utils";

/** Typographic initial for compact slots; not a commissioned logo. */
export function WaveMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 18" aria-hidden="true" focusable="false" className={cn("h-[17px] w-[22px] shrink-0 overflow-visible", className)}>
      <text x="12" y="15" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontSize="18" fontWeight="600">T</text>
    </svg>
  );
}
