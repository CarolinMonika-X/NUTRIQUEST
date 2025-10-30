import { useState } from "react";
type PageSetter = { setPage?: (p: string) => void };

type Question = {
  question: string;
  options: string[];
  answer: number; // Index of correct answer
};

const questions: Question[] = [
  {
    question: "Which is the healthiest snack?",
    options: ["Candy Bar", "Fruit", "Chips", "Soda"],
    answer: 1,
  },
  {
    question: "What helps you build strong bones?",
    options: ["Ice Cream", "Milk", "Cola", "Cheese"],
    answer: 1,
  },
  {
    question: "Which is a whole grain?",
    options: ["White Bread", "Brown Rice", "Jelly", "Potato"],
    answer: 1,
  },
];

export default function QuizGame({ setPage }: PageSetter) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function handleOption(optIdx: number) {
    setSelected(optIdx);
    if (optIdx === questions[idx].answer) {
      setScore((s) => s + 10);
    }
    setTimeout(() => {
      setSelected(null);
      if (idx + 1 < questions.length) {
        setIdx(idx + 1);
      } else {
        setDone(true);
      }
    }, 900);
  }

  function resetQuiz() {
    setIdx(0);
    setScore(0);
    setDone(false);
    setSelected(null);
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition flex flex-col items-center">
      <h2 className="font-semibold text-lg text-green-700 mb-2">Gamified Quizzes 🎲</h2>
      <p className="mb-4">Test yourself and climb the leaderboard!</p>
      <div className="text-center mb-3">
        <div className="text-4xl mb-2">🎮</div>
      </div>
      {done ? (
        <div className="flex flex-col items-center">
          <div className="text-lg font-bold mb-2">Quiz Finished!</div>
          <div className="mb-2 text-green-700">Score: {score} pts</div>
          <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={resetQuiz}>Try Again</button>
          <button className="text-green-700 mt-2 underline" onClick={() => setPage && setPage("Leaderboard")}>See Leaderboard</button>
        </div>
      ) : (
        <div className="w-full max-w-xs mx-auto">
          <div className="font-bold mb-2">{questions[idx].question}</div>
          <div className="flex flex-col gap-2">
            {questions[idx].options.map((opt, i) =>
              <button
                key={opt}
                onClick={() => handleOption(i)}
                disabled={selected !== null}
                className={`px-4 py-2 rounded text-left shadow border transition ${
                  selected === i
                    ? i === questions[idx].answer
                      ? "bg-green-300"
                      : "bg-red-300"
                    : "bg-gray-100 hover:bg-green-100"
                }`}
              >
                {opt}
              </button>
            )}
          </div>
        </div>
      )}
      {!done && (
        <div className="mt-4 text-sm text-green-600">Click an answer!</div>
      )}
      {setPage && (
        <button className="mt-3 text-green-700 underline" onClick={() => setPage("Games")}>Go to Games</button>
      )}
    </div>
  );
}
