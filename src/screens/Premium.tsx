import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { Button, IconButton } from "../components/ui";
import { StickyFooter } from "../components/forms";
import { useApp, useToast } from "../state/store";

const FEATURES: { icon: IconName; title: string; sub: string }[] = [
  { icon: "spark", title: "Advanced Walk DNA insights", sub: "Deeper pace, stamina & terrain analysis" },
  { icon: "ghost", title: "Ghost mode", sub: "Race a past version of yourself" },
  { icon: "sun", title: "Weather-aware routing", sub: "Shaded, sheltered or shorter when it counts" },
  { icon: "shield", title: "Safety intelligence", sub: "Lighting, crossings & isolation scoring" },
  { icon: "location", title: "Live route sharing", sub: "Real-time location with trusted contacts" },
  { icon: "friends", title: "Friend pace matching", sub: "Group routes paced for everyone" },
  { icon: "sound", title: "Audio coach", sub: "Calm, contextual guidance as you walk" },
  { icon: "calendar", title: "Adaptive weekly plans", sub: "Plans that adjust to how you feel" },
];

export function Premium() {
  const nav = useNavigate();
  const { set } = useApp();
  const { toast } = useToast();
  const [plan, setPlan] = useState<"year" | "month">("year");

  return (
    <Screen>
      <div className="page-b">
        <div className="premium-hero pad-top">
          <div className="premium-top">
            <IconButton name="close" label="Close" variant="dark" onClick={() => nav(-1)} />
          </div>
          <div className="premium-badge"><Icon name="spark" size={16} />Premium</div>
          <h1 className="t-display" style={{ color: "#fff", marginTop: 14, maxWidth: 300 }}>
            Walking that keeps learning you.
          </h1>
          <p className="t-body" style={{ color: "rgba(255,255,255,.8)", marginTop: 8, maxWidth: 300 }}>
            Everything free, plus the deeper intelligence that makes each route feel truly yours.
          </p>
        </div>

        <div className="page">
          <div className="premium-features">
            {FEATURES.map((f) => (
              <div key={f.title} className="premium-feature">
                <span className="premium-feature-ico"><Icon name={f.icon} size={19} stroke={1.85} /></span>
                <div>
                  <div className="t-body-strong">{f.title}</div>
                  <div className="t-caption muted" style={{ marginTop: 2 }}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Plan choice */}
          <div className="plan-choice">
            <button className={`plan ${plan === "year" ? "on" : ""}`} onClick={() => setPlan("year")}>
              <div className="plan-tag">Save 40%</div>
              <div className="t-body-strong">Yearly</div>
              <div className="metric-value num" style={{ fontSize: 22, marginTop: 4 }}>$3.33<span className="metric-unit">/mo</span></div>
              <div className="t-caption muted" style={{ marginTop: 2 }}>$39.99 billed yearly</div>
            </button>
            <button className={`plan ${plan === "month" ? "on" : ""}`} onClick={() => setPlan("month")}>
              <div className="t-body-strong">Monthly</div>
              <div className="metric-value num" style={{ fontSize: 22, marginTop: 4 }}>$5.99<span className="metric-unit">/mo</span></div>
              <div className="t-caption muted" style={{ marginTop: 2 }}>Billed monthly</div>
            </button>
          </div>

          <p className="t-caption subtle" style={{ textAlign: "center", marginTop: 14, fontWeight: 480 }}>
            7-day free trial · cancel anytime · no aggressive paywalls, ever.
          </p>
        </div>
      </div>

      <StickyFooter>
        <Button
          full
          icon="spark"
          onClick={() => {
            set({ premium: true });
            toast({ text: "Premium trial started 🎉", kind: "ok", icon: "spark" });
            nav(-1);
          }}
        >
          Start 7-day free trial
        </Button>
      </StickyFooter>
    </Screen>
  );
}
