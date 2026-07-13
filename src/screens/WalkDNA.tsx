import { useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { ProgressRing, SectionLabel, Badge } from "../components/ui";
import { DNA } from "../data/model";

export function WalkDNA() {
  const nav = useNavigate();

  return (
    <Screen>
      <PageHeader title="Walk DNA" back onBack={() => nav(-1)} right={<Badge tone="blue" icon="spark">Learning</Badge>} />
      <div className="page page-b page-enter">
        {/* Confidence hero */}
        <div className="dna-hero">
          <ProgressRing value={DNA.confidence / 100} size={92} stroke={8} tone="blue">
            <div className="col center">
              <span className="num" style={{ fontSize: 24, fontWeight: 720, lineHeight: 1 }}>{DNA.confidence}</span>
              <span className="t-micro subtle" style={{ marginTop: 2 }}>of 100</span>
            </div>
          </ProgressRing>
          <div className="grow">
            <h1 className="t-h2">Your Walk DNA</h1>
            <p className="t-body muted" style={{ marginTop: 4, fontSize: 13.5 }}>
              Built from {DNA.walksLogged} walks. Getting sharper with every route.
            </p>
          </div>
        </div>

        {/* Core stats */}
        <div className="dna-grid">
          <DnaStat icon="pace" label="Comfortable pace" value="21:00" unit="/mi" sub={`Range ${DNA.paceLo}:00–${DNA.paceHi}:00`} />
          <DnaStat icon="footsteps" label="Stride" value={`${DNA.strideCm}`} unit="cm" sub={DNA.stride} />
          <DnaStat icon="clock" label="Comfortable for" value={`${DNA.staminaMin}`} unit="min" sub={`Ease-up ~${DNA.slowdownMin} min`} />
          <DnaStat icon="elevation" label="Hill tolerance" value={`${DNA.elevationTolerance}`} unit="/100" sub="Improving" />
        </div>

        {/* Preferred window */}
        <div className="dna-window">
          <div className="row gap-6">
            <div className="dna-window-ico"><Icon name="moon" size={19} stroke={1.8} /></div>
            <div>
              <div className="t-caption subtle">Preferred walking window</div>
              <div className="t-body-strong">{DNA.preferredWindow}</div>
            </div>
          </div>
          <div className="chip-wrap">
            {DNA.routePrefs.map((p) => (
              <Badge key={p} tone="neutral">{p}</Badge>
            ))}
          </div>
        </div>

        {/* Consistency bar */}
        <div className="block-card" style={{ marginTop: 16 }}>
          <div className="row between" style={{ marginBottom: 10 }}>
            <span className="t-body-strong">Consistency</span>
            <span className="t-body-strong num tone-blue">{DNA.consistency}<span className="muted" style={{ fontWeight: 500 }}>/100</span></span>
          </div>
          <div className="dna-track"><div className="dna-track-fill" style={{ width: `${DNA.consistency}%` }} /></div>
          <p className="t-caption muted" style={{ marginTop: 10 }}>
            You hold a steady pace on most walks. Consistency is highest on 20–30 minute flat routes.
          </p>
        </div>

        {/* What we've learned */}
        <section className="section" style={{ padding: "26px 0 0" }}>
          <SectionLabel>What we're confident about</SectionLabel>
          <div className="col gap-3">
            <LearnRow done icon="pace" text="Your comfortable pace and range" />
            <LearnRow done icon="clock" text="How long you like to walk" />
            <LearnRow done icon="leaf" text="You prefer quiet, flat, well-lit streets" />
            <LearnRow done icon="moon" text="You walk faster and steadier in the evening" />
          </div>
        </section>

        {/* Still learning */}
        <section className="section" style={{ padding: "22px 0 0" }}>
          <SectionLabel>Still learning</SectionLabel>
          <div className="col gap-3">
            <LearnRow icon="elevation" text="Exactly how steep hills affect your timing" />
            <LearnRow icon="friends" text="Your pace when walking with friends" />
            <LearnRow icon="wind" text="How weather changes your route choices" />
          </div>
          <div className="dna-tip">
            <Icon name="lightbulb" size={17} stroke={1.8} />
            <span>Walk a couple of routes with a gentle hill this week and we'll refine your elevation estimate.</span>
          </div>
        </section>
      </div>
    </Screen>
  );
}

function DnaStat({ icon, label, value, unit, sub }: { icon: IconName; label: string; value: string; unit: string; sub: string }) {
  return (
    <div className="dna-stat">
      <div className="dna-stat-ico"><Icon name={icon} size={18} stroke={1.85} /></div>
      <div className="t-caption subtle" style={{ marginTop: 10 }}>{label}</div>
      <div className="metric-value num" style={{ fontSize: 22, marginTop: 3 }}>{value}<span className="metric-unit">{unit}</span></div>
      <div className="t-caption muted" style={{ marginTop: 3 }}>{sub}</div>
    </div>
  );
}

function LearnRow({ icon, text, done }: { icon: IconName; text: string; done?: boolean }) {
  return (
    <div className="learn-row">
      <div className={`learn-ico ${done ? "done" : ""}`}>
        {done ? <Icon name="check" size={15} stroke={2.5} /> : <Icon name={icon} size={16} stroke={1.9} />}
      </div>
      <span className="t-body" style={{ fontSize: 14, fontWeight: 520, color: done ? "var(--ink-800)" : "var(--ink-600)" }}>{text}</span>
      {!done && <span className="learn-progress"><span style={{ width: "40%" }} /></span>}
    </div>
  );
}
