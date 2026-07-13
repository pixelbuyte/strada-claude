import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { StatusBar } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { IconButton } from "../components/ui";
import { RouteMap } from "../components/RouteMap";
import { BottomSheet, type Detent } from "../components/BottomSheet";
import { ROUTES } from "../map/routes";
import { finishWindow } from "../data/model";
import { NOW_MIN, useToast } from "../state/store";

type Step = { at: number; dir: IconName; dist: string; text: string };

export function LiveWalk() {
  const nav = useNavigate();
  const loc = useLocation();
  const { toast } = useToast();
  const routeId = (loc.state as { routeId?: string })?.routeId ?? "quiet-river";
  const route = ROUTES[routeId] ?? ROUTES["quiet-river"];

  const [progress, setProgress] = useState(0.36);
  const [detent, setDetent] = useState<Detent>("mid");
  const [paused, setPaused] = useState(false);

  // compressed live progression (28-min walk → ~70s demo)
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setProgress((p) => Math.min(1, p + 1 / 70));
    }, 1000);
    return () => clearInterval(id);
  }, [paused]);

  const elapsedMin = progress * route.minutes;
  const remainMin = Math.max(0, route.minutes - elapsedMin);
  const distance = progress * route.distanceMi;
  const curPace = 20 + Math.sin(progress * 9) * 1.1; // fluctuates 19–21
  const finish = finishWindow(NOW_MIN, route.minutes);

  const steps: Step[] = useMemo(
    () => [
      { at: 0.14, dir: "arrow-right", dist: "450 ft", text: "Turn right onto Center Ave" },
      { at: 0.34, dir: "arrow-left", dist: "0.2 mi", text: "Cross the Maple St footbridge" },
      { at: 0.55, dir: "arrow-right", dist: "600 ft", text: "Continue on Riverside Path" },
      { at: 0.78, dir: "arrow-left", dist: "0.2 mi", text: "Turn left onto 3rd St" },
      { at: 1, dir: "flag", dist: "0.3 mi", text: "Arrive at finish" },
    ],
    []
  );
  const next = steps.find((s) => s.at >= progress) ?? steps[steps.length - 1];

  const coach = useMemo(() => {
    if (progress < 0.3) return "You're 18 seconds ahead of your usual pace.";
    if (progress < 0.6) return `Keep this pace and you'll finish around ${finish.split("–")[1]}.`;
    if (progress < 0.85) return "This stretch is where you usually ease up — you're holding steady.";
    return "Strong finish. You held a steadier pace than your last walk.";
  }, [progress, finish]);

  useEffect(() => {
    if (progress >= 1) {
      const t = setTimeout(() => nav("/recap", { state: { routeId: route.id } }), 600);
      return () => clearTimeout(t);
    }
  }, [progress, nav, route.id]);

  const fmtTime = (m: number) => {
    const mm = Math.floor(m);
    const ss = Math.floor((m - mm) * 60);
    return `${mm}:${String(ss).padStart(2, "0")}`;
  };

  const detents = { collapsed: 150, mid: 322, full: 566 };

  return (
    <div className="screen screen-dark live">
      <StatusBar dark />

      {/* crisp map fills the screen */}
      <div className="live-map">
        <RouteMap
          route={route}
          night
          progress={progress}
          showPuck
          animate={false}
          height="100%"
        />
      </div>

      {/* top controls */}
      <div className="live-top pad-top">
        <IconButton name="close" label="End navigation" variant="dark" onClick={() => nav(-1)} />
        <div className="live-eta">
          <span className="num live-eta-v">{fmtTime(remainMin)}</span>
          <span className="live-eta-l">left</span>
        </div>
        <IconButton name="sound" label="Audio coach" variant="dark" onClick={() => toast({ text: "Audio coach on", kind: "info", icon: "sound" })} />
      </div>

      {/* floating next-direction guidance */}
      <div className="live-guide">
        <div className="live-guide-dir">
          <Icon name={next.dir} size={30} stroke={2.2} />
        </div>
        <div className="grow">
          <div className="live-guide-dist num">{next.dist}</div>
          <div className="live-guide-text">{next.text}</div>
        </div>
      </div>

      {/* stats sheet */}
      <BottomSheet
        dark
        detents={detents}
        detent={detent}
        onDetentChange={setDetent}
      >
        <div className="live-sheet">
          <div className="live-sheet-head">
            <div>
              <div className="t-micro" style={{ color: "var(--night-ink-300)" }}>Now walking</div>
              <div className="live-route-name">{route.name}</div>
            </div>
            <button
              className={`live-pause ${paused ? "paused" : ""}`}
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume" : "Pause"}
            >
              <Icon name={paused ? "play" : "pause"} size={22} stroke={2} />
            </button>
          </div>

          <div className="live-stats">
            <LiveStat v={curPace.toFixed(0) + ":" + String(Math.floor((curPace % 1) * 60)).padStart(2, "0")} unit="/mi" l="Pace" />
            <LiveStat v={fmtTime(elapsedMin)} l="Elapsed" />
            <LiveStat v={distance.toFixed(2)} unit="mi" l="Distance" />
            <LiveStat v={"21:00"} unit="/mi" l="Avg pace" />
            <LiveStat v={fmtTime(remainMin)} l="Remaining" />
            <LiveStat v={finish.split("–")[1].replace(" PM", "")} unit="PM" l="Finish" />
          </div>

          <div className="live-coach">
            <span className="live-coach-ico"><Icon name="spark" size={16} /></span>
            <span>{coach}</span>
          </div>

          <div className="live-actions">
            <button className="live-action" onClick={() => toast({ text: "Live location shared with Mara", kind: "ok", icon: "location" })}>
              <Icon name="location" size={19} stroke={1.85} />
              <span>Share live</span>
            </button>
            <button className="live-action" onClick={() => toast({ text: "Route issue reported. Thanks.", kind: "ok", icon: "flag" })}>
              <Icon name="flag" size={19} stroke={1.85} />
              <span>Report</span>
            </button>
            <button className="live-action" onClick={() => toast({ text: "Emergency contact ready", kind: "warn", icon: "shield" })}>
              <Icon name="shield" size={19} stroke={1.85} />
              <span>Safety</span>
            </button>
          </div>

          <button className="live-end" onClick={() => nav("/recap", { state: { routeId: route.id } })}>
            <Icon name="stop" size={17} stroke={2} filled />
            End walk
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}

function LiveStat({ v, unit, l }: { v: string; unit?: string; l: string }) {
  return (
    <div className="live-stat">
      <div className="live-stat-v num">
        {v}
        {unit && <span className="live-stat-u">{unit}</span>}
      </div>
      <div className="live-stat-l">{l}</div>
    </div>
  );
}
