/* ============================================================
   App shell — device status bar, tab bar, page header, and the
   toast host. Keeps every screen consistent.
   ============================================================ */
import type { ReactNode } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Icon, type IconName } from "./Icon";
import { useToast } from "../state/store";

/* ---------------- Screen wrapper ---------------- */
export function Screen({
  children,
  dark = false,
  scroll = true,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  scroll?: boolean;
  className?: string;
}) {
  return (
    <div className={`screen ${dark ? "screen-dark" : ""} ${className}`}>
      <StatusBar dark={dark} />
      {scroll ? <div className="screen-scroll pad-top">{children}</div> : children}
    </div>
  );
}

/* ---------------- Status bar ---------------- */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`statusbar ${dark ? "on-dark" : ""}`}>
      <span className="num">6:50</span>
      <span className="sb-right">
        <SignalGlyph dark={dark} />
        <WifiGlyph dark={dark} />
        <BatteryGlyph dark={dark} />
      </span>
    </div>
  );
}
function SignalGlyph({ dark }: { dark: boolean }) {
  const c = dark ? "#fff" : "#0b1530";
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 4.6} y={8 - i * 2.4} width="3.2" height={4 + i * 2.4} rx="1" fill={c} />
      ))}
    </svg>
  );
}
function WifiGlyph({ dark }: { dark: boolean }) {
  const c = dark ? "#fff" : "#0b1530";
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" aria-hidden>
      <path d="M2 4.5C4 2.8 6 2 8.5 2S13 2.8 15 4.5M4.4 7C5.6 6 7 5.5 8.5 5.5S11.4 6 12.6 7" />
      <circle cx="8.5" cy="9.6" r="0.9" fill={c} stroke="none" />
    </svg>
  );
}
function BatteryGlyph({ dark }: { dark: boolean }) {
  const c = dark ? "#fff" : "#0b1530";
  return (
    <svg width="26" height="13" viewBox="0 0 26 13" aria-hidden>
      <rect x="1" y="1.5" width="21" height="10" rx="3" fill="none" stroke={c} strokeOpacity="0.4" strokeWidth="1" />
      <rect x="2.6" y="3" width="16" height="7" rx="1.6" fill={c} />
      <rect x="23" y="4.5" width="2" height="4" rx="1" fill={c} fillOpacity="0.5" />
    </svg>
  );
}

/* ---------------- Page header ---------------- */
export function PageHeader({
  title,
  subtitle,
  back,
  onBack,
  right,
  large,
  scrolled,
}: {
  title?: ReactNode;
  subtitle?: ReactNode;
  back?: boolean;
  onBack?: () => void;
  right?: ReactNode;
  large?: boolean;
  scrolled?: boolean;
}) {
  const nav = useNavigate();
  return (
    <header className={`pageheader ${scrolled ? "is-scrolled" : ""}`}>
      <div className="pageheader-row">
        {back && (
          <button className="hdr-back pressable" onClick={onBack ?? (() => nav(-1))} aria-label="Back">
            <Icon name="arrow-left" size={22} stroke={1.9} />
          </button>
        )}
        {!large && title && (
          <div className="grow col" style={{ minWidth: 0 }}>
            <h1 className="hdr-title">{title}</h1>
            {subtitle && <span className="hdr-sub">{subtitle}</span>}
          </div>
        )}
        <div className="grow" />
        {right}
      </div>
      {large && title && (
        <div className="pageheader-large">
          <h1 className="t-h1">{title}</h1>
          {subtitle && <p className="t-body muted" style={{ marginTop: 4 }}>{subtitle}</p>}
        </div>
      )}
    </header>
  );
}

/* ---------------- Tab bar ---------------- */
const TABS: { to: string; label: string; icon: IconName }[] = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/explore", label: "Explore", icon: "compass" },
  { to: "/walk", label: "Walk", icon: "walk" },
  { to: "/progress", label: "Progress", icon: "chart" },
  { to: "/friends", label: "Friends", icon: "friends" },
];

export function TabBar() {
  const loc = useLocation();
  return (
    <nav className="tabbar" aria-label="Primary">
      {TABS.map((t) => {
        const active =
          t.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(t.to);
        if (t.to === "/walk") {
          return (
            <NavLink key={t.to} to={t.to} className="tab tab-center" aria-label="Walk">
              <span className={`tab-fab ${active ? "on" : ""}`}>
                <Icon name="walk" size={26} stroke={2} />
              </span>
              <span className="tab-label">Walk</span>
            </NavLink>
          );
        }
        return (
          <NavLink key={t.to} to={t.to} className={`tab ${active ? "tab-on" : ""}`}>
            <Icon name={t.icon} size={24} stroke={active ? 2 : 1.7} />
            <span className="tab-label">{t.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

/* ---------------- Toast host ---------------- */
export function ToastHost() {
  const { toasts } = useToast();
  if (!toasts.length) return null;
  return (
    <div className="toast-wrap" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <span className={`toast-ico ${t.kind}`}>
            <Icon name={t.icon ?? (t.kind === "warn" ? "warning" : "check")} size={15} stroke={2.3} />
          </span>
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  );
}
