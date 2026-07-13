/* ============================================================
   BottomSheet — draggable, 3 detents (collapsed / mid / full).
   Used for live-walk stats and route detail.
   ============================================================ */
import { useEffect, useRef, useState, type ReactNode } from "react";

export type Detent = "collapsed" | "mid" | "full";

export function BottomSheet({
  detents,
  detent,
  onDetentChange,
  children,
  dark = false,
  peek,
}: {
  detents: Record<Detent, number>; // height in px for each state
  detent: Detent;
  onDetentChange: (d: Detent) => void;
  children: ReactNode;
  dark?: boolean;
  peek?: ReactNode;
}) {
  const order: Detent[] = ["collapsed", "mid", "full"];
  const height = detents[detent];
  const [drag, setDrag] = useState<{ startY: number; startH: number } | null>(null);
  const [liveH, setLiveH] = useState<number | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => setLiveH(null), [detent]);

  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setDrag({ startY: e.clientY, startH: height });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const dy = drag.startY - e.clientY;
    const next = Math.max(
      detents.collapsed - 30,
      Math.min(detents.full + 20, drag.startH + dy)
    );
    setLiveH(next);
  };
  const onUp = () => {
    if (!drag) return;
    const current = liveH ?? height;
    // snap to nearest detent
    let best: Detent = detent;
    let bestDist = Infinity;
    for (const d of order) {
      const dist = Math.abs(detents[d] - current);
      if (dist < bestDist) {
        bestDist = dist;
        best = d;
      }
    }
    setDrag(null);
    setLiveH(null);
    if (best !== detent) onDetentChange(best);
  };

  return (
    <div
      ref={sheetRef}
      className={`sheet ${dark ? "sheet-dark" : ""}`}
      style={{
        height: liveH ?? height,
        transition: drag ? "none" : "height var(--dur-3) var(--ease-out)",
      }}
    >
      <div
        className="sheet-grab"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        role="button"
        aria-label="Resize panel"
        tabIndex={0}
      >
        <span className="sheet-handle" />
      </div>
      {peek}
      <div className="sheet-body">{children}</div>
    </div>
  );
}
