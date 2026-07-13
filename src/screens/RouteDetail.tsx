import { useParams, useNavigate } from "react-router-dom";
import { Screen } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { Button, Badge, IconButton, SafetyMeter, Avatar } from "../components/ui";
import { RouteMap } from "../components/RouteMap";
import { ElevationProfile } from "../components/charts";
import { StickyFooter } from "../components/forms";
import { ROUTES, paceRange } from "../map/routes";
import { estCalories, finishWindow } from "../data/model";
import { NOW_MIN, useToast } from "../state/store";

const REVIEWS = [
  { name: "Mara Ellis", when: "3 days ago", rating: 5, text: "Genuinely quiet after 6pm and the riverside stretch is lovely. Sidewalks are smooth the whole way." },
  { name: "Sam Okafor", when: "1 week ago", rating: 4, text: "Great flat loop. One crossing at Center Ave can be busy at rush hour, otherwise calm." },
];

export function RouteDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { toast } = useToast();
  const route = ROUTES[id ?? "quiet-river"] ?? ROUTES["quiet-river"];
  const [calLo, calHi] = estCalories(route.minutes);
  const finish = finishWindow(NOW_MIN, route.minutes);

  return (
    <Screen>
      <div className="page-b page-enter">
        {/* Map hero */}
        <div className="detail-map">
          <RouteMap route={route} height="100%" markerScale={1.5} />
          <div className="detail-map-top pad-top">
            <IconButton name="arrow-left" label="Back" variant="surface" onClick={() => nav(-1)} />
            <div className="row gap-4">
              <IconButton name="heart" label="Save" variant="surface" onClick={() => toast({ text: "Saved to your routes", kind: "ok", icon: "heart" })} />
              <IconButton name="share" label="Share" variant="surface" onClick={() => toast({ text: "Route link copied", kind: "ok", icon: "share" })} />
            </div>
          </div>
        </div>

        <div className="page">
          {/* Title */}
          <div className="detail-head">
            <div className="row between" style={{ alignItems: "flex-start" }}>
              <div className="grow">
                <h1 className="t-h1">{route.name}</h1>
                <div className="row gap-3" style={{ marginTop: 6 }}>
                  <Icon name="star" size={15} filled style={{ color: "var(--amber-500)" }} />
                  <span className="t-body-strong">4.8</span>
                  <span className="t-caption muted">· 214 reviews · Rivermont</span>
                </div>
              </div>
              <SafetyMeter level={route.safety} label="Very safe" />
            </div>
            <div className="chip-wrap" style={{ marginTop: 14 }}>
              {route.tags.map((t) => (
                <Badge key={t} tone="blue">{t}</Badge>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="detail-metrics">
            <DMetric icon="clock" v={`${route.minutes}`} unit="min" l="For you" />
            <DMetric icon="route" v={`${route.distanceMi}`} unit="mi" l="Distance" />
            <DMetric icon="elevation" v={`+${route.elevationFt}`} unit="ft" l={route.climb[0].toUpperCase() + route.climb.slice(1)} />
            <DMetric icon="flame" v={`${calLo}`} unit="cal" l={`to ${calHi}`} />
          </div>

          <div className="detail-note">
            <Icon name="pace" size={15} stroke={1.9} />
            Expected {route.minutes}–{route.minutes + 3} min at your usual {paceRange(route)} · finish {finish}
          </div>

          {/* Elevation */}
          <section className="detail-section">
            <h3 className="t-h3" style={{ marginBottom: 4 }}>Elevation</h3>
            <p className="t-caption muted" style={{ marginBottom: 10 }}>Mostly flat with one gentle rise near the park.</p>
            <div className="block-card" style={{ padding: "14px 12px 8px" }}>
              <ElevationProfile data={route.elevation} peakFt={route.elevationFt} />
            </div>
          </section>

          {/* Safety */}
          <section className="detail-section">
            <h3 className="t-h3" style={{ marginBottom: 10 }}>Safety & surface</h3>
            <div className="safety-grid">
              <SafetyItem icon="lamp" label="Lighting" value="Well-lit" tone="green" />
              <SafetyItem icon="crossing" label="Crossings" value={`${route.crossings} major`} tone="amber" />
              <SafetyItem icon="footsteps" label="Sidewalks" value="Continuous" tone="green" />
              <SafetyItem icon="shield" label="Isolated stretches" value="None" tone="green" />
            </div>
            <div className="detail-alert">
              <Icon name="info" size={16} stroke={1.9} />
              <span>Mostly well-lit, with two signalized crossings at Center Ave and 3rd St.</span>
            </div>
          </section>

          {/* Conditions */}
          <section className="detail-section">
            <h3 className="t-h3" style={{ marginBottom: 10 }}>Conditions today</h3>
            <div className="col gap-3">
              <ConditionRow icon="sun" label="Weather" value="Clear, 64°F — good for walking" tone="green" />
              <ConditionRow icon="refresh" label="Freshness" value="Path data updated 2 days ago" tone="neutral" />
              <ConditionRow icon="warning" label="Construction" value="No closures reported" tone="green" />
            </div>
          </section>

          {/* Reviews */}
          <section className="detail-section">
            <div className="row between" style={{ marginBottom: 12 }}>
              <h3 className="t-h3">Reviews</h3>
              <button className="link-sm">See all 214</button>
            </div>
            <div className="col gap-4">
              {REVIEWS.map((r) => (
                <div key={r.name} className="review">
                  <div className="row gap-4" style={{ marginBottom: 8 }}>
                    <Avatar name={r.name} size={34} />
                    <div className="grow">
                      <div className="t-body-strong" style={{ fontSize: 14 }}>{r.name}</div>
                      <div className="row gap-2" style={{ marginTop: 1 }}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Icon key={i} name="star" size={11} filled style={{ color: i < r.rating ? "var(--amber-500)" : "var(--line-strong)" }} />
                        ))}
                        <span className="t-caption subtle" style={{ marginLeft: 4 }}>{r.when}</span>
                      </div>
                    </div>
                  </div>
                  <p className="t-body" style={{ fontSize: 13.5, color: "var(--ink-600)" }}>{r.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <StickyFooter>
        <div className="row gap-4">
          <Button icon="play" full onClick={() => nav("/live", { state: { routeId: route.id } })}>Start route</Button>
          <Button variant="secondary" icon="sliders" onClick={() => nav("/walk", { state: { remix: route.id } })}>Remix</Button>
        </div>
      </StickyFooter>
    </Screen>
  );
}

function DMetric({ icon, v, unit, l }: { icon: IconName; v: string; unit: string; l: string }) {
  return (
    <div className="detail-metric">
      <Icon name={icon} size={16} stroke={1.85} style={{ color: "var(--ink-400)" }} />
      <div className="metric-value num" style={{ fontSize: 19, marginTop: 8 }}>{v}<span className="metric-unit">{unit}</span></div>
      <div className="metric-label">{l}</div>
    </div>
  );
}

function SafetyItem({ icon, label, value, tone }: { icon: IconName; label: string; value: string; tone: "green" | "amber" }) {
  return (
    <div className="safety-item">
      <div className={`safety-item-ico ${tone}`}><Icon name={icon} size={18} stroke={1.85} /></div>
      <div>
        <div className="t-caption subtle">{label}</div>
        <div className="t-body-strong" style={{ fontSize: 14 }}>{value}</div>
      </div>
    </div>
  );
}

function ConditionRow({ icon, label, value, tone }: { icon: IconName; label: string; value: string; tone: "green" | "neutral" }) {
  return (
    <div className="condition-row">
      <div className={`condition-ico ${tone}`}><Icon name={icon} size={17} stroke={1.9} /></div>
      <div className="grow">
        <div className="t-caption subtle">{label}</div>
        <div className="t-body" style={{ fontSize: 13.5, fontWeight: 540, color: "var(--ink-700)" }}>{value}</div>
      </div>
    </div>
  );
}
