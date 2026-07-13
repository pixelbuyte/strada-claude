import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Screen } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { Button, Segmented, Badge, IconButton } from "../components/ui";
import { RouteMap } from "../components/RouteMap";
import { ROUTES } from "../map/routes";
import { estCalories } from "../data/model";
import { useToast } from "../state/store";

const MOODS: { id: string; icon: IconName; label: string }[] = [
  { id: "calmer", icon: "leaf", label: "Calmer" },
  { id: "energized", icon: "bolt", label: "Energized" },
  { id: "tired", icon: "moon", label: "Tired" },
  { id: "neutral", icon: "heart", label: "Neutral" },
];

export function Recap() {
  const nav = useNavigate();
  const loc = useLocation();
  const { toast } = useToast();
  const routeId = (loc.state as { routeId?: string })?.routeId ?? "quiet-river";
  const route = ROUTES[routeId] ?? ROUTES["quiet-river"];
  const [feel, setFeel] = useState<"easier" | "right" | "harder">("right");
  const [mood, setMood] = useState("calmer");
  const [cal] = estCalories(route.minutes);

  return (
    <Screen>
      <div className="page-b page-enter">
        {/* Header */}
        <div className="recap-top pad-top">
          <IconButton name="close" label="Close" variant="ghost" onClick={() => nav("/")} />
          <IconButton name="share" label="Share walk" variant="ghost" onClick={() => toast({ text: "Walk shared to close friends", kind: "ok", icon: "share" })} />
        </div>

        <div className="recap-hero">
          <div className="recap-badge">
            <Icon name="check" size={22} stroke={2.6} />
          </div>
          <h1 className="t-h1" style={{ marginTop: 14 }}>Nice walk, Zen.</h1>
          <p className="t-body muted" style={{ marginTop: 5 }}>
            {route.name} · finished at 7:18 PM
          </p>
        </div>

        {/* Map */}
        <div className="recap-map">
          <RouteMap route={route} progress={1} animate={false} height="100%" markerScale={1.4} />
        </div>

        {/* Primary metrics */}
        <div className="recap-metrics">
          <RecapMetric v={`${route.minutes}:04`} l="Time" />
          <RecapMetric v={`${route.distanceMi}`} unit="mi" l="Distance" />
          <RecapMetric v="21:00" unit="/mi" l="Avg pace" />
          <RecapMetric v={`${cal}`} unit="cal" l="Energy" />
        </div>

        {/* Primary insight */}
        <div className="page">
          <div className="recap-insight">
            <span className="recap-insight-ico"><Icon name="pace" size={20} stroke={1.85} /></span>
            <div>
              <div className="t-body-strong" style={{ color: "#fff" }}>
                You held a steadier pace than your last three walks.
              </div>
              <div className="t-caption" style={{ color: "rgba(255,255,255,.7)", marginTop: 4 }}>
                Pace variation down 14% — most of it on the flat riverside stretch.
              </div>
            </div>
          </div>
        </div>

        {/* Feedback */}
        <div className="page" style={{ marginTop: 22 }}>
          <h3 className="t-h3" style={{ marginBottom: 12 }}>How did this walk feel?</h3>
          <Segmented
            value={feel}
            onChange={setFeel}
            options={[
              { value: "easier", label: "Easier" },
              { value: "right", label: "About right" },
              { value: "harder", label: "Harder" },
            ]}
          />

          <h3 className="t-h3" style={{ margin: "22px 0 12px" }}>How do you feel now?</h3>
          <div className="recap-moods">
            {MOODS.map((m) => (
              <button
                key={m.id}
                className={`recap-mood pressable ${mood === m.id ? "on" : ""}`}
                onClick={() => setMood(m.id)}
              >
                <Icon name={m.icon} size={22} stroke={1.8} />
                <span>{m.label}</span>
              </button>
            ))}
          </div>
          <p className="t-caption subtle" style={{ marginTop: 12, textAlign: "center", fontWeight: 480 }}>
            Your answers sharpen tomorrow's recommendation.
          </p>
        </div>

        {/* Progress + next */}
        <div className="section">
          <div className="recap-row">
            <div className="recap-row-ico ok"><Icon name="trophy" size={19} stroke={1.8} /></div>
            <div className="grow">
              <div className="t-body-strong">Personal best: steadiest 1.3-mi pace</div>
              <div className="t-caption muted" style={{ marginTop: 2 }}>Beat your June 21 walk by 9 seconds</div>
            </div>
          </div>
          <div className="recap-row">
            <div className="recap-row-ico"><Icon name="target" size={19} stroke={1.8} /></div>
            <div className="grow">
              <div className="t-body-strong">Weekly goal: 4 of 4 walks</div>
              <div className="t-caption muted" style={{ marginTop: 2 }}>Goal complete — nicely done this week</div>
            </div>
            <Badge tone="green" icon="check">Done</Badge>
          </div>
        </div>

        <div className="page" style={{ marginTop: 20 }}>
          <Button full icon="home" onClick={() => nav("/")}>Back to home</Button>
          <div style={{ height: 10 }} />
          <Button variant="secondary" full icon="route" onClick={() => nav("/walk")}>Plan tomorrow's walk</Button>
        </div>
      </div>
    </Screen>
  );
}

function RecapMetric({ v, unit, l }: { v: string; unit?: string; l: string }) {
  return (
    <div className="recap-metric">
      <div className="recap-metric-v num">
        {v}
        {unit && <span className="recap-metric-u">{unit}</span>}
      </div>
      <div className="recap-metric-l">{l}</div>
    </div>
  );
}
