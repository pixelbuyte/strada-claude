import { useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon } from "../components/Icon";
import { Button } from "../components/ui";
import { EmptyState, Banner } from "../components/pieces";

function Case({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="state-case">
      <div className="state-case-label t-micro subtle">{label}</div>
      <div className="state-case-body">{children}</div>
    </div>
  );
}

export function States() {
  const nav = useNavigate();
  return (
    <Screen>
      <PageHeader title="Interface states" back onBack={() => nav(-1)} subtitle="Loading · empty · error · offline · safety" />
      <div className="page page-b">
        <Case label="Loading — first route">
          <div className="skeleton-card">
            <div className="skl skl-map" />
            <div style={{ padding: 14 }}>
              <div className="skl skl-line" style={{ width: "55%" }} />
              <div className="skl skl-line" style={{ width: "80%", marginTop: 10 }} />
              <div className="row gap-4" style={{ marginTop: 16 }}>
                <div className="skl skl-btn grow" />
                <div className="skl skl-btn" style={{ width: 90 }} />
              </div>
            </div>
            <div className="skl-shimmer" />
          </div>
        </Case>

        <Case label="Acquiring GPS">
          <Banner icon="location" tone="info" title="Getting a GPS signal…" body="Hold tight — this usually takes a few seconds outdoors." />
        </Case>

        <Case label="Weak signal / recalculating">
          <Banner icon="refresh" tone="warn" title="Recalculating route" body="You stepped off the path. Finding the best way back." action="Reroute" />
        </Case>

        <Case label="Off-route warning">
          <Banner icon="warning" tone="warn" title="You're off the planned route" body="Turn around at the next corner to rejoin Riverside Path." />
        </Case>

        <Case label="Weather advisory">
          <Banner icon="rain" tone="warn" title="Rain likely in 40 minutes" body="We shortened today's loop to a covered 18-minute route." action="View" />
        </Case>

        <Case label="Low battery">
          <Banner icon="battery-low" tone="danger" title="Battery at 12%" body="Switch to low-power navigation to finish your walk safely." action="Enable" />
        </Case>

        <Case label="Unusual stop detected (safety)">
          <Banner icon="shield" tone="danger" title="You've been stopped a while" body="Everything okay? We'll check in again in 2 minutes." action="I'm fine" />
        </Case>

        <Case label="Offline">
          <Banner icon="wifi-off" tone="neutral" title="You're offline" body="Your route is saved and will keep working. Stats sync when you reconnect." />
        </Case>

        <Case label="Error — no safe route">
          <div className="state-panel">
            <EmptyState
              icon="shield"
              tone="error"
              title="No safe 20-minute loop from here"
              body="We couldn't build a well-lit loop within your time. Try more time, or allow busier streets."
              action={
                <div className="row gap-4">
                  <Button size="md" icon="clock">Add 10 min</Button>
                  <Button size="md" variant="secondary">Allow busier</Button>
                </div>
              }
            />
          </div>
        </Case>

        <Case label="Error — route blocked">
          <div className="state-panel">
            <EmptyState
              icon="warning"
              tone="error"
              title="Part of this route is closed"
              body="Construction on Maple St bridge blocks the loop. Here's a nearby detour that keeps it flat."
              action={<Button size="md" icon="route">Use detour</Button>}
            />
          </div>
        </Case>

        <Case label="Permission — location denied">
          <div className="state-panel">
            <div className="perm-card">
              <div className="perm-ico"><Icon name="location" size={24} stroke={1.8} /></div>
              <h3 className="t-h3" style={{ marginTop: 12 }}>Location is off</h3>
              <p className="t-body muted" style={{ marginTop: 6, marginBottom: 16 }}>
                Walk DNA needs your location to build routes from where you are and guide you as you walk. We never share your exact location without asking.
              </p>
              <Button full icon="location">Turn on location</Button>
              <button className="ghost-row" style={{ marginTop: 8 }}>Not now</button>
            </div>
          </div>
        </Case>

        <Case label="Empty — no walk history">
          <div className="state-panel">
            <EmptyState
              icon="footsteps"
              title="No walks yet"
              body="Your history and trends will appear here after your first walk. Let's start with a short one."
              action={<Button size="md" icon="play" onClick={() => nav("/walk")}>Build my first route</Button>}
            />
          </div>
        </Case>

        <Case label="Empty — no friends">
          <div className="state-panel">
            <EmptyState
              icon="friends"
              title="Walk your own way — or invite a friend"
              body="Friends are optional. Add one to share challenges and paced group walks whenever you like."
              action={<Button size="md" icon="share">Invite a friend</Button>}
            />
          </div>
        </Case>

        <Case label="Gentle — missed weekly goal">
          <div className="miss-card">
            <div className="miss-ico"><Icon name="target" size={20} stroke={1.85} /></div>
            <div className="grow">
              <div className="t-body-strong">You hit 2 of 4 walks this week</div>
              <div className="t-caption muted" style={{ marginTop: 3 }}>That's still 52 minutes of movement. Want to keep next week's goal, or ease it to 3?</div>
              <div className="row gap-4" style={{ marginTop: 12 }}>
                <Button size="sm">Keep 4</Button>
                <Button size="sm" variant="secondary">Ease to 3</Button>
              </div>
            </div>
          </div>
        </Case>

        <Case label="Duplicate challenge">
          <Banner icon="info" tone="info" title="You're already in this challenge" body="“Three walks this week” is active with Mara and Jonah." action="View" />
        </Case>
      </div>
    </Screen>
  );
}
