/* ============================================================
   Form controls — ChoiceCard, choice grids, sticky footer,
   value stepper. Shared by Builder and Onboarding.
   ============================================================ */
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

export function ChoiceCard({
  icon,
  title,
  subtitle,
  selected,
  onClick,
  layout = "row",
  rank,
}: {
  icon?: IconName;
  title: string;
  subtitle?: string;
  selected?: boolean;
  onClick?: () => void;
  layout?: "row" | "grid";
  rank?: number;
}) {
  return (
    <button
      className={`choice choice-${layout} pressable ${selected ? "choice-on" : ""}`}
      aria-pressed={!!selected}
      onClick={onClick}
    >
      {icon && (
        <span className="choice-ico">
          <Icon name={icon} size={layout === "grid" ? 22 : 20} stroke={1.8} />
        </span>
      )}
      <span className="choice-text">
        <span className="choice-title">{title}</span>
        {subtitle && <span className="choice-sub">{subtitle}</span>}
      </span>
      <span className="choice-mark">
        {rank ? (
          <span className="choice-rank num">{rank}</span>
        ) : (
          <Icon name="check" size={14} stroke={2.6} />
        )}
      </span>
    </button>
  );
}

export function ChoiceGrid({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={`choice-grid-wrap cols-${cols}`}>{children}</div>;
}

export function StickyFooter({ children, raised }: { children: ReactNode; raised?: boolean }) {
  return <div className={`sticky-footer ${raised ? "raised" : ""}`}>{children}</div>;
}

export function FieldLabel({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <div className="field-label">
      <span className="t-h3">{children}</span>
      {hint && <span className="t-caption subtle" style={{ marginTop: 4, display: "block", fontWeight: 460 }}>{hint}</span>}
    </div>
  );
}
