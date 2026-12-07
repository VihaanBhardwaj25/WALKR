"use client";

import { ReportCard, type ReportStats } from "@/components/demo/ReportCard";
import { WalkMap, routeViewBox, type MapPin } from "@/components/demo/WalkMap";
import { WalkerCard } from "@/components/demo/WalkerCard";
import { cn } from "@/lib/cn";
import { DOGS, ROUTES, WALKERS, WALK_EVENTS } from "@/lib/data";
import { pointAt, polyline } from "@/lib/route";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useMemo, useRef, useState } from "react";

const SCENES = [
  {
    id: "route",
    title: "Watch the whole walk, live.",
    body: "Your walker’s phone streams GPS every few seconds. You see the route as it’s walked, every stop along the way, and the moment your dog turns for home.",
  },
  {
    id: "walkers",
    title: "Walkers you’d trust with your keys.",
    body: "About one in five applicants becomes WALKR Certified. Each one passes eKYC, police verification, two reference checks, a five-day handling academy and six supervised walks.",
  },
  {
    id: "report",
    title: "A report card after every walk.",
    body: "Distance, pace, water and bathroom breaks, photos and a note from your walker, waiting for you when your dog is home.",
  },
] as const;

const SAMPLE_STATS: ReportStats = { distance: 2095, seconds: 45 * 60, water: 150, pee: 1, poop: 1, photos: 2 };
const route60 = polyline(ROUTES[60]);
const pinKinds = WALK_EVENTS.filter((e) => ["water", "photo", "pee", "poop"].includes(e.kind));

function RouteScene({ progress }: { progress: number }) {
  const walked = progress * route60.length;
  const pins: MapPin[] = pinKinds
    .filter((e) => e.at <= progress)
    .map((e) => ({ id: e.id, kind: e.kind, at: pointAt(route60, e.at * route60.length).point }));
  const marker = pointAt(route60, walked);
  const viewBox = useMemo(() => routeViewBox(ROUTES[60], 70, 1), []);
  return (
    <div className="glass overflow-hidden rounded-[28px] p-2">
      <WalkMap
        route={route60}
        walked={walked}
        pins={pins}
        marker={{ at: marker.point, heading: marker.heading }}
        viewBox={viewBox}
        scale={1.3}
        className="aspect-square w-full rounded-[22px]"
        title="A 60-minute route traced on the map, with water and photo stops"
      />
    </div>
  );
}

function WalkersScene({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[520px]">
      {WALKERS.map((w, i) => {
        const fan = active || reduce;
        return (
          <motion.div
            key={w.id}
            className="absolute inset-x-[6%] top-[10%]"
            style={{ zIndex: WALKERS.length - i }}
            initial={false}
            animate={{
              y: fan ? i * 34 : i * 12,
              scale: 1 - i * 0.06,
              rotate: fan ? (i === 0 ? -1.5 : i === 1 ? 2 : -2.5) : 0,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24, delay: i * 0.05 }}
            aria-hidden={i > 0}
          >
            <WalkerCard
              walker={w}
              className={cn("bg-[color-mix(in_oklab,var(--ground)_92%,transparent)]!", i > 0 && "pointer-events-none")}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

function ReportScene() {
  return <ReportCard dog={DOGS[0]} walker={WALKERS[0]} stats={SAMPLE_STATS} className="mx-auto max-w-[520px]" />;
}

export function ShowcaseScroll() {
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));

  const active = Math.min(SCENES.length - 1, Math.floor(p * SCENES.length));
  const routeProgress = Math.min(1, Math.max(0, p * SCENES.length * 1.1));

  return (
    <section id="how" aria-labelledby="how-title" className="relative">
      <h2 id="how-title" className="sr-only">
        How WALKR works
      </h2>

      {/* Desktop: a pinned stage that changes scene as you scroll */}
      <div ref={track} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 flex h-dvh items-center px-6">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center gap-16">
            <div className="relative">
              <ol className="mb-10 flex gap-2" aria-label="Scenes">
                {SCENES.map((s, i) => (
                  <li key={s.id} className="h-1 w-12 overflow-hidden rounded-full bg-[var(--line)]">
                    <span
                      className="block h-full rounded-full bg-ink transition-[width] duration-300"
                      style={{ width: i < active ? "100%" : i === active ? `${Math.max(8, (p * 3 - i) * 100)}%` : "0%" }}
                    />
                  </li>
                ))}
              </ol>
              <div className="relative min-h-[260px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={SCENES[active].id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-title font-bold">{SCENES[active].title}</h3>
                    <p className="mt-5 max-w-[30rem] text-[19px] leading-relaxed text-ink-2">{SCENES[active].body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={SCENES[active].id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 260, damping: 30 }}
                >
                  {active === 0 && <RouteScene progress={routeProgress} />}
                  {active === 1 && <WalkersScene active />}
                  {active === 2 && <ReportScene />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets: the same three stories, stacked */}
      <div className="space-y-20 px-4 py-16 sm:px-6 lg:hidden">
        {SCENES.map((s) => (
          <div key={s.id} className="mx-auto max-w-[560px]">
            <h3 className="text-title font-bold">{s.title}</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{s.body}</p>
            <div className="mt-8">
              {s.id === "route" && <RouteScene progress={0.85} />}
              {s.id === "walkers" && <WalkersScene active />}
              {s.id === "report" && <ReportScene />}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
