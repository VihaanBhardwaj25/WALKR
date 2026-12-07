"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { APPROACH, ROUTES, WALK_EVENTS, type Duration, type WalkEventDef } from "./data";
import { pointAt, polyline, type Point, type Polyline } from "./route";

/** Real seconds → simulated seconds at 1×. A 45-minute walk plays in 90 seconds. */
export const TIME_SCALE = 30;
const APPROACH_SPEED = 1.5; // m/s, a brisk walk to the door

type Segment =
  | { kind: "stop"; start: number; end: number; distance: number; event: WalkEventDef }
  | { kind: "move"; start: number; end: number; from: number; to: number };

export type WalkModel = {
  duration: Duration;
  approach: Polyline;
  route: Polyline;
  approachSeconds: number;
  walkSeconds: number;
  speed: number;
  segments: Segment[];
  eventTimes: { def: WalkEventDef; at: number }[];
  total: number;
};

export function buildWalkModel(duration: Duration): WalkModel {
  const approach = polyline(APPROACH);
  const route = polyline(ROUTES[duration]);
  const approachSeconds = approach.length / APPROACH_SPEED;
  const walkSeconds = duration * 60;
  const stopTotal = WALK_EVENTS.reduce((s, e) => s + e.stopSeconds, 0);
  const speed = route.length / (walkSeconds - stopTotal);

  const segments: Segment[] = [];
  const eventTimes: { def: WalkEventDef; at: number }[] = [];
  let t = 0;
  let d = 0;
  for (const event of WALK_EVENTS) {
    const target = event.at * route.length;
    if (target > d) {
      const dt = (target - d) / speed;
      segments.push({ kind: "move", start: t, end: t + dt, from: d, to: target });
      t += dt;
      d = target;
    }
    eventTimes.push({ def: event, at: approachSeconds + t });
    if (event.stopSeconds > 0) {
      segments.push({ kind: "stop", start: t, end: t + event.stopSeconds, distance: d, event });
      t += event.stopSeconds;
    }
  }

  return {
    duration,
    approach,
    route,
    approachSeconds,
    walkSeconds,
    speed,
    segments,
    eventTimes,
    total: approachSeconds + walkSeconds,
  };
}

export type WalkPhase = "approaching" | "pickup" | "walking" | "stopped" | "returning" | "done";

export type WalkSnapshot = {
  phase: WalkPhase;
  status: string;
  position: Point;
  heading: number;
  /** metres walked with the dog */
  distance: number;
  /** seconds since pickup */
  elapsed: number;
  livePace: number | null;
  avgPace: number | null;
  etaSeconds: number;
  progress: number;
  fired: { def: WalkEventDef; at: number }[];
  stopReason: WalkEventDef | null;
};

const STOP_STATUS: Record<string, string> = {
  pickup: "Picking up",
  pee: "Bathroom break",
  water: "Hydration break",
  photo: "Taking a photo",
  poop: "Bathroom break",
};

export function snapshotAt(model: WalkModel, sim: number): WalkSnapshot {
  const fired = model.eventTimes.filter((e) => e.at <= sim + 1e-6);

  if (sim < model.approachSeconds) {
    const { point, heading } = pointAt(model.approach, sim * APPROACH_SPEED);
    const eta = model.approachSeconds - sim;
    return {
      phase: "approaching",
      status: "Heading to you",
      position: point,
      heading,
      distance: 0,
      elapsed: 0,
      livePace: null,
      avgPace: null,
      etaSeconds: eta,
      progress: 0,
      fired,
      stopReason: null,
    };
  }

  const tw = Math.min(sim - model.approachSeconds, model.walkSeconds);
  let distance = model.route.length;
  let stopReason: WalkEventDef | null = null;
  for (const seg of model.segments) {
    if (tw >= seg.start && tw < seg.end) {
      if (seg.kind === "stop") {
        distance = seg.distance;
        stopReason = seg.event;
      } else {
        distance = seg.from + (tw - seg.start) * model.speed;
      }
      break;
    }
  }

  const { point, heading } = pointAt(model.route, distance);
  const done = tw >= model.walkSeconds - 1e-6;
  const returning = distance >= model.route.length * 0.78;

  let phase: WalkPhase = returning ? "returning" : "walking";
  let status = returning ? "Returning home" : "Walking";
  if (stopReason) {
    phase = stopReason.kind === "pickup" ? "pickup" : "stopped";
    status = STOP_STATUS[stopReason.kind] ?? "Paused";
  }
  if (done) {
    phase = "done";
    status = "Dropped off";
  }

  const basePace = 1000 / model.speed / 60;
  const wobble = 1 + 0.06 * Math.sin(tw / 23) + 0.03 * Math.sin(tw / 7.3);
  const livePace = stopReason || done ? null : basePace * wobble;
  const avgPace = distance > 30 ? tw / 60 / (distance / 1000) : null;

  return {
    phase,
    status,
    position: point,
    heading,
    distance,
    elapsed: tw,
    livePace,
    avgPace,
    etaSeconds: 0,
    progress: tw / model.walkSeconds,
    fired,
    stopReason,
  };
}

type Options = {
  duration: Duration;
  autoplay?: boolean;
  /** start this many simulated seconds in */
  startAt?: number;
  /** restart at pickup once the walk ends (used for ambient previews) */
  loop?: boolean;
  /** multiplier on TIME_SCALE */
  initialSpeed?: number;
};

export function useWalkSimulation({ duration, autoplay = true, startAt = 0, loop = false, initialSpeed = 1 }: Options) {
  const model = useMemo(() => buildWalkModel(duration), [duration]);
  const [sim, setSim] = useState(startAt);
  const [playing, setPlaying] = useState(autoplay);
  const [speed, setSpeed] = useState(initialSpeed);
  const simRef = useRef(startAt);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      let next = simRef.current + dt * TIME_SCALE * speed;
      if (next >= model.total) {
        if (loop) {
          next = model.approachSeconds + 1;
        } else {
          next = model.total;
          simRef.current = next;
          setSim(next);
          setPlaying(false);
          return;
        }
      }
      simRef.current = next;
      setSim(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, model, loop]);

  const reset = useCallback(
    (to = 0) => {
      simRef.current = to;
      setSim(to);
      setPlaying(true);
    },
    [],
  );

  const skipToPickup = useCallback(() => {
    simRef.current = Math.max(simRef.current, model.approachSeconds);
    setSim(simRef.current);
  }, [model]);

  const snapshot = useMemo(() => snapshotAt(model, sim), [model, sim]);

  return { model, snapshot, sim, playing, setPlaying, speed, setSpeed, reset, skipToPickup };
}
