import { PARK, ROADS } from "@/lib/data";

type Rect = { x: number; y: number; w: number; h: number };
type Block = Rect & { id: string; buildings: Rect[]; trees: { x: number; y: number }[] };

/** Road centre lines and half widths, read from the road list. */
function lines(axis: "x" | "y") {
  const out: { at: number; half: number }[] = [];
  for (const r of ROADS) {
    const m = r.d.match(/^M(\d+) (\d+) L(\d+) (\d+)$/);
    if (!m) continue;
    const [x1, y1, x2] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const vertical = x1 === x2;
    if ((axis === "x") === vertical) out.push({ at: vertical ? x1 : y1, half: r.major ? 17 : 10 });
  }
  return out.sort((a, b) => a.at - b.at);
}

// small deterministic pseudo-random so the map is identical on server and client
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function build(): Block[] {
  const xs = [{ at: -400, half: 0 }, ...lines("x"), { at: 1800, half: 0 }];
  const ys = [{ at: -400, half: 0 }, ...lines("y"), { at: 1800, half: 0 }];
  const blocks: Block[] = [];
  const gap = 4;
  for (let i = 0; i < xs.length - 1; i++) {
    for (let j = 0; j < ys.length - 1; j++) {
      const x = xs[i].at + xs[i].half + gap;
      const y = ys[j].at + ys[j].half + gap;
      const w = xs[i + 1].at - xs[i + 1].half - gap - x;
      const h = ys[j + 1].at - ys[j + 1].half - gap - y;
      if (w <= 0 || h <= 0) continue;
      const inPark = x < PARK.x + PARK.w && x + w > PARK.x && y < PARK.y + PARK.h && y + h > PARK.y;
      const seed = i * 31 + j * 7;
      const buildings: Rect[] = [];
      const trees: { x: number; y: number }[] = [];
      if (!inPark && w < 600 && h < 600) {
        const cols = Math.max(1, Math.floor(w / 62));
        const rows = Math.max(1, Math.floor(h / 70));
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const k = seed + c * 13 + r * 5;
            if (rand(k) < 0.35) continue;
            const cw = w / cols;
            const ch = h / rows;
            const bw = cw * (0.5 + rand(k + 1) * 0.3);
            const bh = ch * (0.5 + rand(k + 2) * 0.3);
            buildings.push({ x: x + c * cw + (cw - bw) / 2, y: y + r * ch + (ch - bh) / 2, w: bw, h: bh });
          }
        }
        if (rand(seed + 3) > 0.4) trees.push({ x: x + 12, y: y + 12 }, { x: x + w - 12, y: y + 12 });
        if (rand(seed + 4) > 0.5) trees.push({ x: x + 12, y: y + h - 12 });
      }
      blocks.push({ id: `${i}-${j}`, x, y, w, h, buildings, trees });
    }
  }
  return blocks;
}

export const BLOCKS = build();
