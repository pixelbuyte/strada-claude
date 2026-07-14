/* ============================================================
   App state — onboarding, prefs, premium, toasts, demo clock.
   Persisted to localStorage so the prototype remembers you.
   ============================================================ */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import type { IconName } from "../components/Icon";

export type Basics = { heightCm: number; weightKg: number; ageBand: string };
export type OnboardingData = {
  basics: Basics;
  stride: string;
  fitness: string;
  endurance: string;
  goals: string[];
  routePrefs: string[];
  avoid: string[];
  weekdayTime: number;
  weekendTime: number;
  social: string;
};

export type ThemePref = "system" | "light" | "dark";

export type AppState = {
  onboarded: boolean;
  premium: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  hideHome: boolean;
  theme: ThemePref;
  onboarding: OnboardingData;
};

const DEFAULT_ONBOARDING: OnboardingData = {
  basics: { heightCm: 173, weightKg: 72, ageBand: "35–44" },
  stride: "balanced",
  fitness: "somewhat",
  endurance: "2030",
  goals: ["consistency", "stress"],
  routePrefs: ["quiet", "flat", "welllit"],
  avoid: ["hills", "busy"],
  weekdayTime: 30,
  weekendTime: 45,
  social: "sometimes",
};

const DEFAULT_STATE: AppState = {
  onboarded: true, // demo starts inside the app; onboarding is reachable from Settings
  premium: false,
  reducedMotion: false,
  highContrast: false,
  hideHome: true,
  theme: "system",
  onboarding: DEFAULT_ONBOARDING,
};

type Action =
  | { type: "SET"; patch: Partial<AppState> }
  | { type: "ONBOARDING"; patch: Partial<OnboardingData> }
  | { type: "COMPLETE_ONBOARDING" }
  | { type: "RESET_ONBOARDING" };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET":
      return { ...state, ...action.patch };
    case "ONBOARDING":
      return { ...state, onboarding: { ...state.onboarding, ...action.patch } };
    case "COMPLETE_ONBOARDING":
      return { ...state, onboarded: true };
    case "RESET_ONBOARDING":
      return { ...state, onboarded: false, onboarding: DEFAULT_ONBOARDING };
    default:
      return state;
  }
}

const KEY = "walkdna.v1";
function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return DEFAULT_STATE;
}

type Ctx = {
  state: AppState;
  dark: boolean; // resolved theme (pref + system)
  set: (patch: Partial<AppState>) => void;
  setOnboarding: (patch: Partial<OnboardingData>) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
};
const AppCtx = createContext<Ctx | null>(null);

function systemPrefersDark(): boolean {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  const [systemDark, setSystemDark] = useState(systemPrefersDark);

  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const dark = state.theme === "dark" || (state.theme === "system" && systemDark);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.contrast = state.highContrast ? "high" : "normal";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.setProperty(
      "--motion-scale",
      state.reducedMotion ? "0" : "1"
    );
  }, [state.highContrast, state.reducedMotion, dark]);

  const value = useMemo<Ctx>(
    () => ({
      state,
      dark,
      set: (patch) => dispatch({ type: "SET", patch }),
      setOnboarding: (patch) => dispatch({ type: "ONBOARDING", patch }),
      completeOnboarding: () => dispatch({ type: "COMPLETE_ONBOARDING" }),
      resetOnboarding: () => dispatch({ type: "RESET_ONBOARDING" }),
    }),
    [state, dark]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp outside provider");
  return ctx;
}

/* ---------------- Demo clock ---------------- */
// Fixed at 6:50 PM so evening greetings, finish times & sunset all line up.
export const NOW_MIN = 18 * 60 + 50;
export function greeting(): string {
  const h = Math.floor(NOW_MIN / 60);
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

/* ---------------- Toasts ---------------- */
export type Toast = { id: number; text: string; kind: "ok" | "info" | "warn"; icon?: IconName };
type ToastCtx = { toasts: Toast[]; toast: (t: Omit<Toast, "id">) => void };
const ToastContext = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { ...t, id }]);
    if ("vibrate" in navigator) navigator.vibrate?.(6);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 2600);
  }, []);
  const value = useMemo(() => ({ toasts, toast }), [toasts, toast]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast outside provider");
  return ctx;
}
