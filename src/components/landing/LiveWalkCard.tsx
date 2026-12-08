"use client";

import { WalkMap, routeViewBox } from "@/components/demo/WalkMap";
import { EVENT_ICON, EVENT_TONE } from "@/components/demo/eventIcons";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { DOGS, ROUTES, WALKERS } from "@/lib/data";
import { clock, km, pace } from "@/lib/format";
import { pointAt, toPath, type Polyline } from "@/lib/route";
import { useAspect } from "@/lib/useAspect";
import { useWalkSimulation } from "@/lib/useWalkSimulation";
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { memo, useEffect, useMemo, useRef } from "react";

const walker = WALKERS[0];
const dog = DOGS[0];

/** The map itself never changes while the walk plays, so it renders once. */
const StaticMap = memo(WalkMap);

/**
 * The walked trail and the walker, drawn over the static map. Distance runs through a
 * critically damped spring, so the walker eases into each stop and out of it again
 * instead of halting on a single frame, and nothing here re-renders React per frame.
 */
function WalkOverlay({ route, distance, viewBox }: { route: Polyline; distance: number; viewBox: string }) {
  const reduce = useReducedMotion();
  const dist = useSpring(distance, { stiffness: 60, damping: 18, restDelta: 0.05 });
  const last = useRef(distance);

  useEffect(() => {
    // The loop restarting (or reduced motion) moves the walker without a tween.
    if (reduce || distance < last.current - 50) dist.jump(distance);
    else dist.set(distance);
    last.current = distance;
  }, [distance, dist, reduce]);

  const drawn = useTransform(dist, (d) => Math.max(0.0001, d / route.length));
  const x = useTransform(dist, (d) => pointAt(route, d).point.x);
  const y = useTransform(dist, (d) => pointAt(route, d).point.y);
  const d = useMemo(() => toPath(route.points), [route]);
  const s = 1.1;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full"
      aria-hidden
    >
      {/* a soft under-stroke stands in for a blur filter, which would repaint every frame */}
      <motion.path
        d={d}
        fill="none"
        stroke="var(--park)"
        strokeOpacity={0.22}
        strokeWidth={26 * s}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: drawn }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="var(--park)"
        strokeWidth={10 * s}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: drawn }}
      />
      {/* moved by transform, not cx/cy: Safari doesn't animate SVG geometry as CSS */}
      <motion.g style={{ x, y }} data-walker>
        <circle r={40 * s} fill="var(--ball)" opacity={0.28} className="marker-breathe" />
        <circle r={19 * s} fill="var(--park)" stroke="var(--map-road)" strokeWidth={5 * s} />
        <circle r={6.5 * s} fill="var(--ball)" />
      </motion.g>
    </svg>
  );
}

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
      <StaticMap
        route={model.route}
        viewBox={viewBox}
        scale={1.1}
        labelScale={0.6}
        labels={aspect > 1.1}
        className="absolute inset-0 size-full"
        title="Live preview of a dog walk around Defence Colony Park"
      />
      <WalkOverlay route={model.route} distance={snapshot.distance} viewBox={viewBox} />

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
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.99, transition: { duration: 0.35, ease: [0.4, 0, 1, 1] } }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
