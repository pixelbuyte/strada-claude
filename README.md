# Walk DNA

**Routes built around how you walk.**

Walk DNA is a premium walking & route-intelligence app concept — an intelligent
route planner, walking coach, progress tracker, neighborhood-exploration app and
lightweight social fitness platform in one coherent product. This repository is a
fully interactive, mobile-first React prototype of the complete redesign.

The core promise: *Walk DNA learns how you walk and builds routes that fit your
real life* — time-first route creation, transparent "why this route" reasoning,
and a believable map where routes always follow real streets and cross water only
at bridges.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run preview  # preview the build
```

The prototype is framed as an iPhone (390×844) and is best viewed at that size;
it is also responsive down to full-bleed on a real phone.

---

## What's inside

A complete, connected product — not disconnected static screens:

- **Onboarding** — a 9-step flow (welcome · basics · movement profile · goals ·
  route preferences · time · social · contextual permissions · computed Walk DNA
  result) with custom sliders, choice cards and progressive disclosure.
- **Home** — time-aware greeting, weather context, today's recommended walk with
  reasoning, week-at-a-glance, latest insight and a single relevant challenge.
- **Smart route builder** — time-first creation (mood, effort, route type,
  environment, safety), a believable multi-stage generation state, and three
  strong route options with reasoning + conversational remix.
- **Live walk** — a crisp dark navigation map, floating turn guidance, a
  draggable stats sheet (collapsed / mid / full), a simulated GPS puck, subtle
  coach messages, and safety controls.
- **Post-walk recap** — proportional celebration, effort & mood check-ins that
  feed recommendations, one primary insight, personal bests and next steps.
- **Progress** — validated charts (pace trend, weekly minutes), stamina, route
  behaviour comparisons, Walk DNA insights, and a filterable history.
- **Explore** — a map/list hybrid with an area overview, filters and rich route
  cards.
- **Route detail** — full map, elevation profile, safety & surface breakdown,
  live conditions and reviews.
- **Friends** — group walks, challenges, pace-compatibility and privacy-first
  social.
- **Walk DNA profile** — transparent "what we're confident about" vs "still
  learning", with a confidence score.
- **Settings, Premium, and a full interface-states gallery** — loading, empty,
  error, offline, permission and safety states.

---

## Design system

Everything is built on one coherent token system rather than ad-hoc styling.

- **Color** (`src/styles/tokens.css`) — deep ink navy, electric route blue used
  sparingly for active/primary moments only, restrained neutrals, and a reserved
  status palette. A night surface set powers the live-walk map.
- **Type** — a single geometric sans (Inter Variable, self-hosted) with a
  disciplined scale and strong numeric hierarchy (tabular figures).
- **Space / radius / elevation** — a 4px spacing scale, a small set of radii
  (12 / 14 / 18 / 22 / 26), and soft, low-opacity shadows. Depth comes from
  contrast and layering, not heavy floating cards.
- **Components** (`src/components/`) — Button, IconButton, Chip, Segmented,
  SmartSlider, Toggle, BottomSheet, ProgressRing, Badge, ListRow, ChoiceCard,
  RouteMap, AreaMap, charts, and more. One line-based icon family
  (`Icon.tsx`) with a consistent stroke weight — no emoji, no mixed styles.
- **Motion** — route lines draw in, sheets spring, stats settle; all of it
  honours `prefers-reduced-motion` and the in-app reduce-motion toggle.

### Accessibility

Large touch targets, visible focus rings, screen-reader labels on icon controls,
a high-contrast mode, a reduce-motion mode, safety states that never rely on
colour alone (safety uses dots **plus** a label), and step-free / stroller
route filters.

---

## The map

The map is hand-authored geometry, not a stock tile image, and it is the same
world everywhere in the app.

- `src/map/geo.ts` defines the *Rivermont* neighbourhood as a **waypoint graph**:
  intersections, streets (avenues, streets, park paths), a curved river with a
  greenway corridor, two bridges, a park with a pond, and procedural building
  parcels carved around the water and park.
- `src/map/routes.ts` defines each route as a sequence of waypoints. **Routes are
  built only from waypoint pairs that are also drawn as streets, and the river is
  only ever crossed at bridge waypoints** — so a route can never run through
  water, buildings, or a street that doesn't exist. A dev-time check
  (`isValidRoute`) enforces this.
- Route metrics (pace, distance, elevation, calories) are authored to be
  realistic (an 18–24 min/mi pace band, sensible ranges), never fake precision.

Charts follow the bundled data-visualization method: single-series with direct
labels and recessive axes; the categorical palette was validated so status hues
appear only alongside an icon and label, never as a lone colour encoding.

---

## Project structure

```
src/
  styles/      tokens · base · components · screens
  components/  Icon, ui primitives, forms, RouteMap, AreaMap, Basemap,
               BottomSheet, SmartSlider, charts, Shell, pieces, Generating
  map/         geo (neighbourhood graph) · routes (catalog)
  data/        realistic model + seed data
  state/       app store, toasts, demo clock
  screens/     Home, Explore, Builder, RouteResults, LiveWalk, Recap,
               Progress, Friends, WalkDNA, RouteDetail, Settings, Premium,
               States, onboarding/
```

`tools/` contains the Playwright screenshot scripts used for visual QA.

---

*Prototype only: data is illustrative and no real location, health, or account
data is collected.*
