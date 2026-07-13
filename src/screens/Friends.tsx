import { Screen, PageHeader } from "../components/Shell";
import { Icon } from "../components/Icon";
import { Avatar, Button, Badge, SectionLabel, IconButton } from "../components/ui";
import { FRIENDS, CHALLENGES } from "../data/model";
import { useToast } from "../state/store";

export function Friends() {
  const { toast } = useToast();

  return (
    <Screen>
      <PageHeader
        large
        title="Friends"
        subtitle="Walk together, on your own terms"
        right={<IconButton name="plus" label="Add friend" variant="surface" onClick={() => toast({ text: "Invite link copied", kind: "ok", icon: "share" })} />}
      />
      <div className="page page-b">
        {/* Upcoming group walk */}
        <section style={{ marginTop: 6 }}>
          <div className="group-walk">
            <div className="group-walk-top">
              <Badge tone="dark" icon="calendar">Saturday · 9:00 AM</Badge>
              <span className="t-caption" style={{ color: "rgba(255,255,255,.7)" }}>In 2 days</span>
            </div>
            <h2 className="t-h2" style={{ color: "#fff", marginTop: 12 }}>Weekend River Walk</h2>
            <p className="t-body" style={{ color: "rgba(255,255,255,.82)", marginTop: 4, fontSize: 14 }}>
              A relaxed 34-minute loop, paced for the whole group.
            </p>
            <div className="row between" style={{ marginTop: 16 }}>
              <div className="row" style={{ gap: 0 }}>
                {["Mara Ellis", "Sam Okafor", "Ava Lindqvist"].map((n, i) => (
                  <span key={n} style={{ marginLeft: i ? -10 : 0, zIndex: 3 - i }}>
                    <Avatar name={n} size={34} ring />
                  </span>
                ))}
                <span className="group-walk-count">+2</span>
              </div>
              <Button size="sm" variant="tertiary" onClick={() => toast({ text: "You're in for Saturday", kind: "ok", icon: "check" })}>
                Join walk
              </Button>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section className="section" style={{ padding: "26px 0 0" }}>
          <SectionLabel action={<button className="link-sm">New</button>}>Active challenges</SectionLabel>
          <div className="col gap-6">
            {CHALLENGES.map((c) => (
              <div key={c.id} className="challenge-card">
                <div className="row between" style={{ alignItems: "flex-start" }}>
                  <div className="row gap-6">
                    <div className={`challenge-ico`}><Icon name="trophy" size={19} stroke={1.8} /></div>
                    <div>
                      <div className="t-body-strong">{c.title}</div>
                      <div className="t-caption muted" style={{ marginTop: 2 }}>{c.detail} · {c.endsIn}</div>
                    </div>
                  </div>
                  <Badge tone={c.progress > 0 ? "blue" : "neutral"}>{c.unit}</Badge>
                </div>
                <div className="challenge-bar">
                  <div className="challenge-bar-fill" style={{ width: `${c.progress * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Friends + pace compatibility */}
        <section className="section" style={{ padding: "26px 0 0" }}>
          <SectionLabel>Your walkers</SectionLabel>
          <div className="friend-list">
            {FRIENDS.map((f) => (
              <div key={f.id} className="friend-row">
                <Avatar name={f.name} size={44} />
                <div className="grow">
                  <div className="t-body-strong">{f.name}</div>
                  <div className="t-caption muted" style={{ marginTop: 2 }}>{f.status}</div>
                </div>
                <div className="col" style={{ alignItems: "flex-end", gap: 5 }}>
                  {f.compatible ? (
                    <Badge tone="green" icon="pace">Pace match</Badge>
                  ) : (
                    <Badge tone="neutral">{f.paceMin}:00/mi</Badge>
                  )}
                  <span className="t-caption subtle"><Icon name="flame" size={11} style={{ display: "inline", verticalAlign: "-1px", color: "var(--amber-500)" }} /> {f.streak} wks</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy note */}
        <div className="privacy-note">
          <Icon name="lock" size={16} stroke={1.9} />
          <span>Your home location stays hidden. Start and end points are blurred for everyone but you.</span>
        </div>
      </div>
    </Screen>
  );
}
