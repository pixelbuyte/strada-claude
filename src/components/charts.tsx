/* ============================================================
   Charts — single-series, direct-labeled, recessive axes.
   Palette: brand blue for data; text tokens for all labels
   (never the series color). Status hues appear only with an
   icon + label elsewhere, never as a lone data encoding.
   ============================================================ */
import { useId, useRef, useState } from "react";

const AXIS = "var(--chart-axis)";
const GRID = "var(--chart-grid)";
const INK = "var(--inverse-bg)";
const INK_TEXT = "var(--inverse-ink)";

/* ---------------- Line chart (pace trend) ---------------- */
export function LineChart({
  data,
  unit = "",
  format = (v: number) => v.toFixed(1),
  height = 168,
  invertGood = true,
}: {
  data: { label: string; pace: number }[];
  unit?: string;
  format?: (v: number) => string;
  height?: number;
  invertGood?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const W = 320;
  const H = height;
  const padL = 34;
  const padR = 14;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const vals = data.map((d) => d.pace);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const pad = range * 0.35;
  const lo = min - pad;
  const hi = max + pad;

  const x = (i: number) => padL + (i / (data.length - 1)) * plotW;
  const y = (v: number) => padT + (1 - (v - lo) / (hi - lo)) * plotH;

  const line = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.pace).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${padT + plotH} L${padL},${padT + plotH} Z`;

  const ticks = 3;
  const tickVals = Array.from({ length: ticks }, (_, i) => lo + (i / (ticks - 1)) * (hi - lo));

  const [active, setActive] = useState<number | null>(null);
  const ref = useRef<SVGSVGElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const svg = ref.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((px - padL) / plotW) * (data.length - 1));
    setActive(Math.max(0, Math.min(data.length - 1, i)));
  };

  const last = data.length - 1;
  const show = active ?? last;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height={H}
      role="img"
      aria-label="Pace trend over eight weeks"
      onPointerMove={onMove}
      onPointerLeave={() => setActive(null)}
      style={{ touchAction: "pan-y" }}
    >
      <defs>
        <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a90ff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#4a90ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {tickVals.map((tv, i) => (
        <g key={i}>
          <line x1={padL} x2={W - padR} y1={y(tv)} y2={y(tv)} stroke={GRID} strokeWidth={1} />
          <text x={padL - 8} y={y(tv) + 3.5} textAnchor="end" fontSize="10" fill={AXIS} className="num">
            {format(tv)}
          </text>
        </g>
      ))}

      <path d={area} fill={`url(#area-${uid})`} />
      <path d={line} fill="none" stroke="var(--blue-600)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />

      {/* crosshair */}
      <line x1={x(show)} x2={x(show)} y1={padT} y2={padT + plotH} stroke="var(--blue-600)" strokeOpacity="0.35" strokeWidth={1.4} />

      {data.map((d, i) => (
        <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill={AXIS} fontWeight={i === show ? 700 : 500} className="num">
          {d.label}
        </text>
      ))}

      <circle cx={x(show)} cy={y(data[show].pace)} r={5.5} fill="var(--surface)" stroke="var(--blue-600)" strokeWidth={2.6} />

      {/* readout bubble */}
      <g transform={`translate(${Math.min(Math.max(x(show), padL + 24), W - padR - 24)}, ${Math.max(y(data[show].pace) - 30, 12)})`}>
        <rect x={-25} y={-15} width={50} height={22} rx={7} fill={INK} />
        <text x={0} y={0} textAnchor="middle" fontSize="11" fontWeight={700} fill={INK_TEXT} className="num">
          {format(data[show].pace)}{unit}
        </text>
      </g>
    </svg>
  );
}

/* ---------------- Bar chart (weekly minutes) ---------------- */
export function BarChart({
  data,
  height = 150,
  highlightLabel,
}: {
  data: { label: string; min: number; walked?: boolean }[];
  height?: number;
  highlightLabel?: string;
}) {
  const W = 320;
  const H = height;
  const padB = 24;
  const padT = 20;
  const plotH = H - padB - padT;
  const max = Math.max(...data.map((d) => d.min), 40);
  const bw = 22;
  const gap = (W - bw * data.length) / (data.length + 1);
  const [active, setActive] = useState<number | null>(null);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Walking minutes this week by day">
      <line x1={0} x2={W} y1={padT + plotH} y2={padT + plotH} stroke={GRID} strokeWidth={1.5} />
      {data.map((d, i) => {
        const x = gap + i * (bw + gap);
        const h = d.min > 0 ? Math.max(6, (d.min / max) * plotH) : 4;
        const yTop = padT + plotH - h;
        const isHi = d.label === highlightLabel || active === i;
        return (
          <g key={i} onPointerDown={() => setActive(i)} style={{ cursor: "pointer" }}>
            {d.min === 0 ? (
              <rect x={x} y={padT + plotH - 4} width={bw} height={4} rx={2} fill="var(--chart-bar-zero)" />
            ) : (
              <rect
                x={x}
                y={yTop}
                width={bw}
                height={h}
                rx={6}
                fill={isHi ? "var(--blue-600)" : "var(--chart-bar-muted)"}
              />
            )}
            {d.min > 0 && (
              <text x={x + bw / 2} y={yTop - 6} textAnchor="middle" fontSize="10" fontWeight={700} fill={isHi ? INK : AXIS} className="num">
                {d.min}
              </text>
            )}
            <text x={x + bw / 2} y={H - 7} textAnchor="middle" fontSize="10" fill={AXIS} fontWeight={500}>
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- Compare row (paired context) ---------------- */
export function CompareRow({
  label,
  a,
  b,
  format,
  unit,
  betterIsLow = true,
}: {
  label: string;
  a: { name: string; value: number };
  b: { name: string; value: number };
  format: (v: number) => string;
  unit?: string;
  betterIsLow?: boolean;
}) {
  const max = Math.max(a.value, b.value);
  const aBetter = betterIsLow ? a.value <= b.value : a.value >= b.value;
  return (
    <div className="compare-row">
      <div className="compare-head t-caption subtle">{label}</div>
      {[
        { d: a, better: aBetter },
        { d: b, better: !aBetter },
      ].map(({ d, better }, i) => (
        <div className="compare-line" key={i}>
          <span className="compare-name">{d.name}</span>
          <div className="compare-bar-track">
            <div
              className="compare-bar"
              style={{
                width: `${(d.value / max) * 100}%`,
                background: better ? "var(--blue-600)" : "var(--chart-bar-muted)",
              }}
            />
          </div>
          <span className="compare-val num">{format(d.value)}{unit}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Elevation profile ---------------- */
export function ElevationProfile({
  data,
  height = 92,
  peakFt,
}: {
  data: number[];
  height?: number;
  peakFt?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const W = 320;
  const H = height;
  const padB = 4;
  const padT = 12;
  const plotH = H - padB - padT;
  const max = Math.max(...data, 1);
  const x = (i: number) => (i / (data.length - 1)) * W;
  const y = (v: number) => padT + (1 - v / max) * plotH;
  const line = data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${W},${H - padB} L0,${H - padB} Z`;
  const peakI = data.indexOf(max);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Elevation profile">
      <defs>
        <linearGradient id={`el-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8496ad" stopOpacity="0.25" />
          <stop offset="1" stopColor="#8496ad" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#el-${uid})`} />
      <path d={line} fill="none" stroke="var(--chart-elev)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {peakFt != null && (
        <g transform={`translate(${x(peakI)}, ${y(max)})`}>
          <circle r={3.5} fill="#fff" stroke="var(--chart-elev)" strokeWidth={2} />
          <text x={0} y={-8} textAnchor="middle" fontSize="10" fontWeight={700} fill={INK} className="num">
            +{peakFt}ft
          </text>
        </g>
      )}
    </svg>
  );
}

/* ---------------- Sparkline ---------------- */
export function Sparkline({ data, width = 64, height = 24 }: { data: number[]; width?: number; height?: number }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const x = (i: number) => (i / (data.length - 1)) * width;
  const y = (v: number) => height - ((v - min) / range) * (height - 4) - 2;
  const line = data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden>
      <path d={line} fill="none" stroke="var(--blue-600)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
