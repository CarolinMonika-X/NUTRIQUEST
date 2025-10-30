import { useState, useEffect } from "react";
type PageSetter = { setPage?: (p: string) => void };

type Message = { author: "coach" | "user"; text: string };

export default function VoiceCoach({ setPage }: PageSetter) {
  const [messages, setMessages] = useState<Message[]>([
    { author: "coach", text: "What healthy habit would you like to learn about?" }
  ]);
  const [input, setInput] = useState("");
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem('habitStreak');
    return saved ? Number(saved) : 0;
  });
  const [maxStreak, setMaxStreak] = useState<number>(streak);

  useEffect(() => {
    localStorage.setItem('habitStreak', streak.toString());
    if (streak > maxStreak) setMaxStreak(streak);
  }, [streak, maxStreak]);

  function handleSend() {
    if (!input.trim()) return;
    setMessages(msgs => [...msgs, { author: "user", text: input }]);
    setTimeout(() => {
      let reply = "Let's try choosing water over juice!";
      let updateStreak = streak;
      if(input.toLowerCase().includes("water")) {
        reply = "Drinking water is great! What's your daily goal?";
        updateStreak += 1;
      }
      if(input.toLowerCase().includes("snack")) reply = "Try nuts or fruits for a healthy snack!";
      if(input.toLowerCase().includes("next")) reply = "Remember to stay active and eat your veggies!";
      setMessages(msgs => [...msgs, { author: "coach", text: reply }]);
      setStreak(updateStreak);
    }, 900);
    setInput("");
  }

  function quickReply(text: string) {
    setInput(text);
    setTimeout(handleSend, 200);
  }

  return (
    <section className="mt-6 max-w-xl mx-auto">
      <div className="bg-pink-50 p-5 rounded-2xl shadow-xl min-h-[350px] flex flex-col">
        <div className="flex-1 mb-4 space-y-2 overflow-y-auto">
          {messages.map((m, i) =>
            <div key={i} className={`p-2 w-fit max-w-[85%] rounded-xl ${m.author === "user" ? "ml-auto bg-pink-200 text-right" : "bg-white"}`}>{m.text}</div>
          )}
        </div>
        <div className="flex gap-2">
          <input
            className="rounded flex-1 border px-2 py-1"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") handleSend(); }}
            placeholder="Type or select a question…"
          />
          <button
            className="bg-pink-600 text-white px-4 py-1 rounded"
            onClick={handleSend}
          >Send</button>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          <button className="bg-pink-300 px-2 py-1 rounded" onClick={() => quickReply("Tell me about water!")}>Water</button>
          <button className="bg-pink-300 px-2 py-1 rounded" onClick={() => quickReply("Give me a snack tip!")}>Snack</button>
          <button className="bg-pink-300 px-2 py-1 rounded" onClick={() => quickReply("Next habit!")}>Next tip</button>
        </div>
        <div className="text-xs text-pink-700 mt-3">
          Healthy habit streak: {streak} {streak > 0 && streak === maxStreak && <span className="animate-bounce">🌟</span>}
        </div>
      </div>
      {setPage && (
        <button className="mt-2 text-pink-700 underline" onClick={() => setPage("Dashboard")}>Back to Dashboard</button>
      )}
    </section>
  );
}
