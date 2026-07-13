import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { Button, Badge, SafetyMeter } from "../components/ui";
import { RouteMap } from "../components/RouteMap";
import { ROUTES, paceRange, type RouteDef } from "../map/routes";
import { finishWindow, estCalories } from "../data/model";
import { NOW_MIN, useToast } from "../state/store";

const REMIX: { id: string; icon: IconName; label: string }[] = [
  { id: "shorter", icon: "minus", label: "Make shorter" },
  { id: "longer", icon: "plus", label: "Make longer" },
  { id: "flatter", icon: "elevation", label: "Make flatter" },
  { id: "safer", icon: "shield", label: "Make safer" },
  { id: "park", icon: "trees", label: "Add a park" },
  { id: "reverse", icon: "refresh", label: "Reverse route" },
];

export function RouteResults() {
  const nav = useNavigate();
  const loc = useLocation();
  const { toast } = useToast();
  const time = (loc.state as { time?: number })?.time ?? 28;
  const [remixFor, setRemixFor] = useState<string | null>(null);

  const picks: { route: RouteDef; label: string; best?: boolean; why: string }[] = [
    {
      route: ROUTES["quiet-river"],
      label: "Best match",
      best: true,
      why: "Chosen because you keep your most consistent pace on flat, quiet residential routes.",
    },
    {
      route: ROUTES["greenline-park"],
      label: "If you want scenery",
      why: "A little longer, adding the park where your walks tend to end calmer.",
    },
    {
      route: ROUTES["evening-safe"],
      label: "Safest after dark",
      why: "Stays on well-lit blocks near open businesses, with only two crossings.",
    },
  ];

  return (
    <Screen>
      <PageHeader
        title="Three routes for you"
        subtitle={`Around ${time} minutes · near Maple & 3rd`}
        back
      />
      <div className="page page-b page-enter">
        <p className="t-caption subtle" style={{ margin: "2px 2px 16px", fontWeight: 500 }}>
          We built three strong options instead of a long list. Each is picked for a different reason.
        </p>

        {picks.map(({ route, label, best, why }) => {
          const finish = finishWindow(NOW_MIN, route.minutes);
          const [lo, hi] = estCalories(route.minutes);
          return (
            <article key={route.id} className={`result-card ${best ? "best" : ""}`}>
              <div className="result-map">
                <RouteMap route={route} height="100%" markerScale={1.4} />
                <span className={`result-flag ${best ? "" : "alt"}`}>
                  {best && <Icon name="spark" size={13} />}
                  {label}
                </span>
              </div>
              <div className="result-body">
                <div className="row between" style={{ alignItems: "flex-start" }}>
                  <div>
                    <div className="hero-name" style={{ fontSize: 19 }}>{route.name}</div>
                    <div className="t-caption muted" style={{ marginTop: 2 }}>
                      {route.surface}
                    </div>
                  </div>
                  <SafetyMeter level={route.safety} label={route.safety === 3 ? "Very safe" : "Safe"} />
                </div>

                <div className="result-metrics">
                  <div className="result-metric grow"><div className="rm-v num">{route.minutes} min</div><div className="rm-l">{paceRange(route)}</div></div>
                  <div className="result-metric grow"><div className="rm-v num">{route.distanceMi} mi</div><div className="rm-l">Distance</div></div>
                  <div className="result-metric grow"><div className="rm-v num">+{route.elevationFt}ft</div><div className="rm-l" style={{ textTransform: "capitalize" }}>{route.climb}</div></div>
                  <div className="result-metric grow"><div className="rm-v num">{lo}–{hi}</div><div className="rm-l">Calories</div></div>
                </div>

                <div className="reason" style={{ margin: "0 0 14px" }}>
                  <span className="reason-ico"><Icon name="lightbulb" size={16} stroke={1.8} /></span>
                  <span className="reason-text">{why}</span>
                </div>

                <div className="row gap-3" style={{ marginBottom: 14, flexWrap: "wrap" }}>
                  <Badge tone="neutral" icon="clock">Finish {finish.split("–")[1]}</Badge>
                  <Badge tone="neutral" icon="crossing">{route.crossings} crossings</Badge>
                  <Badge tone="neutral" icon="lamp">{route.lighting === 3 ? "Well-lit" : "Some lighting"}</Badge>
                </div>

                <div className="row gap-4">
                  <Button icon="play" full onClick={() => nav("/live", { state: { routeId: route.id } })}>
                    Start {best ? "this route" : ""}
                  </Button>
                  <Button variant="secondary" icon="sliders" onClick={() => setRemixFor(route.id)}>
                    Remix
                  </Button>
                </div>
              </div>
            </article>
          );
        })}

        <button className="ghost-row" onClick={() => nav("/walk")}>
          <Icon name="refresh" size={17} stroke={1.9} />
          Change my inputs
        </button>
      </div>

      {remixFor && (
        <div className="overlay" onClick={() => setRemixFor(null)}>
          <div className="modal remix-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-grab" />
            <div className="remix-title">
              <Icon name="sliders" size={19} stroke={1.9} style={{ color: "var(--blue-600)" }} />
              <h3 className="t-h2">Remix this route</h3>
            </div>
            <p className="t-body muted">We'll only change the parts you ask about — the rest stays.</p>
            <div className="remix-grid">
              {REMIX.map((r) => (
                <button
                  key={r.id}
                  className="remix-btn pressable"
                  onClick={() => {
                    setRemixFor(null);
                    toast({ text: `Route updated — ${r.label.toLowerCase()}`, kind: "ok", icon: "check" });
                  }}
                >
                  <span className="rb-ico"><Icon name={r.icon} size={19} stroke={1.9} /></span>
                  {r.label}
                </button>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              <Button variant="ghost" full onClick={() => setRemixFor(null)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </Screen>
  );
}
