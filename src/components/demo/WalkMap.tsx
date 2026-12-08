"use client";

import { HOME, LAKE, LANDMARKS, MAP_SIZE, PARK, ROADS, type WalkEventKind } from "@/lib/data";
import { sliceTo, toPath, type Point, type Polyline } from "@/lib/route";
import { useId, type ReactNode } from "react";
import { BLOCKS } from "./mapBlocks";

export type MapPin = { id: string; at: Point; kind: WalkEventKind };

type Props = {
  route?: Polyline;
  approach?: Polyline;
  /** metres walked along the route; the trail is drawn up to here */
  walked?: number;
  /** metres along the approach path */
  approached?: number;
  marker?: { at: Point; heading: number } | null;
  pins?: MapPin[];
  zone?: { center: Point; radius: number };
  homes?: Point[];
  viewBox?: string;
  /** scales markers, pins and labels for small or large renders */
  scale?: number;
  /** scales map labels; defaults to scale */
  labelScale?: number;
  labels?: boolean;
  className?: string;
  title?: string;
  children?: ReactNode;
};

const PIN_GLYPH: Partial<Record<WalkEventKind, string>> = {
  water: "M0 -7 C4 -2 6 1 6 3.5 A6 6 0 0 1 -6 3.5 C-6 1 -4 -2 0 -7 Z",
  photo: "M-6 -3 h3 l1.5 -2.5 h3 l1.5 2.5 h3 v8 h-12 Z M0 -1 a2.6 2.6 0 1 0 0.01 0 Z",
  pee: "M0 -6 a6 6 0 1 1 -0.01 0 Z",
  poop: "M-5 4 h10 a3 3 0 0 0 -2 -4 a3 3 0 0 0 -3 -5 a3 3 0 0 0 -3 5 a3 3 0 0 0 -2 4 Z",
};

export function routeViewBox(points: Point[], pad = 120, aspect?: number): string {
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
  let x = minX - pad;
  let y = minY - pad;
  let w = maxX - minX + pad * 2;
  let h = maxY - minY + pad * 2;
  if (aspect) {
    if (w / h < aspect) {
      const nw = h * aspect;
      x -= (nw - w) / 2;
      w = nw;
    } else {
      const nh = w / aspect;
      y -= (nh - h) / 2;
      h = nh;
    }
  }
  return `${x.toFixed(0)} ${y.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`;
}

export function WalkMap({
  route,
  approach,
  walked = 0,
  approached,
  marker,
  pins = [],
  zone,
  homes,
  viewBox = `0 0 ${MAP_SIZE.w} ${MAP_SIZE.h}`,
  scale = 1,
  labelScale,
  labels = true,
  className,
  title = "Neighbourhood map of Indiranagar, Bengaluru",
  children,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const trail = route && walked > 0 ? toPath(sliceTo(route, walked)) : null;
  const approachTrail = approach && approached !== undefined ? toPath(sliceTo(approach, approached)) : null;
  const s = scale;
  const ls = labelScale ?? scale;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <filter id={`glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={6 * s} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={`zone-${uid}`}>
          <stop offset="0" stopColor="var(--collar)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--collar)" stopOpacity="0.04" />
        </radialGradient>
      </defs>

      {/* streets are the ground; city blocks sit on top as rounded tiles */}
      <rect x={-400} y={-400} width={MAP_SIZE.w + 800} height={MAP_SIZE.h + 800} fill="var(--map-road)" />
      <g fill="none">
        {ROADS.filter((r) => r.major).map((r) => (
          <path key={r.id} d={r.d} stroke="var(--map-road-major)" strokeWidth={34} />
        ))}
      </g>
      {BLOCKS.map((b) => (
        <g key={b.id}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={12} fill="var(--map-block)" />
          {b.buildings.map((r, i) => (
            <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill="var(--map-building)" />
          ))}
          {b.trees.map((t, i) => (
            <circle key={i} cx={t.x} cy={t.y} r={9} fill="var(--park)" opacity={0.22} />
          ))}
        </g>
      ))}
      <path d={LAKE.d} fill="var(--map-water)" />

      {/* park */}
      <rect x={PARK.x} y={PARK.y} width={PARK.w} height={PARK.h} rx={18} fill="var(--map-park)" />
      <path d={PARK.paths} fill="none" stroke="var(--map-road)" strokeWidth={8} strokeLinecap="round" opacity={0.85} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={PARK.x + 22 + (i % 2) * 80}
          cy={PARK.y + 30 + Math.floor(i / 2) * 110}
          r={13}
          fill="var(--park)"
          opacity={0.28}
        />
      ))}

      {zone && (
        <g>
          <circle cx={zone.center.x} cy={zone.center.y} r={zone.radius} fill={`url(#zone-${uid})`} />
          <circle
            cx={zone.center.x}
            cy={zone.center.y}
            r={zone.radius}
            fill="none"
            stroke="var(--collar)"
            strokeWidth={4 * s}
            strokeDasharray={`${14 * s} ${12 * s}`}
            opacity={0.7}
          />
        </g>
      )}

      {labels && (
        <g
          fontFamily="var(--font-sans)"
          fontWeight={600}
          fill="var(--map-label)"
          stroke="var(--map-block)"
          strokeWidth={6 * ls}
          paintOrder="stroke"
          fontSize={22 * ls}
        >
          {ROADS.filter((r) => r.name && r.labelAt).map((r) => (
            <text
              key={r.id}
              x={r.labelAt!.x}
              y={r.labelAt!.y}
              textAnchor="middle"
              transform={r.labelRotate ? `rotate(${r.labelRotate} ${r.labelAt!.x} ${r.labelAt!.y})` : undefined}
            >
              {r.name}
            </text>
          ))}
          <text x={PARK.x + PARK.w / 2} y={PARK.y + PARK.h + 34 * ls} textAnchor="middle" fill="var(--park)">
            {PARK.name}
          </text>
          <text x={40} y={1060} fill="var(--map-label)">
            {LAKE.name}
          </text>
          {LANDMARKS.map((l) => (
            <g key={l.id}>
              <circle cx={l.at.x} cy={l.at.y} r={9 * ls} fill="var(--ink-2)" stroke="var(--map-road)" strokeWidth={4 * ls} />
              <text
                x={l.at.x > 900 ? l.at.x - 18 * ls : l.at.x + 18 * ls}
                y={l.at.y - 16 * ls}
                textAnchor={l.at.x > 900 ? "end" : "start"}
              >
                {l.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* planned route */}
      {route && (
        <path
          d={toPath(route.points)}
          fill="none"
          stroke="var(--park)"
          strokeOpacity={0.35}
          strokeWidth={6 * s}
          strokeDasharray={`${2 * s} ${14 * s}`}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {approach && (
        <path
          d={toPath(approach.points)}
          fill="none"
          stroke="var(--collar)"
          strokeOpacity={0.35}
          strokeWidth={5 * s}
          strokeDasharray={`${2 * s} ${12 * s}`}
          strokeLinecap="round"
        />
      )}
      {approachTrail && (
        <path d={approachTrail} fill="none" stroke="var(--collar)" strokeWidth={7 * s} strokeLinecap="round" strokeLinejoin="round" />
      )}

      {/* walked trail */}
      {trail && (
        <path
          d={trail}
          fill="none"
          stroke="var(--park)"
          strokeWidth={10 * s}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#glow-${uid})`}
        />
      )}

      {homes?.map((h, i) => (
        <g key={i} transform={`translate(${h.x} ${h.y})`}>
          <circle r={13 * s} fill="var(--map-road)" stroke="var(--collar)" strokeWidth={4 * s} />
          <circle r={4.5 * s} fill="var(--collar)" />
        </g>
      ))}

      {/* home pin */}
      <g transform={`translate(${HOME.x} ${HOME.y}) scale(${s})`}>
        <circle r={22} fill="var(--ink)" />
        <path d="M-9 1 L0 -8 L9 1 V10 H-9 Z" fill="var(--ground)" />
        <rect x={-3} y={3} width={6} height={7} fill="var(--ink)" />
      </g>

      {/* event pins */}
      {pins.map((p) => (
        <g key={p.id} transform={`translate(${p.at.x} ${p.at.y}) scale(${s})`}>
          <circle r={17} fill="var(--map-road)" stroke="var(--park)" strokeWidth={3} />
          {PIN_GLYPH[p.kind] && (
            <path
              d={PIN_GLYPH[p.kind]}
              transform="scale(1.25)"
              fill={p.kind === "water" ? "#3b82f6" : p.kind === "pee" ? "#eab308" : "var(--park)"}
              fillRule="evenodd"
            />
          )}
        </g>
      ))}

      {/* walker marker */}
      {marker && (
        <g transform={`translate(${marker.at.x} ${marker.at.y}) scale(${s})`}>
          <circle r={34} fill="var(--ball)" className="marker-pulse" />
          <g transform={`rotate(${marker.heading})`}>
            <path d="M24 0 L12 -9 L12 9 Z" fill="var(--park)" />
          </g>
          <circle r={18} fill="var(--park)" stroke="var(--map-road)" strokeWidth={5} />
          <circle r={6} fill="var(--ball)" />
        </g>
      )}

      {children}
    </svg>
  );
}
