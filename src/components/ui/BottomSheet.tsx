"use client";

import { cn } from "@/lib/cn";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { useEffect, useId, useRef, type ReactNode } from "react";

/**
 * A modal that rises from the bottom on phones and floats centred from 640px up.
 * Escape, the close button, the backdrop and a downward drag all dismiss it.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  description,
  children,
  tone = "default",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  tone?: "default" | "sos";
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => {
      const focusable = panelRef.current?.querySelector<HTMLElement>("[data-autofocus], button, textarea, input");
      focusable?.focus();
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), textarea, input, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.y > 120 || info.velocity.y > 600) onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-[rgb(8_14_18/0.38)] backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn(
              "glass-strong relative w-full max-w-[480px] rounded-t-[var(--radius-sheet)] px-5 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] sm:rounded-[var(--radius-sheet)] sm:px-6 sm:pt-5 sm:pb-6",
              "max-h-[88dvh] overflow-y-auto overscroll-contain",
            )}
            initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 38 }}
            drag={reduce ? false : "y"}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={onDragEnd}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[var(--line)] sm:hidden" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id={titleId} className={cn("text-[22px] leading-tight font-semibold tracking-[-0.02em]", tone === "sos" && "text-sos")}>
                  {title}
                </h2>
                {description && <p className="mt-1 text-[15px] text-mute">{description}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid size-11 shrink-0 place-items-center rounded-full text-mute hover:bg-[var(--line)] hover:text-ink"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
