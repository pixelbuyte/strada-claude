/* ============================================================
   Shared basemap layers — land, parcels, park, water, streets,
   bridges. Used by RouteMap and AreaMap so the world is
   rendered identically everywhere.
   ============================================================ */
import {
  STREETS,
  NODES,
  RIVER_BAND,
  BRIDGES,
  PARK,
  PLAZA,
  PARCELS,
  smoothPath,
} from "../map/geo";

const STREET_W: Record<string, number> = { ave: 13, st: 9, path: 6 };

function streetPath(nodeIds: string[]): string {
  return smoothPath(nodeIds.map((id) => NODES[id]));
}

export function MapLayers({ night, view }: { night?: boolean; view: { x: number; y: number; w: number; h: number } }) {
  return (
    <>
      {/* base land */}
      <rect
        x={view.x - 10}
        y={view.y - 10}
        width={view.w + 20}
        height={view.h + 20}
        fill={night ? "#0d1a35" : "#e8edf5"}
      />

      {/* building parcels */}
      <g opacity={night ? 0.85 : 1}>
        {PARCELS.map((p, i) => (
          <rect
            key={i}
            x={p.x}
            y={p.y}
            width={p.w}
            height={p.h}
            rx={p.r}
            fill={night ? "#132241" : "#dfe6f1"}
            stroke={night ? "#1a2c50" : "#d3dcea"}
            strokeWidth={1}
          />
        ))}
      </g>

      {/* civic plaza */}
      <path d={PLAZA} fill={night ? "#16294a" : "#e4ebf4"} stroke={night ? "#1d3256" : "#d0dae9"} strokeWidth={1} />

      {/* park + greenway */}
      <path d={RIVER_BAND.green} fill={night ? "#12302a" : "#dcecdd"} />
      <path d={PARK.poly} fill={night ? "#12302a" : "#d5e9d4"} stroke={night ? "#1a3c33" : "#c4dfc4"} strokeWidth={1.5} />
      <path d={PARK.pond} fill={night ? "#123049" : "#c4dcf3"} stroke={night ? "#1c3a54" : "#aeccee"} strokeWidth={1} />

      {/* water */}
      <path d={RIVER_BAND.water} fill={night ? "#123049" : "#bcd6f2"} stroke={night ? "#16385a" : "#a9caee"} strokeWidth={1.5} />

      {/* streets: casing then surface */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        {STREETS.map((s) => (
          <path
            key={`case-${s.id}`}
            d={streetPath(s.nodes)}
            stroke={night ? "#0b1830" : "#cfd8e6"}
            strokeWidth={(STREET_W[s.kind] ?? 8) + 3}
            strokeDasharray={s.kind === "path" ? "0.1 9" : undefined}
          />
        ))}
        {STREETS.map((s) => (
          <path
            key={`surf-${s.id}`}
            d={streetPath(s.nodes)}
            stroke={
              s.kind === "path"
                ? night ? "#2a3b5c" : "#eef3fb"
                : night ? "#1b2b4c" : "#ffffff"
            }
            strokeWidth={STREET_W[s.kind] ?? 8}
            strokeDasharray={s.kind === "path" ? "1 8" : undefined}
          />
        ))}
      </g>

      {/* bridge decks */}
      {BRIDGES.map((b, i) => {
        const a = NODES[b.a];
        const c = NODES[b.b];
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={c.x}
            y2={c.y}
            stroke={night ? "#243b60" : "#f4f7fc"}
            strokeWidth={16}
            strokeLinecap="butt"
          />
        );
      })}
    </>
  );
}
