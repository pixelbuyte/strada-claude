/* ============================================================
   Neighborhood geometry — "Rivermont"
   A hand-authored street graph in a 1000×1000 space.

   Design guarantee: routes are built ONLY from waypoint pairs
   that are also drawn as streets, and the river is only ever
   crossed at bridge waypoint pairs. So a route can never run
   through water, buildings, or a non-existent street.
   ============================================================ */

export type Pt = { x: number; y: number };

/* ---- Intersections n{col}{row}, col 0..4 (W→E), row 0..4 (N→S) ---- */
export const NODES: Record<string, Pt> = {
  n00: { x: 128, y: 158 }, n10: { x: 306, y: 142 }, n20: { x: 500, y: 150 }, n30: { x: 698, y: 146 }, n40: { x: 872, y: 160 },
  n01: { x: 112, y: 326 }, n11: { x: 320, y: 322 }, n21: { x: 494, y: 336 }, n31: { x: 686, y: 326 }, n41: { x: 884, y: 334 },
  n02: { x: 126, y: 498 }, n12: { x: 318, y: 500 }, n22: { x: 500, y: 492 }, n32: { x: 684, y: 500 }, n42: { x: 882, y: 496 },
  n03: { x: 120, y: 652 }, n13: { x: 322, y: 660 }, n23: { x: 496, y: 650 }, n33: { x: 686, y: 658 }, n43: { x: 880, y: 650 },
  n04: { x: 128, y: 824 }, n14: { x: 316, y: 832 }, n24: { x: 500, y: 824 }, n34: { x: 684, y: 830 }, n44: { x: 876, y: 834 },

  /* bridge ends (top/bottom) on col 1 and col 3 */
  b1t: { x: 319, y: 528 }, b1b: { x: 320, y: 626 },
  b3t: { x: 685, y: 536 }, b3b: { x: 686, y: 630 },

  /* park footpath loop (top-right green) + entrance */
  pkE: { x: 786, y: 330 },
  pkA: { x: 792, y: 250 }, pkB: { x: 862, y: 214 }, pkC: { x: 905, y: 268 }, pkD: { x: 846, y: 316 },
};

/* ---- Streets: sequences of node ids. kind sets width/priority. ---- */
export type Street = { id: string; nodes: string[]; kind: "ave" | "st" | "path"; bridge?: boolean };

export const STREETS: Street[] = [
  /* rows (E–W) */
  { id: "r0", nodes: ["n00", "n10", "n20", "n30", "n40"], kind: "ave" },
  { id: "r1", nodes: ["n01", "n11", "n21", "n31", "n41"], kind: "st" },
  { id: "r2", nodes: ["n02", "n12", "n22", "n32", "n42"], kind: "ave" }, // riverside north
  { id: "r3", nodes: ["n03", "n13", "n23", "n33", "n43"], kind: "ave" }, // riverside south
  { id: "r4", nodes: ["n04", "n14", "n24", "n34", "n44"], kind: "st" },
  /* cols (N–S), interrupted by river except bridges */
  { id: "c0t", nodes: ["n00", "n01", "n02"], kind: "st" },
  { id: "c0b", nodes: ["n03", "n04"], kind: "st" },
  { id: "c1", nodes: ["n10", "n11", "n12", "b1t", "b1b", "n13", "n14"], kind: "st", bridge: true },
  { id: "c2t", nodes: ["n20", "n21", "n22"], kind: "ave" },
  { id: "c2b", nodes: ["n23", "n24"], kind: "ave" },
  { id: "c3", nodes: ["n30", "n31", "n32", "b3t", "b3b", "n33", "n34"], kind: "st", bridge: true },
  { id: "c4t", nodes: ["n40", "n41", "n42"], kind: "st" },
  { id: "c4b", nodes: ["n43", "n44"], kind: "st" },
  /* organic diagonals */
  { id: "d1", nodes: ["n11", "n22"], kind: "st" },
  { id: "d2", nodes: ["n31", "pkE"], kind: "path" },
  /* park loop */
  { id: "pk", nodes: ["pkE", "pkA", "pkB", "pkC", "pkD", "pkE"], kind: "path" },
];

/* Adjacency for validation of routes (dev-time safety net) */
const ADJ: Record<string, Set<string>> = {};
for (const s of STREETS) {
  for (let i = 0; i < s.nodes.length - 1; i++) {
    const a = s.nodes[i], b = s.nodes[i + 1];
    (ADJ[a] ??= new Set()).add(b);
    (ADJ[b] ??= new Set()).add(a);
  }
}
export function isValidRoute(ids: string[]): boolean {
  for (let i = 0; i < ids.length - 1; i++) {
    if (!ADJ[ids[i]]?.has(ids[i + 1])) return false;
  }
  return true;
}

/* ---- River corridor (greenway strip + wavy water band) ---- */
export const RIVER_BAND = {
  // greenway polygon between r2 and r3 (riverside parks)
  green:
    "M110,506 L892,502 L890,646 L108,656 Z",
  // water: a smooth wavy band down the middle of the corridor
  water:
    "M104,566 C220,548 300,590 404,582 C520,573 596,540 700,556 C800,571 856,596 902,584 " +
    "L900,614 C852,626 792,604 700,592 C598,579 520,610 404,616 C300,622 214,586 106,600 Z",
};

/* two bridges (drawn as light decks over the water) */
export const BRIDGES: { a: string; b: string }[] = [
  { a: "b1t", b: "b1b" },
  { a: "b3t", b: "b3b" },
];

/* ---- Park (top-right) ---- */
export const PARK = {
  poly: "M726,120 Q940,108 946,300 Q944,352 872,356 L764,352 Q724,352 722,300 L720,150 Q720,128 726,120 Z",
  pond: "M812,300 q34,-20 60,2 q14,26 -16,36 q-44,10 -50,-14 q-4,-16 6,-24 Z",
};

/* small civic plaza (adds texture, lower-left) */
export const PLAZA = "M150,700 h150 a10,10 0 0 1 10,10 v78 a10,10 0 0 1 -10,10 h-150 a10,10 0 0 1 -10,-10 v-78 a10,10 0 0 1 10,-10 Z";

/* ---- Building parcels (procedural, carved around river & park) ---- */
export type Parcel = { x: number; y: number; w: number; h: number; r: number };

function P(col: number, row: number): Pt {
  return NODES[`n${col}${row}`];
}

export const PARCELS: Parcel[] = (() => {
  const out: Parcel[] = [];
  const skip = new Set(["3-0", "0-2", "1-2", "2-2", "3-2"]); // park block + river band row
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (skip.has(`${i}-${j}`)) continue;
      const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
      const left = Math.max(a.x, d.x) + 22;
      const right = Math.min(b.x, c.x) - 22;
      const top = Math.max(a.y, b.y) + 22;
      const bottom = Math.min(c.y, d.y) - 22;
      const bw = right - left;
      const bh = bottom - top;
      if (bw < 40 || bh < 40) continue;
      // split block into a small cluster of buildings with street gaps
      const cols = bw > 150 ? 2 : 1;
      const rows = bh > 150 ? 2 : 1;
      const gap = 10;
      const cw = (bw - gap * (cols - 1)) / cols;
      const ch = (bh - gap * (rows - 1)) / rows;
      for (let ci = 0; ci < cols; ci++) {
        for (let ri = 0; ri < rows; ri++) {
          // deterministic slight size variation
          const seed = (i * 7 + j * 13 + ci * 5 + ri * 3) % 5;
          const shrink = seed * 2;
          out.push({
            x: left + ci * (cw + gap) + shrink * 0.4,
            y: top + ri * (ch + gap) + shrink * 0.3,
            w: cw - shrink * 0.8,
            h: ch - shrink * 0.6,
            r: 5,
          });
        }
      }
    }
  }
  return out;
})();

/* ---- Path smoothing (Catmull–Rom → cubic Bézier) ---- */
export function smoothPath(points: Pt[], closed = false): string {
  if (points.length < 2) return "";
  const p = points;
  const d: string[] = [`M${p[0].x.toFixed(1)},${p[0].y.toFixed(1)}`];
  const n = p.length;
  const get = (i: number) =>
    closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
  const end = closed ? n : n - 1;
  for (let i = 0; i < end; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d.push(
      `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`
    );
  }
  if (closed) d.push("Z");
  return d.join(" ");
}

export function nodesToPoints(ids: string[]): Pt[] {
  return ids.map((id) => NODES[id]);
}

/* approximate polyline length in map units (for draw-in animation) */
export function pathLength(points: Pt[]): number {
  let len = 0;
  for (let i = 0; i < points.length - 1; i++) {
    len += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
  }
  return len * 1.12; // smoothing inflates length a little
}

/* interpolate a point at fraction t (0..1) along the polyline */
export function pointAlong(points: Pt[], t: number): { pt: Pt; angle: number } {
  if (points.length < 2) return { pt: points[0] ?? { x: 0, y: 0 }, angle: 0 };
  const total = points.reduce(
    (acc, _, i) =>
      i === 0 ? 0 : acc + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y),
    0
  );
  let target = total * Math.max(0, Math.min(1, t));
  for (let i = 0; i < points.length - 1; i++) {
    const seg = Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
    if (target <= seg || i === points.length - 2) {
      const f = seg === 0 ? 0 : target / seg;
      const pt = {
        x: points[i].x + (points[i + 1].x - points[i].x) * f,
        y: points[i].y + (points[i + 1].y - points[i].y) * f,
      };
      const angle =
        (Math.atan2(points[i + 1].y - points[i].y, points[i + 1].x - points[i].x) * 180) / Math.PI;
      return { pt, angle };
    }
    target -= seg;
  }
  return { pt: points[points.length - 1], angle: 0 };
}

/* bounding box of a set of points, with padding, for camera fit */
export function bbox(points: Pt[], pad = 90) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const maxX = Math.max(...xs) + pad;
  const maxY = Math.max(...ys) + pad;
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}
