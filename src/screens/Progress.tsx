import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon } from "../components/Icon";
import { Segmented, SectionLabel, Badge, Avatar } from "../components/ui";
import { LineChart, BarChart, CompareRow } from "../components/charts";
import { InsightCard } from "../components/pieces";
import { RouteMap } from "../components/RouteMap";
import { ROUTES } from "../map/routes";
import {
  PACE_TREND,
  WEEK_MINUTES,
  INSIGHTS,
  HISTORY,
  DNA,
} from "../data/model";

export function Progress() {
  const nav = useNavigate();
  const [period, setPeriod] = useState<"week" | "month" | "year">("week");
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? HISTORY : HISTORY.filter((h) => h.style.toLowerCase() === filter);

  return (
    <Screen>
      <PageHeader
        large
        title="Progress"
        subtitle="How your walking is changing over time"
        right={<Avatar name="Zen Ito" size={36} />}
      />
      <div className="page page-b">
        <div style={{ margin: "6px 0 20px" }}>
          <Segmented
            value={period}
            onChange={setPeriod}
            options={[
              { value: "week", label: "This week" },
              { value: "month", label: "Month" },
              { value: "year", label: "Year" },
            ]}
          />
        </div>

        {/* This week tiles */}
        <div className="stat-grid" style={{ marginBottom: 12 }}>
          <StatTile icon="clock" label="Total time" value="96" unit="min" sub="+22 vs last week" tone="up" />
          <StatTile icon="route" label="Distance" value="4.5" unit="mi" sub="3 walks" />
        </div>
        <div className="stat-grid">
          <StatTile icon="target" label="Goal" value="100" unit="%" sub="4 of 4 walks" tone="up" />
          <StatTile icon="flame" label="Streak" value="6" unit="wks" sub="Personal best" />
        </div>

        {/* Pace */}
        <section className="section" style={{ padding: "26px 0 0" }}>
          <SectionLabel action={<span className="t-caption" style={{ color: "var(--green-600)", fontWeight: 640 }}>▼ 10% faster</span>}>
            Pace · 8 weeks
          </SectionLabel>
          <div className="block-card">
            <div className="row between" style={{ marginBottom: 8 }}>
              <div>
                <div className="metric-value num" style={{ fontSize: 26 }}>21:00<span className="metric-unit">/mi</span></div>
                <div className="t-caption muted" style={{ marginTop: 2 }}>Comfortable average pace</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="t-body-strong num">19:30<span className="muted" style={{ fontWeight: 500 }}> /mi</span></div>
                <div className="t-caption muted">Fastest sustainable</div>
              </div>
            </div>
            <LineChart data={PACE_TREND} unit="/mi" format={(v) => `${Math.floor(v)}:${String(Math.round((v % 1) * 60)).padStart(2, "0")}`} />
            <div className="chart-note">
              <Icon name="info" size={14} stroke={1.9} />
              Lower is faster. You're improving while your reported effort holds steady.
            </div>
          </div>
        </section>

        {/* Weekly minutes */}
        <section className="section" style={{ padding: "22px 0 0" }}>
          <SectionLabel>Walking time this week</SectionLabel>
          <div className="block-card">
            <BarChart data={WEEK_MINUTES} highlightLabel="Fri" />
          </div>
        </section>

        {/* Stamina */}
        <section className="section" style={{ padding: "22px 0 0" }}>
          <SectionLabel>Stamina</SectionLabel>
          <div className="stat-grid">
            <StatTile icon="footsteps" label="Longest comfortable" value="58" unit="min" sub="Jun 29 · 2.8 mi" />
            <StatTile icon="pace" label="You ease up around" value="18" unit="min" sub="Later than in June" tone="up" />
          </div>
        </section>

        {/* Route behavior */}
        <section className="section" style={{ padding: "22px 0 0" }}>
          <SectionLabel>Route behavior</SectionLabel>
          <div className="block-card">
            <CompareRow label="Time of day" a={{ name: "Morning", value: 22.3 }} b={{ name: "Evening", value: 20.7 }} format={fmtPace} unit="/mi" />
            <CompareRow label="Terrain" a={{ name: "Flat", value: 20.9 }} b={{ name: "Hilly", value: 22.8 }} format={fmtPace} unit="/mi" />
            <CompareRow label="Company" a={{ name: "Solo", value: 21.1 }} b={{ name: "Friends", value: 21.9 }} format={fmtPace} unit="/mi" />
          </div>
        </section>

        {/* DNA insights */}
        <section className="section" style={{ padding: "22px 0 0" }}>
          <SectionLabel action={<button className="link-sm" onClick={() => nav("/dna")}>Walk DNA</button>}>
            What we've learned
          </SectionLabel>
          <div className="col gap-6">
            {INSIGHTS.slice(1, 4).map((i) => (
              <InsightCard key={i.id} insight={i} onClick={() => nav("/dna")} />
            ))}
          </div>
        </section>

        {/* History */}
        <section className="section" style={{ padding: "24px 0 0" }}>
          <SectionLabel>History</SectionLabel>
          <div className="chip-wrap" style={{ marginBottom: 14 }}>
            {["all", "quiet", "park", "city", "waterfront"].map((f) => (
              <button key={f} className={`filter-chip ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)}>
                {f === "all" ? "All walks" : f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="col gap-3">
            {filtered.map((h) => {
              const route = ROUTES[h.routeId as string] ?? ROUTES["quiet-river"];
              return (
                <button key={h.id} className="history-row pressable" onClick={() => nav(`/route/${route.id}`)}>
                  <div className="history-thumb">
                    <RouteMap route={route} animate={false} height="100%" markerScale={1.7} />
                  </div>
                  <div className="grow">
                    <div className="t-body-strong">{h.routeName}</div>
                    <div className="t-caption muted" style={{ marginTop: 2 }}>{h.when}</div>
                    <div className="row gap-4" style={{ marginTop: 7 }}>
                      <span className="hist-stat num">{h.minutes} min</span>
                      <span className="hist-dot" />
                      <span className="hist-stat num">{h.distanceMi} mi</span>
                      <span className="hist-dot" />
                      <span className="hist-stat num">{fmtPace(h.paceMin)}/mi</span>
                    </div>
                  </div>
                  <Badge tone={h.mood === "calmer" ? "green" : h.mood === "tired" ? "amber" : "neutral"}>
                    {h.mood}
                  </Badge>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </Screen>
  );
}

function fmtPace(v: number) {
  const m = Math.floor(v);
  const s = Math.round((v % 1) * 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function StatTile({
  icon,
  label,
  value,
  unit,
  sub,
  tone,
}: {
  icon: import("../components/Icon").IconName;
  label: string;
  value: string;
  unit?: string;
  sub?: string;
  tone?: "up";
}) {
  return (
    <div className="stat-tile">
      <div className="st-top">
        <span className="st-label">{label}</span>
        <Icon name={icon} size={17} stroke={1.8} />
      </div>
      <div className="metric-value num" style={{ fontSize: 27 }}>
        {value}
        {unit && <span className="metric-unit">{unit}</span>}
      </div>
      {sub && (
        <div className="t-caption" style={{ marginTop: 6, color: tone === "up" ? "var(--green-600)" : "var(--ink-500)", fontWeight: 540 }}>
          {tone === "up" && <Icon name="chevron-up" size={12} stroke={2.4} style={{ display: "inline", verticalAlign: "-1px" }} />}
          {sub}
        </div>
      )}
    </div>
  );
}
