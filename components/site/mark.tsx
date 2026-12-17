import Image from "next/image";
import { cn } from "@/lib/utils";

/** The adjacent copy already identifies TronSales to assistive technology. */
export function TronMark({ className }: { className?: string }) {
  return (
    <Image
      src="/tronsales-mark.png"
      alt=""
      width={252}
      height={184}
      className={cn("h-auto w-6 shrink-0", className)}
    />
  );
}
