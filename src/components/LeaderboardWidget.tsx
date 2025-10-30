import { useState } from "react";

// Simple avatars and starter board
const initialBoard = [
  { name: "You", avatar: "🧑", score: 140 },
  { name: "Alice", avatar: "👧", score: 120 },
  { name: "Bob", avatar: "🧑‍🦱", score: 115 },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function LeaderboardWidget() {
  const [data, setData] = useState(initialBoard);
  const [activeGame, setActiveGame] = useState<null | "memory" | "reaction">(null);
  const [gamePoints, setGamePoints] = useState(0);

  // --- Memory Game State ---
  const items = shuffle(['🍏', '🥦', '🥕', '🍊']);
  const [memoryAnswer] = useState(items.join(' '));
  const [userInput, setUserInput] = useState("");
  const [memoryResult, setMemoryResult] = useState<string>("");

  // --- Tap Game State ---
  const [tapActive, setTapActive] = useState(false);
  const [taps, setTaps] = useState(0);

  function addScore(name: string, points: number) {
    setData(b => b.map(u => u.name === name ? { ...u, score: u.score + points } : u));
    if (name === "You") setGamePoints(gamePoints + points);
  }

  function playMemoryGame() {
    setActiveGame("memory");
    setMemoryResult("");
    setGamePoints(0);
    setUserInput("");
  }
  function submitMemoryGame() {
    if (userInput.trim() === memoryAnswer) {
      setGamePoints(20);
      addScore("You", 20);
      setMemoryResult("🎉 Correct! +20 pts");
    } else {
      setGamePoints(-5);
      addScore("You", -5);
      setMemoryResult("😅 Oops! Try again next time. -5 pts");
    }
    setTimeout(() => setActiveGame(null), 1700);
  }

  function playTapGame() {
    setActiveGame("reaction");
    setTaps(0);
    setTapActive(false);
    setTimeout(() => { setTapActive(true); }, Math.random()*1300+600);
  }
  function tap() {
    setTaps(t => t + 1);
    setTapActive(false);
    setGamePoints(10);
    addScore("You", 10);
    setTimeout(() => setActiveGame(null), 1000);
  }

  const sortedData = data.slice().sort((a, b) => b.score - a.score);
  const isTop = sortedData[0]?.name === "You";

  return (
    <div className="bg-white p-5 rounded-2xl shadow flex flex-col relative">
      <div className="mb-2 font-bold text-indigo-700 text-lg flex items-center">
        🏆 Leaderboard
        <button className="ml-auto bg-indigo-200 px-2 py-1 rounded text-xs" onClick={playMemoryGame}>Memory Game</button>
        <button className="ml-2 bg-green-200 px-2 py-1 rounded text-xs" onClick={playTapGame}>Reaction Game</button>
      </div>
      {isTop && (
        <div className="text-center my-2 font-bold text-green-600 animate-bounce">
          🚀 You clinched the top spot! Keep playing for new rewards!
        </div>
      )}
      {/* Leaderboard */}
      {sortedData.map((u, i) =>
        <div key={u.name} className={`flex items-center gap-2 my-1 ${u.name === "You" ? "font-bold text-green-700 bg-green-100 rounded" : ""}`}>
          <span>{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "🏅"}</span>
          <span className="text-2xl">{u.avatar}</span>
          <span>{u.name}</span>
          <span className="ml-auto">{u.score} pts</span>
        </div>
      )}
      {/* Games */}
      {activeGame === "memory" && (
        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-indigo-50 bg-opacity-95 z-10 rounded-2xl">
          <div className="p-6 bg-white rounded-lg shadow border flex flex-col items-center w-80">
            <div className="font-bold mb-2">Memory Game</div>
            <div className="mb-4 text-lg">Remember and enter:</div>
            <div className="text-2xl font-mono tracking-widest mb-4">{memoryAnswer}</div>
            <input
              placeholder="Type the emojis in order"
              className="py-1 px-2 border rounded mb-2 text-xl"
              value={userInput}
              onChange={e => setUserInput(e.target.value)}
              disabled={!!memoryResult}
            />
            <button className="bg-indigo-600 text-white px-3 py-1 rounded mt-1" onClick={submitMemoryGame} disabled={!!memoryResult}>Submit</button>
            {memoryResult && (
              <div className="mt-2 font-bold text-green-700">{memoryResult}</div>
            )}
            <button className="mt-2 underline text-xs" onClick={() => setActiveGame(null)}>Back to Leaderboard</button>
          </div>
        </div>
      )}
      {activeGame === "reaction" && (
        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-green-50 bg-opacity-95 z-10 rounded-2xl">
          <div className="p-6 bg-white rounded-lg shadow border flex flex-col items-center w-80">
            <div className="font-bold mb-2">Tap the Button as soon as it turns green!</div>
            {tapActive
              ? (<button className="bg-green-600 text-white px-6 py-3 rounded-full text-lg mt-4 animate-pulse" onClick={tap}>TAP!</button>)
              : (<div className="text-gray-500 mt-4">Wait for green...</div>)
            }
            <div className="mt-3">Score: {taps > 0 ? "+10 pts" : "0"}</div>
            {(taps > 0) && (
              <button className="mt-3 underline text-xs" onClick={() => setActiveGame(null)}>Back to Leaderboard</button>
            )}
          </div>
        </div>
      )}
      {/* Display recent game result if any */}
      {gamePoints !== 0 && !activeGame && (
        <div className="mt-3 bg-yellow-100 text-yellow-900 rounded p-2 font-bold text-center animate-bounce">
          {gamePoints > 0 ? `+${gamePoints} pts` : `${gamePoints} pts`} from last game!
        </div>
      )}
    </div>
  );
}
