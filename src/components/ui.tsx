/* ============================================================
   UI primitives — Button, Chip, Segmented, Metric, Avatar,
   ProgressRing, Badge, ListRow, SectionLabel, Pill.
   ============================================================ */
import type { ReactNode, CSSProperties, ButtonHTMLAttributes } from "react";
import { Icon, type IconName } from "./Icon";

/* ---------------- Buttons ---------------- */
type BtnProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "danger" | "ghost";
  size?: "lg" | "md" | "sm";
  full?: boolean;
  icon?: IconName;
  iconRight?: IconName;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
};

export function Button({
  children,
  variant = "primary",
  size = "lg",
  full,
  icon,
  iconRight,
  loading,
  disabled,
  onClick,
  className = "",
  style,
  type = "button",
}: BtnProps) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${full ? "btn-full" : ""} ${
        loading ? "is-loading" : ""
      } ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      style={style}
      aria-busy={loading || undefined}
    >
      {loading && <span className="btn-spin" aria-hidden />}
      <span className="btn-inner">
        {icon && <Icon name={icon} size={size === "sm" ? 17 : 19} stroke={1.8} />}
        <span className="btn-label">{children}</span>
        {iconRight && <Icon name={iconRight} size={size === "sm" ? 17 : 19} stroke={1.8} />}
      </span>
    </button>
  );
}

export function IconButton({
  name,
  label,
  onClick,
  variant = "surface",
  size = 40,
  iconSize,
  className = "",
  style,
}: {
  name: IconName;
  label: string;
  onClick?: () => void;
  variant?: "surface" | "ghost" | "dark" | "solid";
  size?: number;
  iconSize?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`icon-btn icon-btn-${variant} pressable ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      <Icon name={name} size={iconSize ?? Math.round(size * 0.5)} stroke={1.8} />
    </button>
  );
}

/* ---------------- Chip (selectable) ---------------- */
export function Chip({
  children,
  selected,
  onClick,
  icon,
  disabled,
  tone = "default",
}: {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  icon?: IconName;
  disabled?: boolean;
  tone?: "default" | "blue";
}) {
  return (
    <button
      type="button"
      className={`chip pressable ${selected ? "chip-on" : ""} chip-${tone}`}
      aria-pressed={!!selected}
      disabled={disabled}
      onClick={onClick}
    >
      {selected ? (
        <span className="chip-check">
          <Icon name="check" size={14} stroke={2.4} />
        </span>
      ) : (
        icon && <Icon name={icon} size={16} stroke={1.8} />
      )}
      <span>{children}</span>
    </button>
  );
}

/* ---------------- Segmented control ---------------- */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = "md",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  size?: "md" | "sm";
}) {
  const idx = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <div className={`seg seg-${size}`} role="tablist">
      <div
        className="seg-thumb"
        style={{
          width: `calc((100% - 8px) / ${options.length})`,
          transform: `translateX(calc(${idx} * 100%))`,
        }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={o.value === value}
          className={`seg-item ${o.value === value ? "seg-on" : ""}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Metric (numeric hierarchy) ---------------- */
export function Metric({
  value,
  unit,
  label,
  align = "left",
  size = "md",
  tone,
}: {
  value: ReactNode;
  unit?: string;
  label?: string;
  align?: "left" | "center";
  size?: "lg" | "md" | "sm";
  tone?: "default" | "blue" | "green";
}) {
  return (
    <div className={`metric metric-${size} metric-${align}`}>
      <div className={`metric-value num ${tone ? `tone-${tone}` : ""}`}>
        {value}
        {unit && <span className="metric-unit">{unit}</span>}
      </div>
      {label && <div className="metric-label">{label}</div>}
    </div>
  );
}

/* ---------------- Avatar ---------------- */
const AV_TONES: Record<string, [string, string]> = {
  z: ["#1677FF", "#63A8FF"],
  m: ["#2FB67C", "#5FD3A3"],
  j: ["#F3A847", "#F7C67E"],
  r: ["#E35D6A", "#F08A93"],
  a: ["#7A5CF0", "#A88FF6"],
  s: ["#0EA5A5", "#4FD1CE"],
};
export function Avatar({
  name,
  size = 38,
  ring,
}: {
  name: string;
  size?: number;
  ring?: boolean;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const key = name[0]?.toLowerCase() ?? "z";
  const [a, b] = AV_TONES[key] ?? AV_TONES.z;
  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(150deg, ${b}, ${a})`,
        fontSize: size * 0.38,
        boxShadow: ring ? "0 0 0 2.5px var(--surface), 0 0 0 4px var(--blue-100)" : undefined,
      }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

/* ---------------- Progress ring ---------------- */
export function ProgressRing({
  value,
  size = 56,
  stroke = 5,
  tone = "blue",
  track,
  children,
}: {
  value: number; // 0..1
  size?: number;
  stroke?: number;
  tone?: "blue" | "green" | "amber";
  track?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, value));
  const color =
    tone === "green" ? "var(--green-500)" : tone === "amber" ? "var(--amber-500)" : "var(--blue-600)";
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={track ?? "var(--line)"}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - clamped)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset .7s var(--ease-out)" }}
        />
      </svg>
      {children && <div className="ring-center">{children}</div>}
    </div>
  );
}

/* ---------------- Badge / status dot ---------------- */
export function Badge({
  children,
  tone = "neutral",
  icon,
  soft = true,
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "green" | "amber" | "red" | "dark";
  icon?: IconName;
  soft?: boolean;
}) {
  return (
    <span className={`badge badge-${tone} ${soft ? "" : "badge-solid"}`}>
      {icon && <Icon name={icon} size={13} stroke={2} />}
      {children}
    </span>
  );
}

export function SectionLabel({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="section-label row between">
      <h2 className="t-micro subtle">{children}</h2>
      {action}
    </div>
  );
}

/* ---------------- Toggle switch ---------------- */
export function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={`toggle ${on ? "on" : ""}`}
      onClick={() => onChange(!on)}
    >
      <span className="toggle-knob" />
    </button>
  );
}

/* ---------------- List row ---------------- */
export function ListRow({
  icon,
  tint,
  title,
  sub,
  right,
  onClick,
}: {
  icon?: IconName;
  tint?: "blue" | "green" | "amber" | "red";
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
}) {
  const Comp: any = onClick ? "button" : "div";
  return (
    <Comp className="list-row" onClick={onClick} style={{ cursor: onClick ? "pointer" : undefined }}>
      {icon && (
        <span className={`list-ico ${tint ? `tint-${tint}` : ""}`}>
          <Icon name={icon} size={20} stroke={1.8} />
        </span>
      )}
      <span className="grow" style={{ textAlign: "left", minWidth: 0 }}>
        <span className="t-body-strong" style={{ display: "block" }}>{title}</span>
        {sub && <span className="t-caption muted" style={{ display: "block", marginTop: 2 }}>{sub}</span>}
      </span>
      {right ?? (onClick && <Icon name="chevron-right" size={19} stroke={1.8} style={{ color: "var(--ink-300)", flex: "none" }} />)}
    </Comp>
  );
}

/* ---------------- Safety meter (dots, not color-only) ---------------- */
export function SafetyMeter({
  level,
  label,
}: {
  level: 1 | 2 | 3;
  label: string;
}) {
  return (
    <div className="row gap-3">
      <div className="safety-dots" aria-hidden>
        {[1, 2, 3].map((i) => (
          <span key={i} className={`safety-dot ${i <= level ? `lvl-${level}` : ""}`} />
        ))}
      </div>
      <span className="t-caption" style={{ fontWeight: 600 }}>{label}</span>
    </div>
  );
}
