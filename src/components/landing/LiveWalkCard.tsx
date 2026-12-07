"use client";

import { WalkMap, routeViewBox } from "@/components/demo/WalkMap";
import { EVENT_ICON, EVENT_TONE } from "@/components/demo/eventIcons";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { DOGS, ROUTES, WALKERS } from "@/lib/data";
import { clock, km, pace } from "@/lib/format";
import { useAspect } from "@/lib/useAspect";
import { useWalkSimulation } from "@/lib/useWalkSimulation";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef } from "react";

const walker = WALKERS[0];
const dog = DOGS[0];

/** A self-running walk on a small map: the hero's picture. */
export function LiveWalkCard({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const aspect = useAspect(frame, 1.6);
  const { model, snapshot } = useWalkSimulation({ duration: 45, loop: true, startAt: 560, initialSpeed: 1.2 });
  const viewBox = useMemo(() => routeViewBox(ROUTES[45], 90, aspect), [aspect]);
  const latest = snapshot.fired[snapshot.fired.length - 1];
  const LatestIcon = latest ? EVENT_ICON[latest.def.kind] : null;

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)}>
      <WalkMap
        route={model.route}
        walked={snapshot.distance}
        marker={{ at: snapshot.position, heading: snapshot.heading }}
        viewBox={viewBox}
        scale={1.1}
        labelScale={0.6}
        labels={aspect > 1.1}
        className="absolute inset-0 size-full"
        title="Live preview of a dog walk around Defence Colony Park"
      />

      <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
        <div className="glass-strong flex items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5">
          <Avatar initials={walker.initials} hue={walker.hue} size={36} />
          <div className="leading-tight">
            <p className="text-[14px] font-semibold">
              {walker.name.split(" ")[0]} is walking {dog.name}
            </p>
            <p className="flex items-center gap-1.5 text-caption text-mute">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-park opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-park" />
              </span>
              {snapshot.status}
            </p>
          </div>
        </div>

        <div className="hidden sm:block" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {latest && LatestIcon && (
              <motion.div
                key={latest.def.id}
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="glass-strong flex max-w-[260px] items-center gap-3 rounded-[18px] p-2.5 pr-4"
              >
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full", EVENT_TONE[latest.def.kind])}>
                  <LatestIcon className="size-[18px]" />
                </span>
                <span className="text-[14px] leading-snug font-medium">{latest.def.title}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <dl className="glass-strong absolute inset-x-3 bottom-3 grid grid-cols-3 rounded-[20px] px-2 py-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px] sm:px-3">
        {[
          { label: "Elapsed", value: clock(snapshot.elapsed) },
          { label: "Distance", value: `${km(snapshot.distance)} km` },
          { label: "Pace", value: snapshot.livePace ? `${pace(snapshot.livePace)} /km` : "Paused" },
        ].map((s, i) => (
          <div key={s.label} className={cn("px-2 sm:px-3", i > 0 && "border-l border-[var(--line)]")}>
            <dt className="text-caption text-mute">{s.label}</dt>
            <dd className="tabular font-display text-[19px] font-semibold tracking-[-0.02em] whitespace-nowrap sm:text-[22px]">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
