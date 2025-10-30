import { useState } from "react";
type PageSetter = { setPage: (p: string) => void };

const leaderboardData = [
  { name: "You", points: 130, badge: "🌟" },
  { name: "Alice", points: 120, badge: "🥇" },
  { name: "Bob", points: 110, badge: "🥈" },
  { name: "Carol", points: 105, badge: "🥉" },
  { name: "Dave", points: 95, badge: "🏅" },
];

export default function Leaderboard({ setPage }: PageSetter) {
  const [minScore, setMinScore] = useState(0);
  const [topN, setTopN] = useState(5);

  const youAreTop = leaderboardData[0].name === "You";
  // Create a filtered, ranked leaderboard
  let filtered = leaderboardData.filter(u => u.points >= minScore);
  filtered = filtered.slice(0, topN);

  function handleTopN(e: React.ChangeEvent<HTMLInputElement>) {
    setTopN(Number(e.target.value));
  }

  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6">Weekly Leaderboard</h2>
      <div className="flex flex-col md:flex-row gap-5 mb-4 items-center">
        <label>
          <span className="text-xs mr-2">Show only scores above:</span>
          <input
            type="range"
            min="0"
            max="130"
            value={minScore}
            onChange={e => setMinScore(Number(e.target.value))}
          />
          <span className="ml-2 font-bold">{minScore}</span>
        </label>
        <label>
          <span className="text-xs mr-2">Show Top N:</span>
          <input
            type="number"
            min="1"
            max={leaderboardData.length}
            value={topN}
            onChange={handleTopN}
            className="border px-2 py-1 rounded w-16"
          />
        </label>
      </div>
      {youAreTop && (
        <div className="font-bold text-green-600 animate-bounce text-center mb-2">
          🎉 You are #1! Celebrate and keep learning! 🎉
        </div>
      )}
      {!youAreTop && (
        <div className="font-medium text-yellow-600 text-center mb-2">
          🚀 Keep going! Complete more challenges to climb the leaderboard!
        </div>
      )}
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl mx-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-indigo-100 text-indigo-700">
              <th className="py-3 px-4 rounded-tl-2xl">Rank</th>
              <th className="py-3 px-4">Badge</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4 rounded-tr-2xl">Points</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, idx) => (
              <tr
                key={user.name}
                className={`border-t hover:bg-indigo-50 transition ${
                  user.name === "You" ? "bg-yellow-100 font-bold" : ""
                }`}
              >
                <td className="py-2 px-4">{idx + 1}</td>
                <td className="py-2 px-4 text-2xl">{user.badge}</td>
                <td className="py-2 px-4">{user.name}</td>
                <td className="py-2 px-4">{user.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className="mt-6 text-indigo-700 underline"
          onClick={() => setPage("Dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </section>
  );
}
