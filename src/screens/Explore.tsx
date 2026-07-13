import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Screen, PageHeader } from "../components/Shell";
import { Icon, type IconName } from "../components/Icon";
import { Segmented, Badge, IconButton } from "../components/ui";
import { RouteMap } from "../components/RouteMap";
import { AreaMap } from "../components/AreaMap";
import { ROUTES } from "../map/routes";
import { EXPLORE } from "../data/model";

const FILTERS: { id: string; label: string; icon: IconName }[] = [
  { id: "under30", label: "Under 30 min", icon: "clock" },
  { id: "flat", label: "Flat", icon: "elevation" },
  { id: "lit", label: "Well-lit", icon: "lamp" },
  { id: "parks", label: "Parks", icon: "trees" },
  { id: "dog", label: "Dog-friendly", icon: "dog" },
  { id: "stroller", label: "Stroller", icon: "stroller" },
  { id: "wheelchair", label: "Step-free", icon: "wheelchair" },
];

export function Explore() {
  const nav = useNavigate();
  const [view, setView] = useState<"list" | "map">("list");
  const [filters, setFilters] = useState<string[]>([]);
  const routeList = EXPLORE.map((e) => ({ e, route: ROUTES[e.routeId] })).filter((x) => x.route);

  const toggle = (id: string) =>
    setFilters((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return (
    <Screen>
      <PageHeader
        large
        title="Explore"
        subtitle="Routes and places near Rivermont"
        right={<IconButton name="search" label="Search" variant="surface" />}
      />
      <div className="page page-b">
        <div style={{ margin: "4px 0 14px" }}>
          <Segmented
            value={view}
            onChange={setView}
            options={[
              { value: "list", label: "List" },
              { value: "map", label: "Map" },
            ]}
          />
        </div>

        {/* Filters */}
        <div className="explore-filters">
          {FILTERS.map((f) => (
            <button key={f.id} className={`filter-chip ${filters.includes(f.id) ? "on" : ""}`} onClick={() => toggle(f.id)}>
              <Icon name={f.icon} size={14} stroke={1.9} style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />
              {f.label}
            </button>
          ))}
        </div>

        {view === "map" ? (
          <div className="explore-map">
            <AreaMap routes={routeList.map((r) => r.route)} activeId={routeList[0].route.id} height={420} />
            <div className="explore-map-count">
              <Icon name="location" size={15} stroke={2} />
              {routeList.length} routes within 20 minutes
            </div>
          </div>
        ) : (
          <>
            {/* Featured area map */}
            <button className="explore-hero pressable" onClick={() => setView("map")}>
              <AreaMap routes={routeList.map((r) => r.route)} activeId="quiet-river" height={150} />
              <div className="explore-hero-label">
                <div>
                  <div className="t-body-strong">{routeList.length} routes near you</div>
                  <div className="t-caption muted">Tap to open the map</div>
                </div>
                <Icon name="arrow-right" size={20} stroke={1.9} style={{ color: "var(--blue-600)" }} />
              </div>
            </button>

            {/* Route list */}
            <div className="col gap-6" style={{ marginTop: 18 }}>
              {routeList.map(({ e, route }) => (
                <button key={e.id} className="explore-card pressable" onClick={() => nav(`/route/${route.id}`)}>
                  <div className="explore-card-map">
                    <RouteMap route={route} animate={false} height="100%" markerScale={1.6} />
                  </div>
                  <div className="explore-card-body">
                    <div className="row between">
                      <span className="t-micro" style={{ color: "var(--blue-600)" }}>{e.category}</span>
                      {e.badge && <Badge tone="neutral">{e.badge}</Badge>}
                    </div>
                    <div className="routecard-name" style={{ marginTop: 6 }}>{route.name}</div>
                    <div className="routecard-meta" style={{ marginTop: 6 }}>
                      <span className="rc-m"><Icon name="clock" size={13} stroke={1.9} />{route.minutes} min</span>
                      <span className="rc-m"><Icon name="route" size={13} stroke={1.9} />{route.distanceMi} mi</span>
                      <span className="rc-m"><Icon name="star" size={13} stroke={1.9} filled style={{ color: "var(--amber-500)" }} />{e.rating}</span>
                      <span className="rc-m subtle">({e.reviews})</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </Screen>
  );
}
