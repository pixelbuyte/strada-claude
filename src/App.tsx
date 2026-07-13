import { Routes, Route, useLocation } from "react-router-dom";
import { TabBar, ToastHost } from "./components/Shell";
import { useApp } from "./state/store";

import { Home } from "./screens/Home";
import { Explore } from "./screens/Explore";
import { Builder } from "./screens/Builder";
import { RouteResults } from "./screens/RouteResults";
import { LiveWalk } from "./screens/LiveWalk";
import { Recap } from "./screens/Recap";
import { Progress } from "./screens/Progress";
import { Friends } from "./screens/Friends";
import { WalkDNA } from "./screens/WalkDNA";
import { RouteDetail } from "./screens/RouteDetail";
import { Settings } from "./screens/Settings";
import { Premium } from "./screens/Premium";
import { Onboarding } from "./screens/onboarding/Onboarding";
import { States } from "./screens/States";

const FULLSCREEN = ["/live", "/onboarding", "/premium", "/recap"];

export function App() {
  const loc = useLocation();
  const { state } = useApp();
  const hideChrome =
    FULLSCREEN.some((p) => loc.pathname.startsWith(p)) || !state.onboarded;

  return (
    <div className="viewport">
      <div className="device">
        {!state.onboarded ? (
          <Onboarding />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/walk" element={<Builder />} />
            <Route path="/walk/results" element={<RouteResults />} />
            <Route path="/live" element={<LiveWalk />} />
            <Route path="/recap" element={<Recap />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/friends" element={<Friends />} />
            <Route path="/dna" element={<WalkDNA />} />
            <Route path="/route/:id" element={<RouteDetail />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/premium" element={<Premium />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/states" element={<States />} />
            <Route path="*" element={<Home />} />
          </Routes>
        )}
        {!hideChrome && <TabBar />}
        <ToastHost />
      </div>
    </div>
  );
}
