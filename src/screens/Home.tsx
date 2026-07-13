import { useNavigate } from "react-router-dom";
import { Screen } from "../components/Shell";
import { Icon } from "../components/Icon";
import { Avatar, Button, ProgressRing, SectionLabel, Badge } from "../components/ui";
import { RouteMap } from "../components/RouteMap";
import { InsightCard } from "../components/pieces";
import { ROUTES, paceRange } from "../map/routes";
import {
  WEATHER,
  WEEK,
  INSIGHTS,
  DNA,
  CHALLENGES,
  finishWindow,
} from "../data/model";
import { greeting, NOW_MIN, useApp } from "../state/store";

export function Home() {
  const nav = useNavigate();
  const { state } = useApp();
  const route = ROUTES["quiet-river"];
  const finish = finishWindow(NOW_MIN, route.minutes);
  const challenge = CHALLENGES[0];

  return (
    <Screen>
      <div className="page-b page-enter">
        {/* Greeting */}
        <div className="home-top">
          <div className="grow">
            <div className="greet-title">{greeting()}, {DNA.name}</div>
            <div className="greet-sub">
              <span><Icon name="sun" size={15} stroke={1.8} style={{ verticalAlign: "-3px", marginRight: 4, color: "var(--amber-500)" }} />{WEATHER.tempF}°F {WEATHER.label}</span>
              <span className="greet-dot" />
              <span>Sunset in {WEATHER.sunsetIn}</span>
            </div>
          </div>
          <div className="row gap-4">
            <div className="streak-pill"><Icon name="flame" size={15} />6</div>
            <button onClick={() => nav("/settings")} aria-label="Profile and settings" className="pressable">
              <Avatar name="Zen Ito" size={40} ring />
            </button>
          </div>
        </div>

        {/* Hero — today's recommended walk */}
        <section className="hero">
          <div className="hero-map">
            <RouteMap route={route} height="100%" markerScale={1.35} />
            <div className="hero-map-fade" />
            <div className="hero-chips">
              <span className="hero-tag"><Icon name="lamp" size={14} stroke={1.9} style={{ color: "var(--amber-500)" }} />Well-lit</span>
              <span className="hero-tag"><Icon name="clock" size={14} stroke={1.9} />Finish ~{finish.split("–")[1]}</span>
            </div>
          </div>
          <div className="hero-body">
            <div className="hero-eyebrow">
              <Icon name="spark" size={13} />Today for you
            </div>
            <div className="row between" style={{ alignItems: "flex-start" }}>
              <div>
                <div className="hero-name">{route.name}</div>
                <div className="t-body muted" style={{ marginTop: 3 }}>Built for your next {route.minutes} minutes</div>
              </div>
            </div>

            <div className="hero-metrics">
              <div className="hero-metric">
                <span className="hm-v num">{route.distanceMi} mi</span>
                <span className="hm-l">Distance</span>
              </div>
              <div className="hero-metric">
                <span className="hm-v num">{route.minutes} min</span>
                <span className="hm-l">{paceRange(route)}</span>
              </div>
              <div className="hero-metric">
                <span className="hm-v" style={{ textTransform: "capitalize" }}>{route.climb}</span>
                <span className="hm-l">+{route.elevationFt} ft</span>
              </div>
            </div>

            <div className="reason">
              <span className="reason-ico"><Icon name="lightbulb" size={17} stroke={1.8} /></span>
              <span className="reason-text">{route.reason}</span>
            </div>

            <div className="hero-actions">
              <Button icon="play" full onClick={() => nav("/live", { state: { routeId: route.id } })}>
                Start walk
              </Button>
              <Button variant="secondary" icon="route" onClick={() => nav("/walk", { state: { remix: route.id } })}>
                Remix
              </Button>
            </div>
          </div>
        </section>

        {/* Week at a glance */}
        <section className="section">
          <SectionLabel action={<button className="link-sm" onClick={() => nav("/progress")}>Details</button>}>
            This week
          </SectionLabel>
          <div className="block-card">
            <div className="week-row">
              <ProgressRing value={WEEK.doneWalks / WEEK.goalWalks} size={64} stroke={6}>
                <div className="col center">
                  <span className="num" style={{ fontSize: 18, fontWeight: 700, lineHeight: 1 }}>{WEEK.doneWalks}</span>
                  <span className="t-micro subtle" style={{ marginTop: 2 }}>of {WEEK.goalWalks}</span>
                </div>
              </ProgressRing>
              <div className="grow">
                <div className="t-body-strong">{WEEK.doneWalks} of {WEEK.goalWalks} walks complete</div>
                <div className="t-caption muted" style={{ marginTop: 3 }}>
                  {WEEK.doneMinutes} of {WEEK.goalMinutes} planned minutes
                </div>
                <div className="row gap-4" style={{ marginTop: 8 }}>
                  <Badge tone="green" icon="pace">Pace +{WEEK.paceDeltaPct}%</Badge>
                  <span className="t-caption subtle">vs last week</span>
                </div>
              </div>
            </div>
            <div className="week-dots" aria-hidden>
              {Array.from({ length: WEEK.goalWalks }).map((_, i) => (
                <span key={i} className={`week-dot ${i < WEEK.doneWalks ? "done" : ""}`} />
              ))}
            </div>
          </div>
        </section>

        {/* Latest insight */}
        <section className="section">
          <SectionLabel action={<button className="link-sm" onClick={() => nav("/dna")}>Walk DNA</button>}>
            Latest insight
          </SectionLabel>
          <InsightCard insight={INSIGHTS[0]} onClick={() => nav("/dna")} />
        </section>

        {/* Challenge (only one, relevant) */}
        <section className="section">
          <SectionLabel action={<button className="link-sm" onClick={() => nav("/friends")}>All</button>}>
            Friend challenge
          </SectionLabel>
          <button className="challenge-mini pressable" onClick={() => nav("/friends")}>
            <div className="row between" style={{ width: "100%" }}>
              <div className="row gap-6">
                <div className="challenge-ico"><Icon name="trophy" size={19} stroke={1.8} /></div>
                <div style={{ textAlign: "left" }}>
                  <div className="t-body-strong">{challenge.title}</div>
                  <div className="t-caption muted" style={{ marginTop: 2 }}>{challenge.detail} · {challenge.endsIn}</div>
                </div>
              </div>
              <Badge tone="blue">{challenge.unit}</Badge>
            </div>
          </button>
        </section>
      </div>
    </Screen>
  );
}
