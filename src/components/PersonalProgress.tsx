import { useState, useEffect } from "react";
type PageSetter = { setPage?: (p: string) => void };

type ProgressItem = {
  label: string;
  value: number;
  goal: number;
  emoji: string;
};

const starterProgress: ProgressItem[] = [
  { label: "Water Intake", value: 4, goal: 8, emoji: "💧" },
  { label: "Veggies", value: 2, goal: 5, emoji: "🥦" },
  { label: "Steps", value: 3700, goal: 10000, emoji: "🚶" },
];

export default function PersonalProgress({ setPage }: PageSetter) {
  const [progress, setProgress] = useState<ProgressItem[]>(() => {
    const saved = localStorage.getItem('progress');
    return saved ? JSON.parse(saved) : starterProgress;
  });
  const [log, setLog] = useState<string[]>(() => {
    const saved = localStorage.getItem('progressLog');
    return saved ? JSON.parse(saved) : [];
  });
  const [confetti, setConfetti] = useState(false);
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem('progressStreak');
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem('progress', JSON.stringify(progress));
    localStorage.setItem('progressLog', JSON.stringify(log));
    localStorage.setItem('progressStreak', streak.toString());
  }, [progress, log, streak]);

  function addValue(idx: number, inc: number) {
    setProgress((arr: ProgressItem[]) =>
      arr.map((p: ProgressItem, i: number) =>
        i === idx
          ? { ...p, value: Math.max(0, Math.min(p.value + inc, p.goal)) }
          : p
      )
    );
    setLog((l: string[]) => [
      `${progress[idx].label} ${inc > 0 ? "+" : ""}${inc} at ${new Date().toLocaleTimeString()}`,
      ...l,
    ]);
    const achieved = (progress[idx].value + inc >= progress[idx].goal);
    if (achieved && progress[idx].value < progress[idx].goal) {
      setConfetti(true);
      setStreak((s: number) => s + 1);
      setTimeout(() => setConfetti(false), 1200);
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition flex flex-col">
      <h2 className="font-semibold text-lg text-pink-700 mb-1">Personal Progress</h2>
      <div className="mb-3 text-pink-900 font-bold">Streak: {streak} {streak > 0 && "🔥"}</div>
      {progress.map((g: ProgressItem, idx: number) =>
        <div key={g.label} className="mb-2">
          <div className="flex items-center gap-2">
            <span className="mr-2">{g.emoji}</span>
            <span className="font-bold">{g.label}:</span>
            <span>{g.value} / {g.goal} {g.label === "Steps" ? "" : "units"}</span>
            <button className="bg-pink-400 text-white text-sm ml-2 px-2 py-1 rounded" onClick={() => addValue(idx, 1)}>+1</button>
            <button className="bg-pink-300 text-white text-sm px-2 py-1 rounded ml-1" onClick={() => addValue(idx, -1)} disabled={g.value <= 0}>-1</button>
            {g.value === g.goal && <span className="ml-2 text-yellow-700 animate-bounce">🏅</span>}
          </div>
          <div className="w-full bg-pink-100 h-3 mb-1 rounded overflow-hidden">
            <div className="bg-pink-500 h-3 transition-all duration-700" style={{ width: `${Math.min(g.value / g.goal, 1) * 100}%` }}></div>
          </div>
        </div>
      )}
      {confetti && <div className="mt-2 text-2xl animate-bounce">🎉 Achievement!</div>}
      <div className="mt-2 bg-pink-50 p-2 rounded text-xs">
        <strong>Log:</strong>
        <ul>{log.map((l: string, i: number) => <li key={i}>{l}</li>)}</ul>
      </div>
      {setPage && (
        <button className="mt-3 text-pink-700 underline" onClick={() => setPage("Dashboard")}>Back to Dashboard</button>
      )}
    </div>
  );
}
