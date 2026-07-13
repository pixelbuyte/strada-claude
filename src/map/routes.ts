/* ============================================================
   Route catalog — each route is a validated walk along the
   Rivermont street graph. Metrics are authored to be realistic
   (18–24 min/mi pace band), not derived from pixels.
   ============================================================ */
import { isValidRoute, nodesToPoints, type Pt } from "./geo";

export type RouteStyle = "quiet" | "park" | "waterfront" | "city" | "mixed";
export type SafetyLevel = 1 | 2 | 3;

export type RouteDef = {
  id: string;
  name: string;
  nodes: string[];
  type: "loop" | "out-back";
  minutes: number;
  distanceMi: number;
  elevationFt: number;
  climb: "flat" | "gentle" | "rolling";
  surface: string;
  crossings: number;
  lighting: SafetyLevel;
  safety: SafetyLevel;
  style: RouteStyle;
  tags: string[];
  reason: string;
  start: string;
  elevation: number[]; // normalized profile samples (ft above start)
};

export const ROUTES: Record<string, RouteDef> = {
  "quiet-river": {
    id: "quiet-river",
    name: "Quiet River Loop",
    nodes: ["n21", "n11", "n12", "b1t", "b1b", "n13", "n23", "n33", "b3b", "b3t", "n32", "n22", "n21"],
    type: "loop",
    minutes: 28,
    distanceMi: 1.3,
    elevationFt: 42,
    climb: "flat",
    surface: "Paved sidewalk & riverside path",
    crossings: 2,
    lighting: 3,
    safety: 3,
    style: "quiet",
    tags: ["Quiet streets", "Well-lit", "Riverside"],
    reason: "Built around your recent pace and preference for quiet, flat streets.",
    start: "Maple & 3rd",
    elevation: [0, 3, 6, 5, 8, 12, 10, 7, 9, 6, 4, 2, 0],
  },
  "riverside-ob": {
    id: "riverside-ob",
    name: "Riverside Reach",
    nodes: ["n02", "n12", "n22", "n32", "b3t", "b3b", "n33"],
    type: "out-back",
    minutes: 20,
    distanceMi: 0.9,
    elevationFt: 20,
    climb: "flat",
    surface: "Riverside greenway",
    crossings: 1,
    lighting: 3,
    safety: 3,
    style: "waterfront",
    tags: ["Waterfront", "Flat", "Shaded"],
    reason: "A short, shaded out-and-back that stays flat and close to home.",
    start: "West Bank Path",
    elevation: [0, 2, 3, 4, 6, 8, 9],
  },
  "greenline-park": {
    id: "greenline-park",
    name: "Greenline Park Loop",
    nodes: ["n21", "n31", "pkE", "pkA", "pkB", "pkC", "pkD", "pkE", "n31", "n41", "n42", "n32", "n22", "n21"],
    type: "loop",
    minutes: 34,
    distanceMi: 1.6,
    elevationFt: 78,
    climb: "gentle",
    surface: "Sidewalk & park path",
    crossings: 1,
    lighting: 2,
    safety: 3,
    style: "park",
    tags: ["Park-focused", "Scenic", "Gentle hill"],
    reason: "Adds Rivermont Park, where you report feeling calmer after walks.",
    start: "Maple & 3rd",
    elevation: [0, 6, 14, 26, 40, 52, 44, 30, 22, 18, 14, 9, 4, 0],
  },
  "evening-safe": {
    id: "evening-safe",
    name: "Evening Safe Loop",
    nodes: ["n11", "n21", "n31", "n32", "n22", "n12", "n11"],
    type: "loop",
    minutes: 24,
    distanceMi: 1.1,
    elevationFt: 28,
    climb: "flat",
    surface: "Lit sidewalk",
    crossings: 2,
    lighting: 3,
    safety: 3,
    style: "city",
    tags: ["Well-lit", "Near businesses", "Low crossings"],
    reason: "Stays on well-lit blocks near open businesses for an after-dark walk.",
    start: "Center & Oak",
    elevation: [0, 4, 7, 9, 6, 3, 0],
  },
  "explorer-long": {
    id: "explorer-long",
    name: "Rivermont Explorer",
    nodes: ["n01", "n11", "n10", "n20", "n30", "n40", "n41", "n31", "pkE", "pkD", "pkC", "pkB", "pkA", "pkE", "n31", "n32", "b3t", "b3b", "n33", "n43", "n44", "n34", "n24", "n14", "n13", "b1b", "b1t", "n12", "n02", "n01"],
    type: "loop",
    minutes: 62,
    distanceMi: 2.9,
    elevationFt: 168,
    climb: "rolling",
    surface: "Mixed sidewalk, path & greenway",
    crossings: 2,
    lighting: 2,
    safety: 2,
    style: "mixed",
    tags: ["Explore", "5 new streets", "Rolling"],
    reason: "Unlocks five streets you haven't walked, with a rest along the river.",
    start: "North & 1st",
    elevation: [0, 10, 22, 30, 38, 46, 52, 60, 74, 66, 52, 44, 50, 42, 30, 24, 18, 12, 8, 4, 0],
  },
  "quick-ten": {
    id: "quick-ten",
    name: "Ten-Minute Reset",
    nodes: ["n21", "n22", "n12", "n11", "n21"],
    type: "loop",
    minutes: 10,
    distanceMi: 0.5,
    elevationFt: 12,
    climb: "flat",
    surface: "Paved sidewalk",
    crossings: 1,
    lighting: 3,
    safety: 3,
    style: "quiet",
    tags: ["Quick", "Flat", "Quiet"],
    reason: "A quick loop to clear your head without leaving the block.",
    start: "Maple & 3rd",
    elevation: [0, 3, 5, 3, 0],
  },
};

// Dev-time guarantee: every route follows real streets/bridges.
if (import.meta.env?.DEV) {
  for (const r of Object.values(ROUTES)) {
    if (!isValidRoute(r.nodes)) {
      // eslint-disable-next-line no-console
      console.error(`[geo] Route "${r.id}" leaves the street graph — fix its node list.`);
    }
  }
}

export function routePoints(r: RouteDef): Pt[] {
  return nodesToPoints(r.nodes);
}

export function paceRange(r: RouteDef): string {
  const perMi = r.minutes / r.distanceMi;
  const lo = Math.round(perMi - 1);
  const hi = Math.round(perMi + 1);
  return `${lo}–${hi} min/mi`;
}
