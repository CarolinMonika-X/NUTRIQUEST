import { useState, useEffect } from "react";
type PageSetter = { setPage: (p: string) => void };

const childProgress = { // Example dummy data: Replace with props, context, or API!
  goal: 7,
  achieved: 5,
};

export default function ParentDashboard({ setPage }: PageSetter) {
  const [showTip, setShowTip] = useState(false);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [showReward, setShowReward] = useState(false);

  // Persist feedback notes in localStorage
  useEffect(() => {
    const stored = localStorage.getItem("parentFeedback");
    if (stored) setFeedback(JSON.parse(stored));
  }, []);
  useEffect(() => {
    localStorage.setItem("parentFeedback", JSON.stringify(feedback));
  }, [feedback]);

  function addFeedback() {
    if (note.trim() !== "") {
      setFeedback(f => [...f, note]);
      setNote("");
      setShowReward(true);
      setTimeout(() => setShowReward(false), 1200);
    }
  }

  const percent = Math.round((childProgress.achieved / childProgress.goal) * 100);

  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6">Parent Dashboard</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div
          className="bg-blue-100 p-6 rounded-2xl shadow-md hover:scale-105 transition cursor-pointer"
          onClick={() => setShowTip(true)}
        >
          <h3 className="font-semibold mb-2 text-blue-700">Progress Tracker</h3>
          <p>See nutrition achievements.</p>
          <div className="mt-4">
            <div className="text-xs mb-1 text-blue-700">
              Weekly Goal: {childProgress.goal} healthy meals
            </div>
            <div className="w-full bg-blue-200 rounded h-3 mb-1 overflow-hidden">
              <div className="bg-blue-600 h-3 rounded" style={{width: `${percent}%`}}></div>
            </div>
            <div className="text-xs">{childProgress.achieved} achieved ({percent}%)</div>
          </div>
        </div>
        <div className="bg-purple-100 p-6 rounded-2xl shadow-md hover:scale-105 transition cursor-pointer"
          onClick={() => setPage("Leaderboard")}
        >
          <h3 className="font-semibold mb-2 text-purple-700">Leaderboard</h3>
          <p>Compete and climb the ranks!</p>
        </div>
      </div>
      <div className="mt-8 bg-blue-50 p-4 rounded">
        <h4 className="mb-2 font-bold text-blue-800">Leave Positive Feedback:</h4>
        <input value={note} onChange={e => setNote(e.target.value)} placeholder="Great job on veggies today!" className="px-2 py-1 rounded border mr-2" />
        <button className="bg-blue-600 text-white px-2 py-1 rounded" onClick={addFeedback}>Add</button>
        {showReward && <span className="text-green-700 ml-2 animate-bounce">🏆</span>}
        {feedback.length > 0 && (
          <ul className="mt-3 text-sm text-blue-900">
            {feedback.map((f, i) => <li key={i}>➤ {f}</li>)}
          </ul>
        )}
      </div>
      {showTip && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-bold mb-2">Tip:</h4>
            <p>Celebrate every small win—positive feedback encourages healthy habits!</p>
            <button className="mt-4 bg-blue-500 text-white px-3 py-1 rounded" onClick={() => setShowTip(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
