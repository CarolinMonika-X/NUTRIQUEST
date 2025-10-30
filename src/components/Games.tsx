import { useState } from "react";
type PageSetter = { setPage: (p: string) => void };

// --- GAMES ---
// 1. Healthy Food Game
function HealthyFoodGame({ onScore }: { onScore: (n: number) => void }) {
  const foods = [
    { name: "🍏 Apple", healthy: true },
    { name: "🍟 Fries", healthy: false },
    { name: "🥦 Broccoli", healthy: true },
    { name: "🍩 Donut", healthy: false },
    { name: "🥕 Carrot", healthy: true },
    { name: "🍕 Pizza", healthy: false },
  ];
  const [score, setScore] = useState(0);
  const [curr, setCurr] = useState(() => foods[Math.floor(Math.random() * foods.length)]);
  const [feedback, setFeedback] = useState("");

  function pick(guess: boolean) {
    if (guess === curr.healthy) {
      setScore(s => s + 10); onScore(10);
      setFeedback("Nice! That's a healthy pick. 👍");
    } else {
      setScore(s => s - 5); onScore(-5);
      setFeedback("Oops! Try to choose healthy foods next time.");
    }
    setTimeout(() => setFeedback(""), 800);
    setCurr(foods[Math.floor(Math.random() * foods.length)]);
  }
  return (
    <div className="bg-green-100 p-6 rounded-xl">
      <h3 className="font-bold mb-4">🍏 Find the Healthy Food</h3>
      <div className="text-5xl mb-4">{curr.name.split(' ')[0]}</div>
      <div className="flex gap-4 mb-4">
        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={() => pick(true)}>Healthy ✅</button>
        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => pick(false)}>Unhealthy ❌</button>
      </div>
      <div className="font-bold">Score: {score}</div>
      {feedback && <div className="mt-2 italic text-green-900">{feedback}</div>}
    </div>
  );
}

// 2. Reaction Game
function ReactionGame({ onScore }: { onScore: (n: number) => void }) {
  const [status, setStatus] = useState<"waiting"|"ready"|"go"|"done">("waiting");
  const [start, setStart] = useState(0);
  const [delay] = useState(() => Math.random()*2000+1000);
  const [reaction, setReaction] = useState(0);
  const [message, setMessage] = useState("");

  function startGame() {
    setStatus("ready");
    setMessage("");
    setTimeout(() => {
      setStatus("go");
      setStart(Date.now());
    }, delay);
  }
  function tap() {
    if (status !== "go") return;
    const ms = Date.now() - start;
    setReaction(ms); setStatus("done");
    if (ms < 250) { onScore(20); setMessage("Lightning fast! 🏆"); }
    else if (ms < 400) { onScore(10); setMessage("Great, that's quick! ✨"); }
    else { onScore(5); setMessage("Keep practicing for a faster reaction!"); }
  }
  function again() {
    setStatus("waiting"); setStart(0); setReaction(0); setMessage("");
  }
  return (
    <div className="bg-blue-100 p-6 rounded-xl">
      <h3 className="font-bold mb-4">⚡ Reaction Speed</h3>
      {status === "waiting" && (
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={startGame}>Start</button>
      )}
      {status === "ready" && (
        <div className="bg-blue-600 text-white p-8 rounded text-xl font-bold">Wait for green...</div>
      )}
      {status === "go" && (
        <button className="bg-green-500 text-white px-7 py-4 rounded-full animate-pulse" onClick={tap}>TAP!</button>
      )}
      {status === "done" && (
        <div>
          <div className="mb-2 font-bold">Your time: {reaction} ms</div>
          <div className="mb-2 text-indigo-700">{message}</div>
          <button className="bg-blue-600 text-white px-4 py-1 rounded" onClick={again}>Try Again</button>
        </div>
      )}
    </div>
  );
}

function trophyBar(score: number) {
  if (score < 50) return "🥉";
  if (score < 120) return "🥈";
  return "🥇";
}

export default function Games({ setPage }: PageSetter) {
  const [total, setTotal] = useState(0);
  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6 text-center">🎮 Game Zone!</h2>
      <div className="mb-6 bg-white p-4 rounded-xl shadow-lg text-center text-xl text-indigo-800 font-bold">
        Total Score: {total} points {trophyBar(total)}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <HealthyFoodGame onScore={n => setTotal(t => t + n)} />
        <ReactionGame onScore={n => setTotal(t => t + n)} />
      </div>

      <div className="flex gap-4 justify-center mt-6">
        <button className="bg-indigo-500 text-white px-6 py-2 rounded hover:bg-indigo-700"
          onClick={() => setPage("Dashboard")}>Dashboard</button>
        <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
          onClick={() => setPage("Leaderboard")}>Leaderboard</button>
      </div>
    </section>
  );
}
