/* ============================================================
   Icon — one family, consistent 1.7px stroke, 24px grid.
   Line style throughout (filled only where deliberately marked).
   ============================================================ */
import type { CSSProperties } from "react";

export type IconName =
  | "home"
  | "compass"
  | "walk"
  | "chart"
  | "friends"
  | "arrow-right"
  | "arrow-left"
  | "chevron-right"
  | "chevron-down"
  | "check"
  | "check-circle"
  | "plus"
  | "minus"
  | "close"
  | "route"
  | "pin"
  | "flag"
  | "clock"
  | "elevation"
  | "shield"
  | "lightbulb"
  | "sun"
  | "moon"
  | "cloud"
  | "rain"
  | "wind"
  | "leaf"
  | "bolt"
  | "heart"
  | "pace"
  | "pause"
  | "play"
  | "stop"
  | "share"
  | "settings"
  | "bell"
  | "lock"
  | "location"
  | "target"
  | "trophy"
  | "spark"
  | "sound"
  | "warning"
  | "info"
  | "battery-low"
  | "signal-weak"
  | "refresh"
  | "star"
  | "dog"
  | "stroller"
  | "wheelchair"
  | "lamp"
  | "crossing"
  | "trees"
  | "water"
  | "coffee"
  | "camera"
  | "ghost"
  | "flame"
  | "calendar"
  | "chevron-up"
  | "sliders"
  | "search"
  | "eye-off"
  | "phone"
  | "map"
  | "footsteps"
  | "wifi-off";

const P: Record<IconName, JSX.Element> = {
  home: (
    <path d="M4 10.5 12 4l8 6.5M6 9.4V19a1 1 0 0 0 1 1h3.5v-4.2a1.5 1.5 0 0 1 3 0V20H17a1 1 0 0 0 1-1V9.4" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="m14.8 9.2-1.9 4.2-4.1 1.9 1.9-4.2 4.1-1.9Z" />
    </>
  ),
  walk: (
    <>
      <circle cx="13" cy="4.6" r="1.7" />
      <path d="M11.4 8.2 9 10.6l1.9 2.1.7 6.6M12.6 12.8 15 15l2.6.6M10.9 13.4 8.3 19.3" />
    </>
  ),
  chart: (
    <path d="M4 19h16M7.5 16V10M12 16V6.5M16.5 16v-4" />
  ),
  friends: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.8 19a5.2 5.2 0 0 1 10.4 0M16 6.2a3 3 0 0 1 0 5.6M17.5 13.4a5.2 5.2 0 0 1 2.7 4.6" />
    </>
  ),
  "arrow-right": <path d="M5 12h13m-5-5 5 5-5 5" />,
  "arrow-left": <path d="M19 12H6m5 5-5-5 5-5" />,
  "chevron-right": <path d="m9.5 6 6 6-6 6" />,
  "chevron-down": <path d="m6 9.5 6 6 6-6" />,
  "chevron-up": <path d="m6 14.5 6-6 6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="m8.4 12.2 2.4 2.4 4.8-4.9" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  route: (
    <>
      <circle cx="6" cy="18" r="2.3" />
      <circle cx="18" cy="6" r="2.3" />
      <path d="M8.2 17.2c5-.7 3.8-4 5-6.5 1-2 2.2-2.2 3-2.2M6 15.6V9.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4-4.2 6.2-7.4 6.2-10.4A6.2 6.2 0 0 0 5.8 10.6C5.8 13.6 8 16.8 12 21Z" />
      <circle cx="12" cy="10.4" r="2.2" />
    </>
  ),
  flag: <path d="M6 21V4m0 1.2 9.5-1.1a1 1 0 0 1 1 1.3l-1 3.2 1 3.1a1 1 0 0 1-1 1.3L6 14.4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6V12l3 1.8" />
    </>
  ),
  elevation: <path d="M3 18h18M6.5 18l4-8 3 4.6L16 10l4.5 8" />,
  shield: (
    <path d="M12 3.5 5.5 6v5.2c0 4 2.7 6.9 6.5 8.3 3.8-1.4 6.5-4.3 6.5-8.3V6L12 3.5Z" />
  ),
  lightbulb: (
    <>
      <path d="M9 16.5a5.2 5.2 0 1 1 6 0c-.7.5-1 1-1 1.9v.4h-4v-.4c0-.9-.3-1.4-1-1.9Z" />
      <path d="M10 21h4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </>
  ),
  moon: <path d="M19 14.4A7.5 7.5 0 0 1 9.6 5a7.5 7.5 0 1 0 9.4 9.4Z" />,
  cloud: <path d="M7.5 18a4 4 0 0 1-.4-8A5 5 0 0 1 17 10.4a3.6 3.6 0 0 1-.4 7.6H7.5Z" />,
  rain: (
    <>
      <path d="M7.5 15a4 4 0 0 1-.4-8A5 5 0 0 1 17 7.4a3.6 3.6 0 0 1 .3 7.2" />
      <path d="M8.5 17.5 7.7 20M12 17.5l-.8 2.5M15.5 17.5l-.8 2.5" />
    </>
  ),
  wind: <path d="M3 9h10a2.4 2.4 0 1 0-2.4-2.6M3 13.5h13a2.6 2.6 0 1 1-2.6 2.8M3 16.5h6" />,
  leaf: <path d="M5 19c0-8 5-13 14-13 0 9-5 14-13 13.4M5.8 18.2 12 12" />,
  bolt: <path d="M12.5 3 6 13h4.5l-1 8 6.5-10.5H11.5l1-7.5Z" />,
  heart: (
    <path d="M12 20C6.5 16 4 12.7 4 9.5A3.9 3.9 0 0 1 12 7.2 3.9 3.9 0 0 1 20 9.5c0 3.2-2.5 6.5-8 10.5Z" />
  ),
  pace: (
    <>
      <circle cx="12" cy="13" r="7.4" />
      <path d="M12 13V9M10 3.5h4" />
    </>
  ),
  pause: <path d="M9 5v14M15 5v14" />,
  play: <path d="M7 5.5 18.5 12 7 18.5v-13Z" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="2.4" />,
  share: (
    <>
      <path d="M12 15V4m0 0L8.5 7.5M12 4l3.5 3.5" />
      <path d="M6 12v6.5a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5V12" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="2.8" />
      <path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.5l1.9 1.1M17.2 15.4l1.9 1.1M19.1 7.5l-1.9 1.1M6.8 15.4l-1.9 1.1" />
    </>
  ),
  bell: <path d="M6.5 17V11a5.5 5.5 0 0 1 11 0v6l1.5 2H5l1.5-2ZM10 20.5a2.2 2.2 0 0 0 4 0" />,
  lock: (
    <>
      <rect x="5.5" y="10.5" width="13" height="9" rx="2.2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  location: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.4" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H5.5v1.5A2.5 2.5 0 0 0 8 9M16 5h2.5v1.5A2.5 2.5 0 0 1 16 9M10 12.5V15m4-2.5V15M8 20h8m-6 0 .6-3.4h2.8L14 20" />
    </>
  ),
  spark: <path d="M12 3.5 13.6 9 19 10.7 13.6 12.4 12 18l-1.6-5.6L5 10.7 10.4 9 12 3.5Z" />,
  sound: (
    <>
      <path d="M5 9.5v5h3l4 3.3V6.2L8 9.5H5Z" />
      <path d="M15.5 9.2a4 4 0 0 1 0 5.6M17.8 7a7 7 0 0 1 0 10" />
    </>
  ),
  warning: <path d="M12 4.5 21 19.5H3L12 4.5ZM12 10v4.2M12 17.2v.1" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 11v5M12 8v.1" />
    </>
  ),
  "battery-low": (
    <>
      <rect x="3" y="8" width="16" height="8" rx="2.2" />
      <path d="M21 11v2M6 11v2" />
    </>
  ),
  "signal-weak": <path d="M5 18v-2M9.5 18v-4M14 18v-7M18.5 18V8" />,
  refresh: <path d="M5 12a7 7 0 0 1 12-4.9L19 9M19 4v5h-5M19 12a7 7 0 0 1-12 4.9L5 15M5 20v-5h5" />,
  star: (
    <path d="M12 4.2 14.3 9l5.2.7-3.8 3.6.9 5.2-4.6-2.5L7.4 18.5l.9-5.2L4.5 9.7 9.7 9 12 4.2Z" />
  ),
  dog: (
    <path d="M4.5 8.5 4 5.5l3 2h4l3-2-.5 3M4.5 8.5v4c0 3 2 5 5 5h1c3.5 0 5-2.5 5-6 0 0 2.5-.3 3-2.5M8 12v.1M13 12v.1M9 15.5c1 .8 2 .8 3 0" />
  ),
  stroller: (
    <>
      <path d="M5 6h2l2.2 7H17a3 3 0 0 0 3-3V6.5A0 0 0 0 0 20 6l-6 4" />
      <circle cx="9" cy="18" r="1.8" />
      <circle cx="16" cy="18" r="1.8" />
    </>
  ),
  wheelchair: (
    <>
      <circle cx="11" cy="5" r="1.6" />
      <path d="M10 8v4h4l2.5 5M10 12a5 5 0 1 0 4.4 7.4" />
    </>
  ),
  lamp: <path d="M12 3v10M8.5 13h7l-1.2-5.5a2.4 2.4 0 0 0-4.6 0L8.5 13ZM9 20.5h6M12 16.5v4" />,
  crossing: <path d="M7 20 9 4M13 20l1.5-16M6 8h13M5.5 12h13M5 16h13" />,
  trees: (
    <>
      <path d="M8 14 5 14l3-5 3 5H8Zm0 0v6" />
      <path d="M16 12.5 14 12.5l2-4 2 4h-2Zm0 0V20" />
    </>
  ),
  water: <path d="M4 9c2 0 2-1.6 4-1.6S10 9 12 9s2-1.6 4-1.6S18 9 20 9M4 14c2 0 2-1.6 4-1.6S10 14 12 14s2-1.6 4-1.6S18 14 20 14" />,
  coffee: (
    <>
      <path d="M5 8h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z" />
      <path d="M16 9.5h1.8a2.2 2.2 0 0 1 0 4.4H16M7 4.5v1.2M10.5 4.5v1.2" />
    </>
  ),
  ghost: (
    <path d="M6 19V11a6 6 0 0 1 12 0v8l-2-1.4-2 1.4-2-1.4-2 1.4L8 17.6 6 19ZM9.8 10.5v.1M14.2 10.5v.1" />
  ),
  flame: (
    <path d="M12 3.5c.8 3-1.8 4-1.8 6.4 0 1 .6 1.7 1.3 1.7.8 0 1.2-.7 1.1-1.6 1.7 1.1 2.6 2.7 2.6 4.4A5.2 5.2 0 0 1 6.8 14c0-1.4.5-2.5 1.3-3.3-.2 1 .3 1.6 1 1.6.8 0 1.3-.8 1-2C10.6 8 12 6 12 3.5Z" />
  ),
  calendar: (
    <>
      <rect x="4.5" y="5.5" width="15" height="14" rx="2.4" />
      <path d="M4.5 9.5h15M8.5 3.5v3M15.5 3.5v3" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 8h9M17 8h3M4 16h3M11 16h9" />
      <circle cx="15" cy="8" r="2" />
      <circle cx="9" cy="16" r="2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.2" />
      <path d="m16 16 4 4" />
    </>
  ),
  "eye-off": (
    <path d="M4 4l16 16M9.5 5.3A9.6 9.6 0 0 1 12 5c5 0 8.5 4.5 9.4 6.2a1.6 1.6 0 0 1 0 1.5 15 15 0 0 1-2.2 3M6.2 7.6C4.3 9 3 10.9 2.6 11.7a1.6 1.6 0 0 0 0 1.5C3.5 14.9 7 19 12 19a9.4 9.4 0 0 0 3.7-.8M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  ),
  phone: (
    <path d="M6 3.5h3l1.5 4L8.7 9.2a11 11 0 0 0 5.1 5.1l1.7-1.8 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.7 2 2 0 0 1 6 3.5Z" />
  ),
  map: (
    <path d="M9 4 3.8 6.1a1 1 0 0 0-.6.9v11.4a1 1 0 0 0 1.4.9L9 18l6 2 4.8-2.1a1 1 0 0 0 .6-.9V5.6a1 1 0 0 0-1.4-.9L15 6 9 4Zm0 0v14m6-12v14" />
  ),
  footsteps: (
    <path d="M7.5 4.5c1.2 0 2 1.4 2 3.4S8.9 12 7.3 12s-2-1.6-1.8-3.6S6.3 4.5 7.5 4.5ZM5.5 14.5c1.7-.4 3 .6 3 2.2s-1.4 2.8-2.8 2.5-1.6-1.4-1.3-2.7.4-1.8 1.1-2ZM16.5 8.5c-1.2 0-2 1.4-2 3.4s.6 4.1 2.2 4.1 2-1.6 1.8-3.6-.8-3.9-2-3.9ZM18.5 18.5c-1.7-.4-3 .6-3 2.2" />
  ),
  "wifi-off": (
    <path d="M4 4l16 16M8.8 8.9A11 11 0 0 0 4 12M20 12a11 11 0 0 0-4.3-3.2M7.5 15.2A6 6 0 0 1 12 13M12 19.5v.1" />
  ),
  camera: (
    <>
      <path d="M4 8.5h3l1.4-2.3a1 1 0 0 1 .86-.5h5.48a1 1 0 0 1 .86.5L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13.4" r="3.2" />
    </>
  ),
};

const FILLED = new Set<IconName>(["play", "spark", "bolt", "flame", "star"]);

export function Icon({
  name,
  size = 22,
  stroke = 1.7,
  className,
  style,
  filled,
}: {
  name: IconName;
  size?: number;
  stroke?: number;
  className?: string;
  style?: CSSProperties;
  filled?: boolean;
}) {
  const isFilled = filled ?? FILLED.has(name);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {P[name]}
    </svg>
  );
}
