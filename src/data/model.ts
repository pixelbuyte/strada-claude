/* ============================================================
   Data model + realistic seed data for the demo.
   Values kept believable: pace 18–24 min/mi, sensible weekly
   trends, calorie ranges, safety language.
   ============================================================ */

export type Weather = {
  tempF: number;
  condition: "clear" | "cloudy" | "rain" | "wind" | "hot";
  label: string;
  sunsetIn: string;
  note: string;
};

export const WEATHER: Weather = {
  tempF: 64,
  condition: "clear",
  label: "Clear",
  sunsetIn: "1h 12m",
  note: "Mild and dry — good for a longer walk.",
};

export type WalkDNA = {
  name: string;
  paceMin: number; // min per mile, comfortable
  paceLo: number;
  paceHi: number;
  stride: string;
  strideCm: number;
  staminaMin: number; // comfortable minutes
  slowdownMin: number;
  consistency: number; // 0..100
  elevationTolerance: number; // 0..100
  confidence: number; // 0..100
  preferredWindow: string;
  routePrefs: string[];
  walksLogged: number;
};

export const DNA: WalkDNA = {
  name: "Zen",
  paceMin: 21,
  paceLo: 20,
  paceHi: 23,
  stride: "Balanced stride",
  strideCm: 72,
  staminaMin: 32,
  slowdownMin: 18,
  consistency: 78,
  elevationTolerance: 54,
  confidence: 71,
  preferredWindow: "Evenings, 6–8 PM",
  routePrefs: ["Quiet", "Flat", "Well-lit"],
  walksLogged: 23,
};

export type WeekPlan = {
  goalWalks: number;
  doneWalks: number;
  goalMinutes: number;
  doneMinutes: number;
  paceDeltaPct: number; // vs last week
};

export const WEEK: WeekPlan = {
  goalWalks: 4,
  doneWalks: 3,
  goalMinutes: 120,
  doneMinutes: 96,
  paceDeltaPct: 4,
};

export type Insight = {
  id: string;
  icon: import("../components/Icon").IconName;
  tone: "blue" | "green" | "amber";
  text: string;
  detail?: string;
  premium?: boolean;
};

export const INSIGHTS: Insight[] = [
  { id: "i1", icon: "clock", tone: "blue", text: "You hold a steadier pace after 6 PM.", detail: "Evening walks show 12% less pace variation than mornings." },
  { id: "i2", icon: "pace", tone: "green", text: "Your pace is improving without added effort.", detail: "Average pace is down 4% while your reported effort held steady." },
  { id: "i3", icon: "elevation", tone: "amber", text: "Hills affect your timing less than 3 weeks ago.", detail: "Gentle climbs cost you 8s/mi now, versus 19s/mi in June." },
  { id: "i4", icon: "leaf", tone: "green", text: "You report feeling calmer after park routes.", detail: "4 of your last 5 park walks ended in a 'calmer' check-in.", premium: true },
  { id: "i5", icon: "target", tone: "blue", text: "You stay most consistent on 20–30 minute routes.", detail: "Consistency drops after ~34 minutes on rolling terrain.", premium: true },
];

/* pace trend — last 8 weeks, min/mi (lower is faster) */
export const PACE_TREND = [
  { label: "W1", pace: 23.4 },
  { label: "W2", pace: 23.1 },
  { label: "W3", pace: 22.6 },
  { label: "W4", pace: 22.8 },
  { label: "W5", pace: 22.0 },
  { label: "W6", pace: 21.6 },
  { label: "W7", pace: 21.4 },
  { label: "W8", pace: 21.0 },
];

/* weekly minutes — this week by day */
export const WEEK_MINUTES = [
  { label: "Mon", min: 28, walked: true },
  { label: "Tue", min: 0, walked: false },
  { label: "Wed", min: 34, walked: true },
  { label: "Thu", min: 0, walked: false },
  { label: "Fri", min: 34, walked: true },
  { label: "Sat", min: 0, walked: false },
  { label: "Sun", min: 0, walked: false },
];

/* context split: pace by setting (min/mi) */
export const CONTEXT_SPLIT = [
  { label: "Morning", pace: 22.3 },
  { label: "Evening", pace: 20.7 },
  { label: "Flat", pace: 20.9 },
  { label: "Hilly", pace: 22.8 },
  { label: "Solo", pace: 21.1 },
  { label: "Friends", pace: 21.9 },
];

export type HistoryWalk = {
  id: string;
  routeId: keyof typeof import("../map/routes").ROUTES | string;
  routeName: string;
  date: string;
  when: string;
  minutes: number;
  distanceMi: number;
  paceMin: number;
  feel: "easier" | "right" | "harder";
  mood: "calmer" | "energized" | "tired" | "neutral";
  style: string;
};

export const HISTORY: HistoryWalk[] = [
  { id: "h1", routeId: "quiet-river", routeName: "Quiet River Loop", date: "Jul 11", when: "Fri · 6:42 PM", minutes: 34, distanceMi: 1.6, paceMin: 21, feel: "right", mood: "calmer", style: "Quiet" },
  { id: "h2", routeId: "evening-safe", routeName: "Evening Safe Loop", date: "Jul 9", when: "Wed · 7:05 PM", minutes: 24, distanceMi: 1.1, paceMin: 21, feel: "easier", mood: "energized", style: "City" },
  { id: "h3", routeId: "greenline-park", routeName: "Greenline Park Loop", date: "Jul 7", when: "Mon · 6:20 PM", minutes: 33, distanceMi: 1.5, paceMin: 22, feel: "right", mood: "calmer", style: "Park" },
  { id: "h4", routeId: "riverside-ob", routeName: "Riverside Reach", date: "Jul 5", when: "Sat · 9:10 AM", minutes: 20, distanceMi: 0.9, paceMin: 22, feel: "easier", mood: "energized", style: "Waterfront" },
  { id: "h5", routeId: "quiet-river", routeName: "Quiet River Loop", date: "Jul 3", when: "Thu · 6:55 PM", minutes: 28, distanceMi: 1.3, paceMin: 22, feel: "harder", mood: "tired", style: "Quiet" },
  { id: "h6", routeId: "explorer-long", routeName: "Rivermont Explorer", date: "Jun 29", when: "Sun · 8:30 AM", minutes: 58, distanceMi: 2.8, paceMin: 22, feel: "right", mood: "energized", style: "Mixed" },
];

export type Friend = {
  id: string;
  name: string;
  status: string;
  paceMin: number;
  compatible: boolean;
  streak?: number;
};

export const FRIENDS: Friend[] = [
  { id: "f1", name: "Mara Ellis", status: "Walked this morning", paceMin: 21, compatible: true, streak: 12 },
  { id: "f2", name: "Jonah Reed", status: "3-walk week in progress", paceMin: 20, compatible: true, streak: 5 },
  { id: "f3", name: "Ava Lindqvist", status: "Rest day", paceMin: 24, compatible: false, streak: 8 },
  { id: "f4", name: "Sam Okafor", status: "Invited you to a walk", paceMin: 22, compatible: true, streak: 3 },
];

export type Challenge = {
  id: string;
  title: string;
  detail: string;
  progress: number; // 0..1
  unit: string;
  people: string[];
  endsIn: string;
  tone: "blue" | "green" | "amber";
};

export const CHALLENGES: Challenge[] = [
  { id: "c1", title: "Three walks this week", detail: "You + Mara + Jonah", progress: 0.66, unit: "2 of 3", people: ["Mara Ellis", "Jonah Reed", "Zen"], endsIn: "Ends Sunday", tone: "blue" },
  { id: "c2", title: "Explore five new streets", detail: "Rivermont discovery", progress: 0.6, unit: "3 of 5", people: ["Zen"], endsIn: "4 days left", tone: "green" },
  { id: "c3", title: "Weekend group walk", detail: "Saturday, 9:00 AM", progress: 0, unit: "Not started", people: ["Mara Ellis", "Sam Okafor", "Ava Lindqvist", "Zen"], endsIn: "In 2 days", tone: "amber" },
];

export type ExploreRoute = {
  id: string;
  routeId: string;
  category: string;
  distanceMi: number;
  minutes: number;
  rating: number;
  reviews: number;
  badge?: string;
};

export const EXPLORE: ExploreRoute[] = [
  { id: "e1", routeId: "quiet-river", category: "Quiet routes", distanceMi: 1.3, minutes: 28, rating: 4.8, reviews: 214, badge: "Popular nearby" },
  { id: "e2", routeId: "greenline-park", category: "Park routes", distanceMi: 1.6, minutes: 34, rating: 4.9, reviews: 168, badge: "Scenic" },
  { id: "e3", routeId: "riverside-ob", category: "Waterfront", distanceMi: 0.9, minutes: 20, rating: 4.6, reviews: 96 },
  { id: "e4", routeId: "evening-safe", category: "Safe evening", distanceMi: 1.1, minutes: 24, rating: 4.7, reviews: 132, badge: "Well-lit" },
  { id: "e5", routeId: "explorer-long", category: "Landmark walks", distanceMi: 2.9, minutes: 62, rating: 4.8, reviews: 74 },
];

export function estCalories(minutes: number): [number, number] {
  const lo = Math.round(minutes * 3.6);
  const hi = Math.round(minutes * 4.8);
  return [lo, hi];
}

export function finishWindow(nowMin: number, durationMin: number): string {
  const total = nowMin + durationMin;
  const fmt = (m: number) => {
    let h = Math.floor(m / 60) % 24;
    const min = Math.round(m % 60);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${String(min).padStart(2, "0")} ${ampm}`;
  };
  return `${fmt(total - 2)}–${fmt(total + 2)}`;
}
