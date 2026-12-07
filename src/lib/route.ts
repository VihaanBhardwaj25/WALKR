export type Point = { x: number; y: number };

export type Polyline = {
  points: Point[];
  /** cumulative distance at each point, in map units (1 unit = 1 metre) */
  cumulative: number[];
  length: number;
};

export function polyline(points: Point[]): Polyline {
  const cumulative = [0];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    cumulative.push(cumulative[i - 1] + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return { points, cumulative, length: cumulative[cumulative.length - 1] };
}

/** Position and heading (degrees, 0 = east, clockwise) at a distance along the line. */
export function pointAt(line: Polyline, distance: number): { point: Point; heading: number } {
  const d = Math.min(Math.max(distance, 0), line.length);
  const { points, cumulative } = line;
  let i = 1;
  while (i < points.length - 1 && cumulative[i] < d) i++;
  const a = points[i - 1];
  const b = points[i];
  const segLen = cumulative[i] - cumulative[i - 1] || 1;
  const t = (d - cumulative[i - 1]) / segLen;
  return {
    point: { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t },
    heading: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
  };
}

/** The points of the line from its start up to a distance — used to draw the trail already walked. */
export function sliceTo(line: Polyline, distance: number): Point[] {
  const d = Math.min(Math.max(distance, 0), line.length);
  const out: Point[] = [line.points[0]];
  for (let i = 1; i < line.points.length; i++) {
    if (line.cumulative[i] < d) out.push(line.points[i]);
    else break;
  }
  out.push(pointAt(line, d).point);
  return out;
}

export function toPath(points: Point[]): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
}
