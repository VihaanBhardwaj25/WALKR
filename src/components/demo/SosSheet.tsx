"use client";

import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { Walker } from "@/lib/data";
import { Check, Loader2, MapPin, Phone, Stethoscope } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const HOLD_MS = 2000;

type Stage = "idle" | "holding" | "active";

export function SosSheet({ open, onClose, walker }: { open: boolean; onClose: () => void; walker: Walker }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);
  const [connected, setConnected] = useState(0);
  const [calling, setCalling] = useState(false);
  const raf = useRef(0);
  const start = useRef(0);
  const first = walker.name.split(" ")[0];

  useEffect(() => {
    if (!open) {
      cancelAnimationFrame(raf.current);
      const t = window.setTimeout(() => {
        setStage("idle");
        setProgress(0);
        setConnected(0);
        setCalling(false);
      }, 300);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (stage !== "active") return;
    const timers = [600, 1500, 2600].map((ms, i) => window.setTimeout(() => setConnected(i + 1), ms));
    return () => timers.forEach(window.clearTimeout);
  }, [stage]);

  function begin() {
    if (stage === "active") return;
    setStage("holding");
    start.current = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start.current) / HOLD_MS);
      setProgress(p);
      if (p >= 1) {
        setStage("active");
        try {
          navigator.vibrate?.(120);
        } catch {
          /* vibration is optional */
        }
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  function release() {
    if (stage !== "holding") return;
    cancelAnimationFrame(raf.current);
    setStage("idle");
    setProgress(0);
  }

  const steps = [
    { icon: MapPin, label: `${first}’s live location shared with the safety desk` },
    { icon: Stethoscope, label: "24×7 partner vet joining the call" },
    { icon: Phone, label: "Safety desk calling you" },
  ];

  const C = 2 * Math.PI * 46;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      tone="sos"
      title={stage === "active" ? "Help is on the way" : "Emergency SOS"}
      description={
        stage === "active"
          ? "The safety desk has your walk details and location."
          : "Hold the button for two seconds to alert the safety desk and a partner vet."
      }
    >
      {stage !== "active" ? (
        <div className="flex flex-col items-center py-4">
          <button
            type="button"
            data-autofocus
            onPointerDown={begin}
            onPointerUp={release}
            onPointerLeave={release}
            onPointerCancel={release}
            onKeyDown={(e) => {
              if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                e.preventDefault();
                begin();
              }
            }}
            onKeyUp={(e) => {
              if (e.key === " " || e.key === "Enter") release();
            }}
            onContextMenu={(e) => e.preventDefault()}
            aria-label="Hold for two seconds to send an SOS"
            className="relative grid size-[176px] touch-none place-items-center rounded-full select-none [-webkit-touch-callout:none]"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="46" fill="none" stroke="var(--sos)" strokeOpacity="0.15" strokeWidth="6" />
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="var(--sos)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - progress)}
              />
            </svg>
            <motion.span
              animate={{ scale: stage === "holding" ? 0.92 : 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="grid size-[128px] place-items-center rounded-full bg-sos text-[28px] font-bold text-white shadow-[0_20px_50px_-12px_var(--sos)]"
            >
              SOS
            </motion.span>
          </button>
          <p className="mt-5 text-[15px] text-mute" aria-live="polite">
            {stage === "holding" ? "Keep holding…" : "Press and hold"}
          </p>
        </div>
      ) : (
        <div>
          <ul className="space-y-3">
            {steps.map(({ icon: Icon, label }, i) => {
              const done = connected > i;
              return (
                <li key={label} className="flex items-center gap-3 rounded-[16px] bg-[var(--line)] p-3.5 text-[15px]">
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full",
                      done ? "bg-park text-white" : "bg-[color-mix(in_oklab,var(--sos)_14%,transparent)] text-sos",
                    )}
                  >
                    {done ? <Check className="size-4" strokeWidth={3} /> : <Icon className="size-4" />}
                  </span>
                  <span className="flex-1">{label}</span>
                  {!done && <Loader2 className="size-4 animate-spin text-mute" aria-label="In progress" />}
                </li>
              );
            })}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant="glass" onClick={() => setCalling((c) => !c)}>
              <Phone className="size-4" aria-hidden /> {calling ? `Calling ${first}…` : `Call ${first}`}
            </Button>
            <Button variant="ink" onClick={onClose}>
              I’m safe, cancel
            </Button>
          </div>
          <p className="mt-4 text-caption text-mute">
            Demo only: no one is contacted. In a real emergency in India, call 112.
          </p>
        </div>
      )}
    </BottomSheet>
  );
}
