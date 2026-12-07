"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { DOGS, HOME, WALKERS } from "@/lib/data";
import { inr } from "@/lib/format";
import type { Point } from "@/lib/route";
import { ChevronLeft, Loader2, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { AppFrame } from "../AppFrame";
import { WalkMap } from "../WalkMap";
import { ConfirmStep, bookingTotal } from "./ConfirmStep";
import { DogStep } from "./DogStep";
import { DurationStep } from "./DurationStep";
import type { Booking } from "./types";
import { WalkerStep } from "./WalkerStep";

const WALKER_POS: Record<string, Point> = {
  arjun: { x: 1200, y: 950 },
  priya: { x: 480, y: 480 },
  imran: { x: 700, y: 1260 },
};

const STEPS = [
  { title: "Who’s going for a walk?", cta: "Choose walk length" },
  { title: "How long, and when?", cta: "Choose a walker" },
  { title: "Pick your walker", cta: "Review booking" },
  { title: "Review and book", cta: "Book walk" },
] as const;

export function BookingFlow({
  top,
  booking,
  setBooking,
  onBooked,
  onSimulate,
}: {
  top: ReactNode;
  booking: Booking;
  setBooking: (fn: (b: Booking) => Booking) => void;
  onBooked: () => void;
  onSimulate: () => void;
}) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const reduce = useReducedMotion();
  const update = (b: Partial<Booking>) => setBooking((prev) => ({ ...prev, ...b }));

  function go(next: number) {
    setDir(next > step ? 1 : -1);
    setStep(next);
  }

  function primary() {
    if (step < STEPS.length - 1) return go(step + 1);
    setSubmitting(true);
    window.setTimeout(onBooked, 900);
  }

  const dog = DOGS.find((d) => d.id === booking.dogId) ?? DOGS[0];
  const { total } = bookingTotal(booking);
  const walkerPoints = Object.values(WALKER_POS);

  const panel = (
    <div>
      <div className="flex items-center justify-between gap-3 pt-1 lg:pt-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="-ml-2 flex h-11 items-center gap-1 rounded-full pr-3 pl-1.5 text-[15px] font-medium text-ink-2 hover:bg-[var(--line)] hover:text-ink"
          >
            <ChevronLeft className="size-5" aria-hidden /> Back
          </button>
        ) : (
          <span className="text-[15px] font-medium text-mute">Book a walk</span>
        )}
        <button
          type="button"
          onClick={onSimulate}
          className="flex h-11 items-center gap-1.5 rounded-full px-3.5 text-[15px] font-medium text-collar hover:bg-[color-mix(in_oklab,var(--collar)_10%,transparent)]"
        >
          <Zap className="size-4" aria-hidden /> Simulate a live walk
        </button>
      </div>

      <div className="mt-3 flex gap-1.5" aria-hidden>
        {STEPS.map((_, i) => (
          <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
            <motion.span
              className="block h-full rounded-full bg-collar"
              initial={false}
              animate={{ width: i <= step ? "100%" : "0%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
            />
          </span>
        ))}
      </div>
      <p className="mt-4 text-caption text-mute" aria-live="polite">
        Step {step + 1} of {STEPS.length}
      </p>

      <div className="relative mt-1 overflow-x-clip">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 36 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -36 * dir }}
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
          >
            <h1 className="mb-5 text-[28px] leading-[1.1] font-bold tracking-[-0.03em]">{STEPS[step].title}</h1>
            {step === 0 && <DogStep booking={booking} update={update} />}
            {step === 1 && <DurationStep booking={booking} update={update} />}
            {step === 2 && <WalkerStep booking={booking} update={update} />}
            {step === 3 && <ConfirmStep booking={booking} />}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-6 text-caption text-mute">Sample walkers and dogs. Nothing is charged in this demo.</p>
    </div>
  );

  const footer = (
    <Button
      size="lg"
      className="w-full"
      onClick={primary}
      disabled={submitting}
      aria-live="polite"
    >
      {submitting ? (
        <>
          <Loader2 className="size-5 animate-spin" aria-hidden /> Booking {dog.name}’s walk
        </>
      ) : step === STEPS.length - 1 ? (
        `Book walk for ${inr(total)}`
      ) : (
        STEPS[step].cta
      )}
    </Button>
  );

  return (
    <AppFrame
      top={top}
      panelLabel="Book a walk"
      defaultSnap="half"
      panel={panel}
      footer={footer}
      map={(fit) => {
        const { viewBox, upp } = fit([HOME, ...walkerPoints], 140);
        return (
          <WalkMap
            viewBox={viewBox}
            scale={upp * 0.85}
            labelScale={upp * 0.55}
            zone={{ center: HOME, radius: 620 }}
            className="size-full"
            title="Map of certified walkers near your home"
          >
            {WALKERS.map((w) => {
              const p = WALKER_POS[w.id];
              const selected = step >= 2 && booking.walkerId === w.id;
              const r = 20 * upp;
              return (
                <g key={w.id} transform={`translate(${p.x} ${p.y})`} className={cn("transition-opacity")}>
                  {selected && (
                    <line
                      x1={0}
                      y1={0}
                      x2={HOME.x - p.x}
                      y2={HOME.y - p.y}
                      stroke="var(--collar)"
                      strokeWidth={3 * upp}
                      strokeDasharray={`${6 * upp} ${6 * upp}`}
                    />
                  )}
                  {selected && <circle r={r * 1.9} fill="var(--collar)" opacity={0.16} className="marker-pulse" />}
                  <circle r={r + 3 * upp} fill={selected ? "var(--collar)" : "var(--map-road)"} />
                  <circle r={r} fill={w.hue[0]} />
                  <text
                    textAnchor="middle"
                    dy="0.35em"
                    fontSize={14 * upp}
                    fontWeight={700}
                    fill="#fff"
                    fontFamily="var(--font-sans)"
                  >
                    {w.initials}
                  </text>
                </g>
              );
            })}
          </WalkMap>
        );
      }}
    />
  );
}
