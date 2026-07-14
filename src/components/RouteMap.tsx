/* ============================================================
   RouteMap — premium light basemap + a route drawn on real
   streets. Camera auto-fits the route. Supports draw-in
   animation, progress (completed vs upcoming), and a live
   position puck for navigation.
   ============================================================ */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  smoothPath,
  nodesToPoints,
  pathLength,
  pointAlong,
  bbox,
  type Pt,
} from "../map/geo";
import type { RouteDef } from "../map/routes";
import { MapLayers } from "./Basemap";
import { useApp } from "../state/store";

export function RouteMap({
  route,
  progress = 0,
  animate = true,
  showPuck = false,
  interactive = false,
  night,
  fit = "route",
  rounded = 0,
  markerScale = 1,
  className,
  height,
}: {
  route: RouteDef;
  progress?: number; // 0..1 completed
  animate?: boolean;
  showPuck?: boolean;
  interactive?: boolean;
  night?: boolean; // omit to follow the app theme
  fit?: "route" | "all";
  rounded?: number;
  markerScale?: number;
  className?: string;
  height?: number | string;
}) {
  const uid = useId().replace(/:/g, "");
  const { dark } = useApp();
  const isNight = night ?? dark;
  const pts = useMemo(() => nodesToPoints(route.nodes), [route.nodes]);
  const routeD = useMemo(() => smoothPath(pts, route.type === "loop"), [pts, route.type]);
  const len = useMemo(() => pathLength(pts), [pts]);
  const view = useMemo(
    () => (fit === "all" ? { x: 40, y: 60, w: 920, h: 880 } : bbox(pts, 95)),
    [pts, fit]
  );

  const [drawn, setDrawn] = useState(!animate);
  useEffect(() => {
    if (!animate) return;
    setDrawn(false);
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setDrawn(true)));
    return () => cancelAnimationFrame(t);
  }, [animate, route.id]);

  const puck = useMemo(() => pointAlong(pts, progress), [pts, progress]);

  // completed portion drawn as a separate muted overlay
  const completedLen = len * Math.max(0, Math.min(1, progress));

  const startPt = pts[0];
  const endPt = pts[pts.length - 1];
  const isLoop = route.type === "loop";

  return (
    <div
      className={`routemap ${className ?? ""}`}
      style={{ height: height ?? "100%", borderRadius: rounded || undefined }}
    >
      <svg
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Map of ${route.name}, a ${route.distanceMi} mile ${route.type === "loop" ? "loop" : "out-and-back"}.`}
      >
        <defs>
          <linearGradient id={`route-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--blue-500)" />
            <stop offset="1" stopColor="var(--blue-600)" />
          </linearGradient>
          <filter id={`soft-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#0b1530" floodOpacity="0.18" />
          </filter>
          <radialGradient id={`puckglow-${uid}`}>
            <stop offset="0" stopColor="var(--blue-500)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--blue-500)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <MapLayers night={isNight} view={view} />

        {/* route shadow */}
        <path
          d={routeD}
          fill="none"
          stroke="#0b1530"
          strokeOpacity={0.16}
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0,2.5)"
        />
        {/* upcoming route (full, vivid) */}
        <path
          d={routeD}
          fill="none"
          stroke={`url(#route-${uid})`}
          strokeWidth={7.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={len}
          strokeDashoffset={drawn ? 0 : len}
          style={{ transition: animate ? "stroke-dashoffset 1.1s var(--ease-out)" : "none" }}
        />
        {/* completed route overlay (muted) */}
        {progress > 0 && (
          <path
            d={routeD}
            fill="none"
            stroke={isNight ? "#6d86b5" : "#9fb6d8"}
            strokeWidth={7.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`${completedLen} ${len}`}
          />
        )}

        {/* start / finish markers */}
        <g filter={`url(#soft-${uid})`}>
          {isLoop ? (
            <Marker pt={startPt} kind="start" scale={markerScale} />
          ) : (
            <>
              <Marker pt={startPt} kind="start" scale={markerScale} />
              <Marker pt={endPt} kind="finish" scale={markerScale} />
            </>
          )}
        </g>

        {/* live puck */}
        {showPuck && (
          <g>
            <circle cx={puck.pt.x} cy={puck.pt.y} r={26} fill={`url(#puckglow-${uid})`} />
            <circle cx={puck.pt.x} cy={puck.pt.y} r={9} fill="var(--blue-600)" stroke="#fff" strokeWidth={3.5} />
          </g>
        )}
      </svg>
    </div>
  );
}

function Marker({ pt, kind, scale = 1 }: { pt: Pt; kind: "start" | "finish"; scale?: number }) {
  const s = scale;
  if (kind === "start") {
    return (
      <g transform={`translate(${pt.x},${pt.y}) scale(${s})`}>
        <circle r={11} fill="#fff" />
        <circle r={7.5} fill="#2fb67c" />
        <circle r={3} fill="#fff" />
      </g>
    );
  }
  // finish flag
  return (
    <g transform={`translate(${pt.x},${pt.y}) scale(${s})`}>
      <circle r={11} fill="#fff" />
      <circle r={7.5} fill="#0b1530" />
      <path d="M-2.4,-4 h4.8 v4.8 h-4.8 Z M-2.4,-4 v9" stroke="#fff" strokeWidth={1.4} fill="none" />
      <path d="M-2.4,-4 h2.4 v2.4 h-2.4 Z M0,-1.6 h2.4 v2.4 h-2.4 Z" fill="#fff" />
    </g>
  );
}
