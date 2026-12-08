"use client";

import { ReportCard, type ReportStats } from "@/components/demo/ReportCard";
import { WalkMap, routeViewBox, type MapPin } from "@/components/demo/WalkMap";
import { WalkerCard } from "@/components/demo/WalkerCard";
import { EVENT_ICON } from "@/components/demo/eventIcons";
import { cn } from "@/lib/cn";
import { DOGS, ROUTES, WALKERS, WALK_EVENTS, type WalkEventKind } from "@/lib/data";
import { clock, km } from "@/lib/format";
import { pointAt, polyline, toPath } from "@/lib/route";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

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

/*
  Choreography, as fractions of the pinned track's scroll:
  each scene owns a third, scenes crossfade over FADE on either side of a boundary,
  and each scene's own motion finishes well before its exit so it rests in place for a beat.
*/
const FADE = 0.05;
const BOUNDS = [0, 1 / 3, 2 / 3, 1];
const ROUTE_DRAW: [number, number] = [0.03, 0.27];
const CARD_FAN: [number, number] = [0.37, 0.6];
const REPORT_RISE: [number, number] = [0.66, 0.78];

const SAMPLE_STATS: ReportStats = { distance: 2095, seconds: 45 * 60, water: 150, pee: 1, poop: 1, photos: 2 };
const ROUTE = polyline(ROUTES[45]);
const ROUTE_PATH = toPath(ROUTE.points);
const ROUTE_VIEWBOX = routeViewBox(ROUTES[45], 150, 1);
const PIN_EVENTS = WALK_EVENTS.filter((e) => ["pee", "water", "photo", "poop"].includes(e.kind));
const PIN_TINT: Partial<Record<WalkEventKind, string>> = {
  pee: "#ca8a04",
  water: "#2563eb",
  photo: "var(--collar)",
  poop: "var(--ink-2)",
};

/**
 * Opacity and drift for scene i. The outgoing scene finishes leaving at the boundary
 * before the next one starts arriving, so two scenes never sit on top of each other.
 */
function sceneKeys(i: number) {
  const start = BOUNDS[i];
  const end = BOUNDS[i + 1];
  const first = i === 0;
  const last = i === SCENES.length - 1;
  const input = first ? [0, end - FADE, end] : last ? [start, start + FADE, 1] : [start, start + FADE, end - FADE, end];
  const shape = first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0];
  return { input, shape, first, last };
}

function useSceneStyle(p: MotionValue<number>, i: number, drift: number) {
  const { input, shape, first, last } = sceneKeys(i);
  const yOut = first ? [0, 0, -drift] : last ? [drift, 0, 0] : [drift, 0, 0, -drift];
  const opacity = useTransform(p, input, shape);
  const y = useTransform(p, input, yOut);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return { opacity, y, visibility };
}

/* ───────────────────────── Scene 1: route ───────────────────────── */

function Pin({ draw, at, kind }: { draw: MotionValue<number>; at: number; kind: WalkEventKind }) {
  const { point } = pointAt(ROUTE, at * ROUTE.length);
  const scale = useTransform(draw, [at - 0.005, at + 0.04], [0.4, 1]);
  const opacity = useTransform(draw, [at - 0.005, at + 0.03], [0, 1]);
  const Icon = EVENT_ICON[kind];
  return (
    <motion.g style={{ opacity, scale, x: point.x, y: point.y }}>
      <circle r={30} fill="var(--map-road)" stroke={PIN_TINT[kind]} strokeWidth={4} />
      <foreignObject x={-15} y={-15} width={30} height={30}>
        <Icon width={30} height={30} color={PIN_TINT[kind]} strokeWidth={2.2} aria-hidden />
      </foreignObject>
    </motion.g>
  );
}

function RouteStage({ draw }: { draw: MotionValue<number> }) {
  const cx = useTransform(draw, (v) => pointAt(ROUTE, v * ROUTE.length).point.x);
  const cy = useTransform(draw, (v) => pointAt(ROUTE, v * ROUTE.length).point.y);
  const distance = useTransform(draw, (v) => `${km(v * ROUTE.length)} km`);
  const elapsed = useTransform(draw, (v) => clock(v * 45 * 60));

  return (
    <div className="glass relative overflow-hidden rounded-[30px] p-2">
      <div className="relative aspect-square w-full overflow-hidden rounded-[24px]">
        <WalkMap
          route={ROUTE}
          viewBox={ROUTE_VIEWBOX}
          scale={1.5}
          labelScale={1.1}
          className="absolute inset-0 size-full"
          title="A 45-minute route around Defence Colony Park traced on the map"
        >
          {/* trail: a soft underlay plus the crisp line, both drawn by scroll */}
          <motion.path
            d={ROUTE_PATH}
            fill="none"
            stroke="var(--park)"
            strokeOpacity={0.22}
            strokeWidth={34}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: draw }}
          />
          <motion.path
            d={ROUTE_PATH}
            fill="none"
            stroke="var(--park)"
            strokeWidth={13}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: draw }}
          />
          {PIN_EVENTS.map((e) => (
            <Pin key={e.id} draw={draw} at={e.at} kind={e.kind} />
          ))}
          {/* walker, moved by transform: Safari doesn't animate SVG cx/cy as CSS */}
          <motion.g style={{ x: cx, y: cy }}>
            <circle r={44} fill="var(--park)" opacity={0.16} />
            <circle r={22} fill="var(--park)" stroke="var(--map-road)" strokeWidth={7} />
            <circle r={8} fill="var(--ball)" />
          </motion.g>
        </WalkMap>

        <dl className="glass-strong absolute right-4 bottom-4 left-4 grid grid-cols-2 rounded-[18px] px-4 py-3">
          <div>
            <dt className="text-caption text-mute">Elapsed</dt>
            <motion.dd className="tabular font-display text-[22px] font-semibold tracking-[-0.02em]">{elapsed}</motion.dd>
          </div>
          <div className="border-l border-[var(--line)] pl-4">
            <dt className="text-caption text-mute">Distance</dt>
            <motion.dd className="tabular font-display text-[22px] font-semibold tracking-[-0.02em]">{distance}</motion.dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ───────────────────────── Scene 2: walkers ───────────────────────── */

const FAN = [
  { y: 0, rotate: -1.2, scale: 1, opacity: 1 },
  { y: 64, rotate: 2.4, scale: 0.93, opacity: 0.8 },
  { y: 122, rotate: -3.2, scale: 0.86, opacity: 0.55 },
];

function FannedCard({ fan, i }: { fan: MotionValue<number>; i: number }) {
  const target = FAN[i];
  const y = useTransform(fan, [0, 1], [i * 10, target.y]);
  const rotate = useTransform(fan, [0, 1], [0, target.rotate]);
  const scale = useTransform(fan, [0, 1], [1 - i * 0.04, target.scale]);
  const opacity = useTransform(fan, [0, 1], [i === 0 ? 1 : 0.4, target.opacity]);
  return (
    <motion.div
      className="absolute inset-x-[4%] top-[6%]"
      style={{ zIndex: WALKERS.length - i, y, rotate, scale, opacity, transformOrigin: "50% 0%" }}
      aria-hidden={i > 0}
    >
      <WalkerCard
        walker={WALKERS[i]}
        className={cn("bg-[color-mix(in_oklab,var(--ground)_93%,transparent)]!", i > 0 && "pointer-events-none")}
      />
    </motion.div>
  );
}

/* ───────────────────────── Static versions for phones ───────────────────────── */

function RouteStatic() {
  const pins: MapPin[] = PIN_EVENTS.map((e) => ({ id: e.id, kind: e.kind, at: pointAt(ROUTE, e.at * ROUTE.length).point }));
  const marker = pointAt(ROUTE, 0.82 * ROUTE.length);
  return (
    <div className="glass overflow-hidden rounded-[28px] p-2">
      <WalkMap
        route={ROUTE}
        walked={0.82 * ROUTE.length}
        pins={pins}
        marker={{ at: marker.point, heading: marker.heading }}
        viewBox={ROUTE_VIEWBOX}
        scale={1.5}
        labelScale={1.1}
        className="aspect-square w-full rounded-[22px]"
        title="A 45-minute route around Defence Colony Park traced on the map"
      />
    </div>
  );
}

function WalkersStatic() {
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[520px]">
      {WALKERS.map((w, i) => (
        <div
          key={w.id}
          className="absolute inset-x-[4%] top-[6%]"
          style={{
            zIndex: WALKERS.length - i,
            transform: `translateY(${FAN[i].y * 0.7}px) rotate(${FAN[i].rotate}deg) scale(${FAN[i].scale})`,
            opacity: FAN[i].opacity,
            transformOrigin: "50% 0%",
          }}
          aria-hidden={i > 0}
        >
          <WalkerCard walker={w} className="bg-[color-mix(in_oklab,var(--ground)_93%,transparent)]!" />
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */

function ProgressBar({ p, i }: { p: MotionValue<number>; i: number }) {
  const scaleX = useTransform(p, [BOUNDS[i], BOUNDS[i + 1]], [0, 1]);
  return (
    <li className="h-[3px] w-14 overflow-hidden rounded-full bg-[var(--line)]">
      <motion.span className="block h-full origin-left rounded-full bg-ink" style={{ scaleX }} />
    </li>
  );
}

function SceneText({ p, i }: { p: MotionValue<number>; i: number }) {
  const reduce = useReducedMotion();
  const { opacity, y, visibility } = useSceneStyle(p, i, reduce ? 0 : 28);
  const s = SCENES[i];
  return (
    <motion.div className="absolute inset-x-0 top-0" style={{ opacity, y, visibility }}>
      <h3 className="text-title font-bold">{s.title}</h3>
      <p className="mt-5 max-w-[30rem] text-[19px] leading-relaxed text-ink-2">{s.body}</p>
    </motion.div>
  );
}

function SceneVisual({ p, i, children }: { p: MotionValue<number>; i: number; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const { opacity, visibility } = useSceneStyle(p, i, 0);
  const { input, first, last } = sceneKeys(i);
  const scaleOut = first ? [1, 1, 0.97] : last ? [0.97, 1, 1] : [0.97, 1, 1, 0.97];
  const scale = useTransform(p, input, reduce ? scaleOut.map(() => 1) : scaleOut);
  return (
    <motion.div className="absolute inset-0 flex items-center justify-center" style={{ opacity, scale, visibility }}>
      {children}
    </motion.div>
  );
}

function PinnedShowcase() {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  // smooth the scroll signal so wheel steps glide instead of snapping
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6, restDelta: 0.0005 });
  const p = reduce ? scrollYProgress : smooth;

  const draw = useTransform(p, ROUTE_DRAW, [0, 1]);
  const fan = useTransform(p, CARD_FAN, [0, 1]);
  const rise = useTransform(p, REPORT_RISE, reduce ? [0, 0] : [36, 0]);

  return (
    <div ref={track} className="relative hidden h-[440vh] lg:block">
      <div className="sticky top-0 flex h-dvh items-center px-6 pt-16">
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center gap-16">
          <div>
            <ol className="mb-10 flex gap-2" aria-hidden>
              {SCENES.map((s, i) => (
                <ProgressBar key={s.id} p={p} i={i} />
              ))}
            </ol>
            <div className="relative min-h-[300px]">
              {SCENES.map((s, i) => (
                <SceneText key={s.id} p={p} i={i} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[min(100%,calc(100dvh-180px))]">
            <SceneVisual p={p} i={0}>
              <div className="w-full">
                <RouteStage draw={draw} />
              </div>
            </SceneVisual>
            <SceneVisual p={p} i={1}>
              <div className="relative h-[420px] w-full max-w-[520px]">
                {WALKERS.map((w, i) => (
                  <FannedCard key={w.id} fan={fan} i={i} />
                ))}
              </div>
            </SceneVisual>
            <SceneVisual p={p} i={2}>
              <motion.div className="w-full max-w-[520px]" style={{ y: rise }}>
                <ReportCard dog={DOGS[0]} walker={WALKERS[0]} stats={SAMPLE_STATS} />
              </motion.div>
            </SceneVisual>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseScroll() {
  return (
    <section id="how" aria-labelledby="how-title" className="relative">
      <h2 id="how-title" className="sr-only">
        How WALKR works
      </h2>

      {/* Desktop: a pinned stage that changes scene as you scroll */}
      <PinnedShowcase />

      {/* Phones and tablets: the same three stories, stacked */}
      <div className="space-y-20 px-4 py-16 sm:px-6 lg:hidden">
        {SCENES.map((s) => (
          <div key={s.id} className="mx-auto max-w-[560px]">
            <h3 className="text-title font-bold">{s.title}</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{s.body}</p>
            <div className="mt-8">
              {s.id === "route" && <RouteStatic />}
              {s.id === "walkers" && <WalkersStatic />}
              {s.id === "report" && (
                <ReportCard dog={DOGS[0]} walker={WALKERS[0]} stats={SAMPLE_STATS} className="mx-auto max-w-[520px]" />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
