import { useState } from "react";
import Challenges from "./Challenges";
import NutritionLab from "./NutritionLab";
import ParentDashboard from "./ParentDashboard";
import Stories from "./Stories";
import VoiceCoach from "./VoiceCoach";
import DreamMeals from "./DreamMeals";
import Dashboard from "./Dashboard";
import Leaderboard from "./Leaderboard";
import Games from "./Games";
import Navigation from "./Navigation";

// Simple fade animation
function Fade({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <div style={{
      opacity: show ? 1 : 0,
      transition: "opacity 0.5s",
      display: show ? "block" : "none"
    }}>
      {children}
    </div>
  );
}

export default function MainRouter() {
  const [page, setPage] = useState<string>("Challenges");

  // For fallback routes
  const pages: Record<string, React.ReactNode> = {
    "Challenges": <Challenges setPage={setPage} />,
    "Nutrition Lab": <NutritionLab setPage={setPage} />,
    "Parent Dashboard": <ParentDashboard setPage={setPage} />,
    "Stories": <Stories setPage={setPage} />,
    "Voice Coach": <VoiceCoach setPage={setPage} />,
    "Dream Meals": <DreamMeals setPage={setPage} />,
    "Dashboard": <Dashboard setPage={setPage} />,
    "Leaderboard": <Leaderboard setPage={setPage} />,
    "Games": <Games setPage={setPage} />,
  };

  return (
    <div>
      <Navigation page={page} setPage={setPage} />
      {Object.entries(pages).map(([key, Comp]) =>
        <Fade key={key} show={key === page}>{Comp}</Fade>
      )}
      {!pages[page] && (
        <div className="mt-12 text-center text-xl text-red-700">
          🚫 Page not found: <strong>{page}</strong>
        </div>
      )}
    </div>
  );
}
