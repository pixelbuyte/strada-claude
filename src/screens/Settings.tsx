import { useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon } from "../components/Icon";
import { Avatar, Badge, ListRow, Toggle, SectionLabel, Segmented } from "../components/ui";
import { useApp, useToast, type ThemePref } from "../state/store";

export function Settings() {
  const nav = useNavigate();
  const { state, set, resetOnboarding } = useApp();
  const { toast } = useToast();

  return (
    <Screen>
      <PageHeader title="Profile & settings" back onBack={() => nav(-1)} />
      <div className="page page-b">
        {/* Profile card */}
        <div className="profile-card">
          <Avatar name="Zen Ito" size={58} ring />
          <div className="grow">
            <div className="t-h3">Zen Ito</div>
            <div className="t-caption muted" style={{ marginTop: 2 }}>rrswat00@gmail.com</div>
            <div className="row gap-3" style={{ marginTop: 8 }}>
              <Badge tone="neutral" icon="flame">6-week streak</Badge>
              <Badge tone="neutral">23 walks</Badge>
            </div>
          </div>
        </div>

        {/* Upgrade banner */}
        {!state.premium && (
          <button className="upsell" onClick={() => nav("/premium")}>
            <div className="upsell-ico"><Icon name="spark" size={20} /></div>
            <div className="grow" style={{ textAlign: "left" }}>
              <div className="t-body-strong" style={{ color: "#fff" }}>Try Walk DNA Premium</div>
              <div className="t-caption" style={{ color: "rgba(255,255,255,.78)", marginTop: 1 }}>Advanced insights, ghost mode & more</div>
            </div>
            <Icon name="chevron-right" size={20} stroke={2} style={{ color: "rgba(255,255,255,.8)" }} />
          </button>
        )}

        {/* Account */}
        <SectionLabel>Account</SectionLabel>
        <div className="list-card">
          <ListRow icon="footsteps" tint="blue" title="Walk DNA profile" sub="Confidence 71 · 23 walks" onClick={() => nav("/dna")} />
          <ListRow icon="spark" tint="blue" title="Subscription" sub={state.premium ? "Premium" : "Free plan"} onClick={() => nav("/premium")} />
          <ListRow icon="target" title="Goals & weekly plan" sub="4 walks · 120 min" onClick={() => toast({ text: "Opening goals", kind: "info" })} />
        </div>

        {/* Privacy & safety */}
        <SectionLabel>Privacy & safety</SectionLabel>
        <div className="list-card">
          <ListRow icon="eye-off" title="Hide home location" sub="Blurs a 300 ft radius" right={<Toggle on onChange={() => {}} label="Hide home location" />} />
          <ListRow icon="pin" title="Blur start & end points" right={<Toggle on onChange={() => {}} label="Blur start and end" />} />
          <ListRow icon="phone" tint="red" title="Trusted contacts" sub="Mara Ellis" onClick={() => {}} />
          <ListRow icon="location" title="Auto-share on evening walks" right={<Toggle on={false} onChange={() => {}} label="Auto share" />} />
        </div>

        {/* Appearance */}
        <SectionLabel>Appearance</SectionLabel>
        <div className="list-card" style={{ padding: "14px 16px" }}>
          <Segmented<ThemePref>
            value={state.theme}
            onChange={(v) => set({ theme: v })}
            options={[
              { value: "system", label: "System" },
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
          />
          <p className="t-caption muted" style={{ marginTop: 10 }}>
            Dark mode switches the map to a night style and dims every surface.
          </p>
        </div>

        {/* Accessibility */}
        <SectionLabel>Accessibility</SectionLabel>
        <div className="list-card">
          <ListRow icon="target" title="High contrast" sub="Stronger text & lines" right={<Toggle on={state.highContrast} onChange={(v) => set({ highContrast: v })} label="High contrast" />} />
          <ListRow icon="bolt" title="Reduce motion" right={<Toggle on={state.reducedMotion} onChange={(v) => set({ reducedMotion: v })} label="Reduce motion" />} />
          <ListRow icon="sound" title="Voice navigation" right={<Toggle on onChange={() => {}} label="Voice navigation" />} />
          <ListRow icon="walk" title="Haptic turn cues" right={<Toggle on onChange={() => {}} label="Haptic cues" />} />
          <ListRow icon="wheelchair" title="Step-free routes only" sub="Avoids stairs & steep slopes" right={<Toggle on={false} onChange={() => {}} label="Step-free only" />} />
        </div>

        {/* Permissions */}
        <SectionLabel>Permissions</SectionLabel>
        <div className="list-card">
          <ListRow icon="location" tint="green" title="Location" right={<Badge tone="green" icon="check">While using</Badge>} />
          <ListRow icon="walk" tint="green" title="Motion & fitness" right={<Badge tone="green" icon="check">On</Badge>} />
          <ListRow icon="heart" tint="amber" title="Health data" right={<Badge tone="amber">Not set</Badge>} onClick={() => toast({ text: "Requesting Health access", kind: "info" })} />
          <ListRow icon="bell" tint="green" title="Notifications" right={<Badge tone="green" icon="check">On</Badge>} />
        </div>

        {/* General */}
        <SectionLabel>General</SectionLabel>
        <div className="list-card">
          <ListRow icon="route" title="Units" sub="Miles · Fahrenheit" onClick={() => {}} />
          <ListRow icon="info" title="About Walk DNA" sub="Version 1.0" onClick={() => {}} />
          <ListRow icon="refresh" title="Replay onboarding" onClick={() => { resetOnboarding(); nav("/"); }} />
        </div>

        <div style={{ height: 20 }} />
        <button className="signout" onClick={() => toast({ text: "Signed out (demo)", kind: "info" })}>Sign out</button>
      </div>
    </Screen>
  );
}
