import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "park" | "collar" | "sos";
  className?: string;
}) {
  const tones = {
    neutral: "bg-[var(--line)] text-ink-2",
    park: "bg-park-soft text-park",
    collar: "bg-[color-mix(in_oklab,var(--collar)_14%,transparent)] text-collar",
    sos: "bg-[color-mix(in_oklab,var(--sos)_14%,transparent)] text-sos",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-medium whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
