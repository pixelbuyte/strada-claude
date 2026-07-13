/* ============================================================
   Composite pieces shared across screens.
   ============================================================ */
import { useNavigate } from "react-router-dom";
import { Icon } from "./Icon";
import { RouteMap } from "./RouteMap";
import { Badge } from "./ui";
import type { RouteDef } from "../map/routes";
import type { Insight } from "../data/model";

export function RouteCard({ route, onClick }: { route: RouteDef; onClick?: () => void }) {
  const nav = useNavigate();
  return (
    <button
      className="routecard pressable"
      onClick={onClick ?? (() => nav(`/route/${route.id}`))}
    >
      <div className="routecard-map">
        <RouteMap route={route} animate={false} height="100%" markerScale={1.5} />
      </div>
      <div className="routecard-body">
        <div className="routecard-name">{route.name}</div>
        <div className="routecard-meta">
          <span className="rc-m"><Icon name="clock" size={13} stroke={1.9} />{route.minutes} min</span>
          <span className="rc-m"><Icon name="route" size={13} stroke={1.9} />{route.distanceMi} mi</span>
          <span className="rc-m"><Icon name="elevation" size={13} stroke={1.9} />{route.climb}</span>
        </div>
        <div className="row gap-3" style={{ marginTop: 9 }}>
          {route.tags.slice(0, 2).map((t) => (
            <Badge key={t} tone="neutral">{t}</Badge>
          ))}
        </div>
      </div>
      <Icon name="chevron-right" size={20} stroke={1.8} style={{ color: "var(--ink-300)", flex: "none" }} />
    </button>
  );
}

export function InsightCard({ insight, onClick }: { insight: Insight; onClick?: () => void }) {
  return (
    <button className="insight pressable" onClick={onClick}>
      <span className={`insight-ico ${insight.tone}`}>
        <Icon name={insight.icon} size={20} stroke={1.85} />
      </span>
      <span className="grow">
        <span className="insight-text" style={{ display: "block" }}>{insight.text}</span>
        {insight.detail && <span className="insight-detail" style={{ display: "block" }}>{insight.detail}</span>}
      </span>
      {insight.premium && (
        <span style={{ flex: "none", alignSelf: "flex-start" }}>
          <Badge tone="blue" icon="spark">Premium</Badge>
        </span>
      )}
    </button>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
  tone = "neutral",
}: {
  icon: import("./Icon").IconName;
  title: string;
  body: string;
  action?: React.ReactNode;
  tone?: "neutral" | "error";
}) {
  return (
    <div className="empty-state">
      <div className={`empty-ico ${tone === "error" ? "err" : ""}`}>
        <Icon name={icon} size={30} stroke={1.6} />
      </div>
      <h3 className="t-h3" style={{ marginBottom: 6 }}>{title}</h3>
      <p className="t-body muted" style={{ maxWidth: 268, marginBottom: 18 }}>{body}</p>
      {action}
    </div>
  );
}

export function Banner({
  icon,
  tone,
  title,
  body,
  action,
}: {
  icon: import("./Icon").IconName;
  tone: "info" | "warn" | "danger" | "neutral";
  title: string;
  body?: string;
  action?: string;
}) {
  return (
    <div className={`banner banner-${tone}`}>
      <span className="banner-ico"><Icon name={icon} size={19} stroke={1.9} /></span>
      <div className="grow">
        <div className="banner-title">{title}</div>
        {body && <div className="banner-body">{body}</div>}
      </div>
      {action && <button className="banner-action">{action}</button>}
    </div>
  );
}
