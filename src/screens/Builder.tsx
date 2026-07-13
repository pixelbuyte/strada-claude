import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { Button, Chip, Segmented } from "../components/ui";
import { ChoiceCard, ChoiceGrid, StickyFooter, FieldLabel } from "../components/forms";
import { GeneratingOverlay } from "../components/Generating";

const MOODS: { id: string; icon: IconName; title: string; sub: string }[] = [
  { id: "clear", icon: "leaf", title: "Clear my head", sub: "Calm & quiet" },
  { id: "easy", icon: "heart", title: "Easy movement", sub: "Gentle & flat" },
  { id: "stamina", icon: "bolt", title: "Build stamina", sub: "A little push" },
  { id: "explore", icon: "compass", title: "Explore", sub: "New streets" },
  { id: "pace", icon: "pace", title: "Beat my pace", sub: "Faster today" },
  { id: "social", icon: "friends", title: "With someone", sub: "Match a friend" },
];

const ENVIRONMENTS: { id: string; label: string; icon: IconName }[] = [
  { id: "quiet", label: "Quiet streets", icon: "leaf" },
  { id: "parks", label: "Parks", icon: "trees" },
  { id: "waterfront", label: "Waterfront", icon: "water" },
  { id: "city", label: "City", icon: "map" },
  { id: "mixed", label: "Mixed", icon: "route" },
  { id: "crowds", label: "Avoid crowds", icon: "eye-off" },
];

const SAFETY: { id: string; label: string; icon: IconName }[] = [
  { id: "lit", label: "Well-lit", icon: "lamp" },
  { id: "business", label: "Near businesses", icon: "coffee" },
  { id: "isolated", label: "Avoid isolated roads", icon: "shield" },
  { id: "crossings", label: "Fewer crossings", icon: "crossing" },
  { id: "water", label: "Avoid water edges", icon: "water" },
];

export function Builder() {
  const nav = useNavigate();
  const [time, setTime] = useState(30);
  const [mood, setMood] = useState("clear");
  const [effort, setEffort] = useState<"easy" | "balanced" | "challenging">("balanced");
  const [type, setType] = useState<"loop" | "out" | "dest">("loop");
  const [envs, setEnvs] = useState<string[]>(["quiet"]);
  const [safety, setSafety] = useState<string[]>(["lit"]);
  const [generating, setGenerating] = useState(false);

  const toggle = (arr: string[], set: (v: string[]) => void, id: string) =>
    set(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

  const times = [10, 20, 30, 45, 60];

  return (
    <Screen>
      <PageHeader
        title="Build a walk"
        right={<button className="link-sm" onClick={() => nav("/explore")}>Browse</button>}
      />
      <div className="page page-enter" style={{ paddingBottom: 150 }}>
        {/* Time — first and foremost */}
        <div className="field-group">
          <FieldLabel hint="Tell us your time. We build the route to fit it.">
            How much time do you have?
          </FieldLabel>
          <div className="time-grid">
            {times.map((t) => (
              <button
                key={t}
                className={`time-pill pressable ${time === t ? "on" : ""}`}
                onClick={() => setTime(t)}
              >
                <span className="num tp-v">{t}</span>
                <span className="tp-l">min</span>
              </button>
            ))}
            <button
              className={`time-pill pressable ${!times.includes(time) ? "on" : ""}`}
              onClick={() => setTime(35)}
            >
              <Icon name="sliders" size={18} stroke={1.8} />
              <span className="tp-l">Custom</span>
            </button>
          </div>
        </div>

        {/* Mood */}
        <div className="field-group">
          <FieldLabel>What's this walk for?</FieldLabel>
          <ChoiceGrid cols={2}>
            {MOODS.map((m) => (
              <ChoiceCard
                key={m.id}
                layout="grid"
                icon={m.icon}
                title={m.title}
                subtitle={m.sub}
                selected={mood === m.id}
                onClick={() => setMood(m.id)}
              />
            ))}
          </ChoiceGrid>
        </div>

        {/* Effort */}
        <div className="field-group">
          <FieldLabel>Effort</FieldLabel>
          <Segmented
            value={effort}
            onChange={setEffort}
            options={[
              { value: "easy", label: "Easy" },
              { value: "balanced", label: "Balanced" },
              { value: "challenging", label: "Challenging" },
            ]}
          />
        </div>

        {/* Route type */}
        <div className="field-group">
          <FieldLabel>Route type</FieldLabel>
          <Segmented
            value={type}
            onChange={setType}
            options={[
              { value: "loop", label: "Loop" },
              { value: "out", label: "Out & back" },
              { value: "dest", label: "Destination" },
            ]}
          />
        </div>

        {/* Environment */}
        <div className="field-group">
          <FieldLabel>Environment</FieldLabel>
          <div className="chip-wrap">
            {ENVIRONMENTS.map((e) => (
              <Chip key={e.id} icon={e.icon} selected={envs.includes(e.id)} onClick={() => toggle(envs, setEnvs, e.id)}>
                {e.label}
              </Chip>
            ))}
          </div>
        </div>

        {/* Safety */}
        <div className="field-group">
          <FieldLabel hint="Walk DNA always avoids steep hills, busy roads, and poor sidewalks for you.">
            Safety preferences
          </FieldLabel>
          <div className="chip-wrap">
            {SAFETY.map((s) => (
              <Chip key={s.id} icon={s.icon} tone="blue" selected={safety.includes(s.id)} onClick={() => toggle(safety, setSafety, s.id)}>
                {s.label}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <StickyFooter raised>
        <Button icon="spark" full onClick={() => setGenerating(true)}>
          Build {time}-minute routes
        </Button>
      </StickyFooter>

      {generating && (
        <GeneratingOverlay
          minutes={time}
          onDone={() => nav("/walk/results", { state: { time, mood, effort } })}
        />
      )}
    </Screen>
  );
}
