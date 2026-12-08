"use client";

import { cn } from "@/lib/cn";
import { motion, type Transition } from "motion/react";
import { useId, type ReactNode } from "react";

export type SegmentOption<T extends string> = { value: T; label: ReactNode };

export const spring = { type: "spring", stiffness: 400, damping: 32 } as const;

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  size = "md",
  transition = spring,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
  size?: "sm" | "md";
  /** how the selected pill travels between options */
  transition?: Transition;
}) {
  const id = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn("glass inline-flex rounded-full p-1", className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative flex-1 rounded-full font-medium transition-colors duration-200",
              size === "md" ? "h-11 px-5 text-[15px]" : "h-9 px-3.5 text-[14px]",
              active ? "text-ground" : "text-ink-2 hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                transition={transition}
                className="absolute inset-0 rounded-full bg-ink shadow-[0_6px_18px_-8px_rgb(0_0_0/0.5)]"
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
