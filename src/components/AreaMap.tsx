/* ============================================================
   AreaMap — neighborhood overview with route-start pins.
   Optionally highlights one route line. Reuses MapLayers.
   ============================================================ */
import { useId } from "react";
import { NODES, smoothPath, nodesToPoints, type Pt } from "../map/geo";
import { MapLayers } from "./Basemap";
import { useApp } from "../state/store";
import type { RouteDef } from "../map/routes";

export function AreaMap({
  routes,
  activeId,
  height = "100%",
  showRoute = true,
}: {
  routes: RouteDef[];
  activeId?: string;
  height?: number | string;
  showRoute?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const { dark } = useApp();
  const view = { x: 60, y: 90, w: 880, h: 820 };
  const active = routes.find((r) => r.id === activeId) ?? routes[0];
  const activePts: Pt[] = active ? nodesToPoints(active.nodes) : [];
  const activeD = active ? smoothPath(activePts, active.type === "loop") : "";

  // one pin per route start (dedupe near-identical points)
  const pins: { pt: Pt; active: boolean; label: string }[] = [];
  routes.forEach((r) => {
    const pt = NODES[r.nodes[0]];
    if (!pins.some((p) => Math.hypot(p.pt.x - pt.x, p.pt.y - pt.y) < 24)) {
      pins.push({ pt, active: r.id === active?.id, label: `${r.minutes}` });
    }
  });

  return (
    <div className="routemap" style={{ height }}>
      <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="Map of routes near you">
        <defs>
          <filter id={`ap-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0b1530" floodOpacity="0.22" />
          </filter>
        </defs>
        <MapLayers night={dark} view={view} />

        {showRoute && active && (
          <>
            <path d={activeD} fill="none" stroke="#0b1530" strokeOpacity={0.14} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" transform="translate(0,2.5)" />
            <path d={activeD} fill="none" stroke="var(--blue-600)" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.95} />
          </>
        )}

        {pins.map((p, i) => (
          <g key={i} transform={`translate(${p.pt.x},${p.pt.y})`} filter={`url(#ap-${uid})`}>
            {p.active ? (
              <>
                <path d="M0,4 C-9,-6 -12,-12 -12,-17 A12,12 0 1 1 12,-17 C12,-12 9,-6 0,4 Z" fill="var(--blue-600)" />
                <circle cx="0" cy="-17" r="6" fill="#fff" />
                <circle cx="0" cy="-17" r="2.6" fill="var(--blue-600)" />
              </>
            ) : (
              <>
                <circle r="10" fill="#fff" />
                <circle r="6.5" fill="#2fb67c" />
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
