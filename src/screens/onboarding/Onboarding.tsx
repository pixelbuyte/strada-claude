import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { StatusBar } from "../../components/Shell";
import { Icon, type IconName } from "../../components/Icon";
import { Button, Chip, IconButton, ProgressRing, Badge } from "../../components/ui";
import { SmartSlider } from "../../components/SmartSlider";
import { ChoiceCard, ChoiceGrid } from "../../components/forms";
import { RouteMap } from "../../components/RouteMap";
import { ROUTES } from "../../map/routes";
import { useApp } from "../../state/store";

const TOTAL = 7; // profile steps (welcome + result bookend it)

function cmToFtIn(cm: number) {
  const totalIn = cm / 2.54;
  const ft = Math.floor(totalIn / 12);
  const inch = Math.round(totalIn % 12);
  return `${ft}'${inch}"`;
}

export function Onboarding() {
  const nav = useNavigate();
  const { setOnboarding, completeOnboarding } = useApp();
  const [step, setStep] = useState(0); // 0 welcome, 1..7 profile, 8 result

  const [heightCm, setHeightCm] = useState(173);
  const [weightKg, setWeightKg] = useState(72);
  const [age, setAge] = useState("35–44");
  const [stride, setStride] = useState("");
  const [fitness, setFitness] = useState("");
  const [endurance, setEndurance] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [prefs, setPrefs] = useState<string[]>(["quiet", "flat"]);
  const [weekday, setWeekday] = useState(30);
  const [weekend, setWeekend] = useState(45);
  const [social, setSocial] = useState("");
  const [perms, setPerms] = useState<Record<string, boolean>>({});

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const toggleGoal = (id: string) =>
    setGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : g.length >= 3 ? g : [...g, id]));
  const togglePref = (id: string) =>
    setPrefs((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const finish = () => {
    setOnboarding({
      basics: { heightCm, weightKg, ageBand: age },
      stride: stride || "balanced",
      fitness: fitness || "somewhat",
      endurance: endurance || "2030",
      goals: goals.length ? goals : ["consistency"],
      routePrefs: prefs,
      avoid: ["hills", "busy"],
      weekdayTime: weekday,
      weekendTime: weekend,
      social: social || "sometimes",
    });
    completeOnboarding();
    nav("/");
  };

  // ---- Welcome ----
  if (step === 0) {
    return (
      <div className="screen ob-welcome">
        <StatusBar />
        <div className="ob-welcome-map">
          <RouteMap route={ROUTES["quiet-river"]} animate height="100%" markerScale={1.5} />
          <div className="ob-welcome-scrim" />
        </div>
        <div className="ob-welcome-body">
          <div className="ob-logo">
            <span className="ob-logo-mark"><Icon name="footsteps" size={22} stroke={1.9} /></span>
            Walk DNA
          </div>
          <h1 className="t-display" style={{ marginTop: 18, maxWidth: 320 }}>
            Routes built around how you walk.
          </h1>
          <p className="t-body muted" style={{ marginTop: 10, maxWidth: 320 }}>
            Tell us a little about you, and Walk DNA builds walks that fit your pace, your time, and your neighborhood.
          </p>
          <div style={{ marginTop: 22 }}>
            <Button full icon="spark" onClick={next}>Build my Walk DNA</Button>
            <button className="ghost-row" style={{ marginTop: 8 }} onClick={() => { completeOnboarding(); nav("/explore"); }}>
              Explore first
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---- Result ----
  if (step === 8) {
    const startDuration = endurance === "tire" ? 18 : endurance === "hour" ? 40 : endurance === "longer" ? 45 : 24;
    const paceLo = fitness === "start" ? 23 : fitness === "high" ? 18 : 20;
    return (
      <div className="screen ob-result">
        <StatusBar />
        <div className="screen-scroll pad-top">
          <div className="page page-b" style={{ paddingTop: 10 }}>
            <div className="ob-result-badge">
              <ProgressRing value={0.55} size={78} stroke={7} tone="blue">
                <Icon name="footsteps" size={26} stroke={1.8} style={{ color: "var(--blue-600)" }} />
              </ProgressRing>
            </div>
            <h1 className="t-h1" style={{ textAlign: "center", marginTop: 16 }}>Your Walk DNA is ready</h1>
            <p className="t-body muted" style={{ textAlign: "center", marginTop: 6, padding: "0 20px" }}>
              Here's where we'll start. It sharpens after your first few walks.
            </p>

            <div className="ob-result-card">
              <RouteMap route={ROUTES["quiet-river"]} height={150} markerScale={1.4} />
              <div style={{ padding: 16 }}>
                <div className="row between">
                  <div className="t-micro" style={{ color: "var(--blue-600)" }}>Your first route</div>
                  <Badge tone="green" icon="check">Confidence: building</Badge>
                </div>
                <div className="hero-name" style={{ fontSize: 19, marginTop: 6 }}>Quiet River Loop</div>
                <p className="t-body muted" style={{ fontSize: 13.5, marginTop: 4 }}>
                  A {startDuration}-minute quiet loop with low elevation. We'll refine your pace after your first three walks.
                </p>
              </div>
            </div>

            <div className="ob-summary">
              <SummaryRow icon="clock" label="Comfortable starting duration" value={`${startDuration} minutes`} />
              <SummaryRow icon="pace" label="Estimated pace range" value={`${paceLo}:00–${paceLo + 3}:00 /mi`} />
              <SummaryRow icon="leaf" label="Route preference" value={prefs.slice(0, 3).map(prefLabel).join(", ") || "Quiet, flat"} />
              <SummaryRow icon="calendar" label="First-week plan" value="3 easy walks, building gently" />
            </div>
          </div>
        </div>
        <div className="sticky-footer">
          <Button full icon="play" onClick={finish}>Start my first route</Button>
          <button className="ghost-row" style={{ marginTop: 6 }} onClick={() => setStep(1)}>Adjust profile</button>
        </div>
      </div>
    );
  }

  // ---- Profile steps 1..7 ----
  const canContinue = !(
    (step === 2 && (!stride || !fitness || !endurance)) ||
    (step === 3 && goals.length === 0) ||
    (step === 6 && !social)
  );

  return (
    <div className="screen ob-step">
      <StatusBar />
      <div className="ob-header pad-top">
        <IconButton name="arrow-left" label="Back" variant="ghost" onClick={back} />
        <div className="ob-progress">
          <div className="ob-progress-fill" style={{ width: `${(step / TOTAL) * 100}%` }} />
        </div>
        <span className="ob-step-count num">{step}/{TOTAL}</span>
      </div>

      <div className="screen-scroll">
        <div className="page" style={{ paddingBottom: 130, paddingTop: 8 }} key={step}>
          <div className="ob-fade">
            {step === 1 && (
              <>
                <ObTitle title="A few basics" sub="Approximate is fine — you can change this later." />
                <div className="ob-field">
                  <SmartSlider
                    label="Height" min={140} max={210} value={heightCm} onChange={setHeightCm}
                    valueText={`${cmToFtIn(heightCm)} · ${heightCm} cm`} formatBound={(v) => `${cmToFtIn(v)}`}
                  />
                </div>
                <div className="ob-field">
                  <SmartSlider
                    label="Weight" min={40} max={140} value={weightKg} onChange={setWeightKg}
                    valueText={`${weightKg} kg · ${Math.round(weightKg * 2.205)} lb`} formatBound={(v) => `${v} kg`}
                  />
                </div>
                <div className="ob-field">
                  <div className="slider-label" style={{ marginBottom: 12 }}>Age range</div>
                  <div className="chip-wrap">
                    {["18–24", "25–34", "35–44", "45–54", "55+"].map((a) => (
                      <button key={a} className={`filter-chip ${age === a ? "on" : ""}`} onClick={() => setAge(a)}>{a}</button>
                    ))}
                  </div>
                </div>
                <button className="ob-smart-defaults" onClick={() => { setHeightCm(170); setWeightKg(70); setAge("25–34"); }}>
                  <Icon name="spark" size={16} /> Use smart defaults
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <ObTitle title="How you move" sub="This helps us estimate your natural stride and pace." />
                <ObQuestion label="How do you naturally walk?" />
                <ChoiceList value={stride} onChange={setStride} options={[
                  { id: "short", icon: "footsteps", title: "Short, quick steps" },
                  { id: "balanced", icon: "walk", title: "Balanced stride" },
                  { id: "long", icon: "route", title: "Long, relaxed stride" },
                  { id: "unsure", icon: "info", title: "Not sure" },
                ]} />
                <ObQuestion label="Your current walking fitness?" />
                <ChoiceList value={fitness} onChange={setFitness} options={[
                  { id: "start", icon: "leaf", title: "Just getting started" },
                  { id: "somewhat", icon: "heart", title: "Somewhat active" },
                  { id: "regular", icon: "pace", title: "Regularly active" },
                  { id: "high", icon: "bolt", title: "Highly active" },
                ]} />
                <ObQuestion label="Which sounds most like you?" />
                <ChoiceList value={endurance} onChange={setEndurance} options={[
                  { id: "tire", icon: "moon", title: "I tire quickly" },
                  { id: "2030", icon: "clock", title: "Comfortable for 20–30 minutes" },
                  { id: "hour", icon: "footsteps", title: "I can walk about an hour" },
                  { id: "longer", icon: "trees", title: "I prefer longer walks" },
                ]} />
              </>
            )}

            {step === 3 && (
              <>
                <ObTitle title="What should walking help with?" sub="Pick up to three. We'll prioritize them in order." />
                <ChoiceGrid cols={2}>
                  {[
                    { id: "consistency", icon: "calendar", t: "Consistency" },
                    { id: "stress", icon: "leaf", t: "Stress relief" },
                    { id: "stamina", icon: "bolt", t: "Stamina" },
                    { id: "weight", icon: "target", t: "Weight" },
                    { id: "explore", icon: "compass", t: "Exploring" },
                    { id: "pace", icon: "pace", t: "Faster pace" },
                    { id: "friends", icon: "friends", t: "With friends" },
                    { id: "recovery", icon: "heart", t: "Recovery" },
                  ].map((o) => (
                    <ChoiceCard
                      key={o.id} layout="grid" icon={o.icon as IconName} title={o.t}
                      selected={goals.includes(o.id)}
                      rank={goals.includes(o.id) ? goals.indexOf(o.id) + 1 : undefined}
                      onClick={() => toggleGoal(o.id)}
                    />
                  ))}
                </ChoiceGrid>
                <p className="t-caption subtle" style={{ marginTop: 14, textAlign: "center", fontWeight: 480 }}>
                  {goals.length}/3 selected
                </p>
              </>
            )}

            {step === 4 && (
              <>
                <ObTitle title="What makes a route feel right?" sub="Choose any that fit. We build around the ones you pick." />
                <div className="chip-wrap">
                  {[
                    { id: "quiet", l: "Quiet", i: "leaf" },
                    { id: "scenic", l: "Scenic", i: "camera" },
                    { id: "safest", l: "Safest", i: "shield" },
                    { id: "fastest", l: "Fastest", i: "bolt" },
                    { id: "flat", l: "Flat", i: "elevation" },
                    { id: "challenging", l: "Challenging", i: "flame" },
                    { id: "park", l: "Park-focused", i: "trees" },
                    { id: "welllit", l: "Well-lit", i: "lamp" },
                  ].map((o) => (
                    <Chip key={o.id} icon={o.i as IconName} selected={prefs.includes(o.id)} onClick={() => togglePref(o.id)}>{o.l}</Chip>
                  ))}
                </div>
                <div className="ob-avoid">
                  <div className="row gap-4" style={{ marginBottom: 8 }}>
                    <Icon name="shield" size={17} stroke={1.9} style={{ color: "var(--green-600)" }} />
                    <span className="t-body-strong" style={{ fontSize: 14 }}>Always avoided for you</span>
                  </div>
                  <p className="t-caption muted" style={{ lineHeight: 1.5 }}>
                    Steep hills · busy roads · isolated streets · water edges · poor sidewalks · highway crossings · stairs · unpaved paths
                  </p>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <ObTitle title="How much time do you usually have?" sub="Set different amounts for weekdays and weekends." />
                <div className="slider-label" style={{ margin: "6px 0 12px" }}>Weekdays</div>
                <TimeRow value={weekday} onChange={setWeekday} />
                <div className="slider-label" style={{ margin: "26px 0 12px" }}>Weekends</div>
                <TimeRow value={weekend} onChange={setWeekend} />
              </>
            )}

            {step === 6 && (
              <>
                <ObTitle title="How do you prefer to walk?" sub="Social features are always optional." />
                <ChoiceList value={social} onChange={setSocial} options={[
                  { id: "alone", icon: "walk", title: "Mostly alone" },
                  { id: "sometimes", icon: "friends", title: "Sometimes with friends" },
                  { id: "group", icon: "friends", title: "Group walks" },
                  { id: "remote", icon: "target", title: "Remote challenges" },
                  { id: "undecided", icon: "info", title: "Undecided" },
                ]} />
              </>
            )}

            {step === 7 && (
              <>
                <ObTitle title="Turn on what helps" sub="Each permission has a clear purpose. Allow only what you're comfortable with." />
                <div className="col gap-4">
                  <PermCard k="location" icon="location" title="Location" body="Build routes from where you are and guide you as you walk." perms={perms} setPerms={setPerms} required />
                  <PermCard k="motion" icon="walk" title="Motion & fitness" body="Learn your true pace, stride, and stamina over time." perms={perms} setPerms={setPerms} />
                  <PermCard k="health" icon="heart" title="Health data" body="Fold walks into your Health app and refine calorie estimates." perms={perms} setPerms={setPerms} />
                  <PermCard k="notif" icon="bell" title="Notifications" body="Gentle nudges at your usual walking time — never spammy." perms={perms} setPerms={setPerms} />
                  <PermCard k="safety" icon="shield" title="Live safety sharing" body="Optionally share live location with a trusted contact on evening walks." perms={perms} setPerms={setPerms} />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="sticky-footer">
        <Button full disabled={!canContinue} iconRight="arrow-right" onClick={step === 7 ? () => setStep(8) : next}>
          {step === 7 ? "See my Walk DNA" : "Continue"}
        </Button>
      </div>
    </div>
  );
}

/* ---- sub-components ---- */
function ObTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h1 className="t-h1">{title}</h1>
      <p className="t-body muted" style={{ marginTop: 7 }}>{sub}</p>
    </div>
  );
}
function ObQuestion({ label }: { label: string }) {
  return <div className="ob-question t-body-strong">{label}</div>;
}
function ChoiceList({
  value, onChange, options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { id: string; icon: IconName; title: string }[];
}) {
  return (
    <div className="col gap-3" style={{ marginBottom: 8 }}>
      {options.map((o) => (
        <ChoiceCard key={o.id} icon={o.icon} title={o.title} selected={value === o.id} onClick={() => onChange(o.id)} />
      ))}
    </div>
  );
}
function TimeRow({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const times = [10, 20, 30, 45, 60];
  return (
    <div className="time-grid">
      {times.map((t) => (
        <button key={t} className={`time-pill pressable ${value === t ? "on" : ""}`} onClick={() => onChange(t)}>
          <span className="num tp-v">{t}</span><span className="tp-l">min</span>
        </button>
      ))}
      <button className={`time-pill pressable ${value === 99 ? "on" : ""}`} onClick={() => onChange(99)}>
        <Icon name="refresh" size={17} stroke={1.9} /><span className="tp-l">Varies</span>
      </button>
    </div>
  );
}
function PermCard({
  k, icon, title, body, perms, setPerms, required,
}: {
  k: string; icon: IconName; title: string; body: string;
  perms: Record<string, boolean>; setPerms: (f: (p: Record<string, boolean>) => Record<string, boolean>) => void; required?: boolean;
}) {
  const on = perms[k];
  return (
    <div className={`perm-row ${on ? "on" : ""}`}>
      <span className="perm-row-ico"><Icon name={icon} size={20} stroke={1.85} /></span>
      <div className="grow">
        <div className="row gap-3">
          <span className="t-body-strong">{title}</span>
          {required && <Badge tone="neutral">Recommended</Badge>}
        </div>
        <div className="t-caption muted" style={{ marginTop: 3, lineHeight: 1.4 }}>{body}</div>
      </div>
      <button className={`perm-btn ${on ? "on" : ""}`} onClick={() => setPerms((p) => ({ ...p, [k]: !p[k] }))}>
        {on ? <Icon name="check" size={17} stroke={2.6} /> : "Allow"}
      </button>
    </div>
  );
}
function SummaryRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="summary-row">
      <span className="summary-ico"><Icon name={icon} size={18} stroke={1.85} /></span>
      <div className="grow">
        <div className="t-caption subtle">{label}</div>
        <div className="t-body-strong" style={{ marginTop: 1 }}>{value}</div>
      </div>
    </div>
  );
}
function prefLabel(id: string) {
  const map: Record<string, string> = {
    quiet: "Quiet", scenic: "Scenic", safest: "Safest", fastest: "Fastest",
    flat: "Flat", challenging: "Challenging", park: "Parks", welllit: "Well-lit",
  };
  return map[id] ?? id;
}
