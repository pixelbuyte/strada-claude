/* ============================================================
   GeneratingOverlay — believable multi-stage route synthesis.
   ============================================================ */
import { useEffect, useState } from "react";
import { Icon, type IconName } from "./Icon";

const STAGES: { icon: IconName; label: string }[] = [
  { icon: "footsteps", label: "Reading your Walk DNA" },
  { icon: "sun", label: "Checking daylight & weather" },
  { icon: "leaf", label: "Finding quiet, flat streets" },
  { icon: "shield", label: "Avoiding busy crossings" },
  { icon: "route", label: "Comparing three routes" },
];

export function GeneratingOverlay({ minutes, onDone }: { minutes: number; onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STAGES.length) {
      const t = setTimeout(onDone, 380);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 460 : 380 + Math.random() * 220);
    return () => clearTimeout(t);
  }, [step, onDone]);

  const pct = Math.min(100, (step / STAGES.length) * 100);

  return (
    <div className="gen-overlay">
      <div className="gen-card">
        <div className="gen-orbit">
          <span className="gen-orbit-ring" />
          <span className="gen-orbit-dot" />
          <Icon name="footsteps" size={30} stroke={1.7} />
        </div>
        <h2 className="t-h2" style={{ textAlign: "center" }}>Building your {minutes}-minute walk</h2>
        <p className="t-body muted" style={{ textAlign: "center", marginTop: 4, marginBottom: 22 }}>
          Shaping a route around how you actually walk.
        </p>

        <div className="gen-bar">
          <div className="gen-bar-fill" style={{ width: `${pct}%` }} />
        </div>

        <ul className="gen-stages">
          {STAGES.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <li key={i} className={`gen-stage ${done ? "done" : ""} ${active ? "active" : ""}`}>
                <span className="gen-stage-ico">
                  {done ? <Icon name="check" size={14} stroke={2.6} /> : <Icon name={s.icon} size={15} stroke={1.9} />}
                </span>
                <span>{s.label}</span>
                {active && <span className="gen-spin" />}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
