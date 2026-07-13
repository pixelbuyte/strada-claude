/* ============================================================
   SmartSlider — custom pointer-driven slider with fill,
   value feedback, ticks, min/max labels. No native range input.
   ============================================================ */
import { useCallback, useRef } from "react";

export function SmartSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  format,
  formatBound,
  label,
  valueText,
  ticks,
}: {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
  formatBound?: (v: number) => string;
  label: string;
  valueText?: string;
  ticks?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pct = ((value - min) / (max - min)) * 100;

  const setFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const raw = min + ratio * (max - min);
      const snapped = Math.round(raw / step) * step;
      const clamped = Math.max(min, Math.min(max, snapped));
      if (clamped !== value) {
        onChange(clamped);
        if ("vibrate" in navigator) navigator.vibrate?.(1);
      }
    },
    [min, max, step, value, onChange]
  );

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.buttons === 0) return;
    setFromClientX(e.clientX);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      onChange(Math.min(max, value + step));
      e.preventDefault();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      onChange(Math.max(min, value - step));
      e.preventDefault();
    }
  };

  return (
    <div className="slider-block">
      <div className="slider-head row between">
        <span className="slider-label">{label}</span>
        <span className="slider-value num">{valueText ?? (format ? format(value) : value)}</span>
      </div>
      <div
        ref={trackRef}
        className="slider-track"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        role="slider"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueText ?? (format ? format(value) : String(value))}
        tabIndex={0}
        onKeyDown={onKey}
      >
        <div className="slider-rail" />
        {ticks ? (
          <div className="slider-ticks" aria-hidden>
            {Array.from({ length: ticks }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
        ) : null}
        <div className="slider-fill" style={{ width: `${pct}%` }} />
        <div className="slider-thumb" style={{ left: `${pct}%` }}>
          <span className="slider-thumb-dot" />
        </div>
      </div>
      <div className="slider-bounds row between">
        <span>{formatBound ? formatBound(min) : min}</span>
        <span>{formatBound ? formatBound(max) : max}</span>
      </div>
    </div>
  );
}
