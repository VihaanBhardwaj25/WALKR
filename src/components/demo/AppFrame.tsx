"use client";

import { cn } from "@/lib/cn";
import type { Point } from "@/lib/route";
import { animate, motion, useMotionValue, useReducedMotion, type MotionValue, type PanInfo } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type Snap = "peek" | "half" | "full";
export type Fit = { viewBox: string; /** map units per CSS pixel */ upp: number };
export type FitFn = (points: Point[], pad?: number) => Fit;

const DESKTOP_QUERY = "(min-width: 1024px)";
const PANEL_W = 440;
const TOP_BAR = 84;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 390, h: 760 });
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

/**
 * The demo's layout: a full-bleed map with a panel over it.
 * From 1024px the panel is a side card; below that it's a draggable bottom sheet with three heights.
 */
export function AppFrame({
  top,
  map,
  panel,
  footer,
  overlay,
  defaultSnap = "half",
  peek = 300,
  panelLabel,
}: {
  top: ReactNode;
  map: (fit: FitFn) => ReactNode;
  panel: ReactNode;
  footer?: ReactNode;
  overlay?: ReactNode;
  defaultSnap?: Snap;
  peek?: number;
  panelLabel: string;
}) {
  const [frameRef, size] = useSize<HTMLDivElement>();
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const [snap, setSnap] = useState<Snap>(defaultSnap);

  const sheetH = Math.round(size.h - 76);
  const visible: Record<Snap, number> = {
    peek: Math.min(peek, sheetH),
    half: Math.min(Math.max(Math.round(size.h * 0.6), peek + 60), sheetH),
    full: sheetH,
  };
  const y = useMotionValue(sheetH - visible[defaultSnap]);

  const goTo = useCallback(
    (next: Snap) => {
      setSnap(next);
      const target = sheetH - visible[next];
      if (reduce) y.set(target);
      else animate(y, target, { type: "spring", stiffness: 380, damping: 38 });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sheetH, visible.peek, visible.half, visible.full, reduce, y],
  );

  // keep the sheet in place when the viewport changes size
  useEffect(() => {
    y.set(sheetH - visible[snap]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetH, visible.peek, visible.half]);

  function onDragEnd(_: unknown, info: PanInfo) {
    const current = y.get();
    const projected = current + info.velocity.y * 0.18;
    const order: Snap[] = ["full", "half", "peek"];
    let best: Snap = snap;
    let bestDist = Infinity;
    for (const s of order) {
      const d = Math.abs(sheetH - visible[s] - projected);
      if (d < bestDist) {
        bestDist = d;
        best = s;
      }
    }
    goTo(best);
  }

  const fit: FitFn = useCallback(
    (points, pad = 90) => {
      const insets = desktop
        ? { left: PANEL_W + 32, top: TOP_BAR, right: 24, bottom: 24 }
        : { left: 12, top: TOP_BAR, right: 12, bottom: Math.min(visible[defaultSnap], size.h * 0.6) + 12 };
      let minX = Infinity,
        minY = Infinity,
        maxX = -Infinity,
        maxY = -Infinity;
      for (const p of points) {
        minX = Math.min(minX, p.x);
        minY = Math.min(minY, p.y);
        maxX = Math.max(maxX, p.x);
        maxY = Math.max(maxY, p.y);
      }
      const bw = maxX - minX + pad * 2;
      const bh = maxY - minY + pad * 2;
      const availW = Math.max(120, size.w - insets.left - insets.right);
      const availH = Math.max(120, size.h - insets.top - insets.bottom);
      const s = Math.min(availW / bw, availH / bh);
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const vx = cx - (insets.left + availW / 2) / s;
      const vy = cy - (insets.top + availH / 2) / s;
      return {
        viewBox: `${vx.toFixed(1)} ${vy.toFixed(1)} ${(size.w / s).toFixed(1)} ${(size.h / s).toFixed(1)}`,
        upp: 1 / s,
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [desktop, size.w, size.h, defaultSnap, visible.peek, visible.half],
  );

  const innerHeight = desktop ? undefined : visible[snap] - 34;
  const nextSnap: Snap = snap === "peek" ? "half" : snap === "half" ? "full" : "peek";

  return (
    <div ref={frameRef} className="fixed inset-0 overflow-hidden bg-ground">
      <div className="absolute inset-0">{map(fit)}</div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 px-3 pt-[max(10px,env(safe-area-inset-top))] lg:px-4">
        <div className="pointer-events-auto">{top}</div>
      </div>

      {overlay && (
        <div className="pointer-events-none absolute inset-x-3 top-[calc(84px+env(safe-area-inset-top))] z-20 flex justify-center lg:inset-x-auto lg:right-4 lg:justify-end">
          {overlay}
        </div>
      )}

      <motion.section
        aria-label={panelLabel}
        className={cn(
          "glass-strong absolute inset-x-0 bottom-0 z-40 flex flex-col rounded-t-[var(--radius-sheet)]",
          "lg:top-[84px] lg:right-auto lg:bottom-4 lg:left-4 lg:w-[440px] lg:rounded-[var(--radius-sheet)] lg:[transform:none]!",
        )}
        style={{ height: desktop ? undefined : sheetH, y: desktop ? 0 : y }}
      >
        <SheetHandle
          onToggle={() => goTo(nextSnap)}
          expanded={snap === "full"}
          onDragStart={(e) => {
            if (desktop) return;
            dragStart(e, y, sheetH - visible.peek, onDragEnd);
          }}
        />
        <div
          className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:h-full!"
          style={{ height: innerHeight, flex: desktop ? undefined : "none" }}
        >
          <div className="flex-[1_0_auto] px-5 pb-4 lg:px-6 lg:pt-2">{panel}</div>
          {footer && (
            <div className="sticky bottom-0 z-10 border-t border-[var(--line)] bg-[var(--glass-strong)] px-5 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] backdrop-blur-xl lg:rounded-b-[var(--radius-sheet)] lg:px-6 lg:pb-5">
              {footer}
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
}

/** Manual pointer drag on the handle only, so the panel's own content can scroll freely. */
function dragStart(
  e: React.PointerEvent,
  y: MotionValue<number>,
  maxY: number,
  onEnd: (e: unknown, info: PanInfo) => void,
) {
  const startY = e.clientY;
  const startVal = y.get();
  let lastY = e.clientY;
  let lastT = performance.now();
  let velocity = 0;
  const target = e.currentTarget as HTMLElement;
  target.setPointerCapture(e.pointerId);
  const move = (ev: PointerEvent) => {
    const now = performance.now();
    velocity = ((ev.clientY - lastY) / Math.max(1, now - lastT)) * 1000;
    lastY = ev.clientY;
    lastT = now;
    const next = Math.min(maxY + 24, Math.max(-24, startVal + ev.clientY - startY));
    y.set(next);
  };
  const up = (ev: PointerEvent) => {
    target.removeEventListener("pointermove", move);
    target.removeEventListener("pointerup", up);
    target.removeEventListener("pointercancel", up);
    const moved = Math.abs(ev.clientY - startY);
    if (moved < 4) return; // treat as a tap; the button's click handles it
    onEnd(ev, {
      point: { x: ev.clientX, y: ev.clientY },
      delta: { x: 0, y: 0 },
      offset: { x: 0, y: ev.clientY - startY },
      velocity: { x: 0, y: velocity },
    });
    suppressClick = true;
    window.setTimeout(() => (suppressClick = false), 0);
  };
  target.addEventListener("pointermove", move);
  target.addEventListener("pointerup", up);
  target.addEventListener("pointercancel", up);
}

let suppressClick = false;

function SheetHandle({
  onToggle,
  expanded,
  onDragStart,
}: {
  onToggle: () => void;
  expanded: boolean;
  onDragStart: (e: React.PointerEvent) => void;
}) {
  return (
    <button
      type="button"
      onPointerDown={onDragStart}
      onClick={() => {
        if (!suppressClick) onToggle();
      }}
      aria-label={expanded ? "Collapse panel" : "Expand panel"}
      aria-expanded={expanded}
      className="flex h-[34px] w-full shrink-0 touch-none items-center justify-center rounded-t-[var(--radius-sheet)] lg:hidden"
    >
      <span className="h-1.5 w-10 rounded-full bg-[var(--mute)] opacity-40" />
    </button>
  );
}
