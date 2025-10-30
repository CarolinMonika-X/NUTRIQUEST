import { useState } from "react";
type PageSetter = { setPage?: (p: string) => void };
const tips = [
  "Eat at least five portions of fruit and veggies today.",
  "Drink a glass of water before every meal.",
  "Try a new vegetable you've never tasted before!",
  "Swap soda for infused water.",
  "Pack your lunch with one extra green!",
  "Challenge a friend to skip soda for a day.",
];

export default function DailyTip({ setPage }: PageSetter) {
  const [tipIndex, setTipIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [note, setNote] = useState("");

  function nextTip() {
    setTipIndex((tipIndex + 1) % tips.length);
    setNote("");
  }
  function speakTip() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.speak(new window.SpeechSynthesisUtterance(tips[tipIndex]));
    }
  }
  function markDone() {
    setStreak(s => s + 1);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 1000);
  }
  function shareTip() {
    navigator.clipboard.writeText(tips[tipIndex]);
    alert("Tip copied to clipboard!");
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition cursor-pointer flex flex-col">
      <h2 className="font-semibold text-lg text-indigo-700">Daily Nutrition Tips</h2>
      <p className="mb-4">{tips[tipIndex]}</p>
      <textarea
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="How did you follow this tip today?"
        className="mb-2 p-2 border rounded resize-none"
        rows={2}
      />
      <div className="flex justify-between gap-2">
        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={markDone}>
          Mark as Done
        </button>
        <button className="bg-purple-500 text-white px-3 py-1 rounded" onClick={nextTip}>
          Next Tip
        </button>
        <button className="bg-pink-500 text-white px-3 py-1 rounded" onClick={speakTip}>
          Voice
        </button>
        <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={shareTip}>
          Share
        </button>
      </div>
      <div className="mt-3 font-bold text-green-700 text-xs">
        Streak: {streak} {streak > 0 && (streak < 5 ? "🔥" : "🏆 Way to go!")}
      </div>
      {showCelebration && <div className="mt-2 text-3xl animate-bounce">🎉 Keep it up!</div>}
      {setPage && (
        <button className="mt-3 text-indigo-700 underline" onClick={() => setPage("Leaderboard")}>
          See Leaderboard
        </button>
      )}
    </div>
  );
}
