import { useState } from "react";
type PageSetter = { setPage: (p: string) => void };

const experiments = [
  { label: "Eat a vegetable", result: "Eating veggies earns you bonus points! 🥦" },
  { label: "Drink water", result: "Water keeps you energized and sharp! 💧" },
  { label: "Have whole grains", result: "Whole grains support good digestion! 🌾" },
  { label: "Skip sugary snacks", result: "Smart choice! Less sugar means stronger focus. 🚀" },
];

export default function NutritionLab({ setPage }: PageSetter) {
  const [results, setResults] = useState<string[]>([]);

  function runExperiment(idx: number) {
    setResults(r => [...r, experiments[idx].result]);
  }
  function resetLab() {
    setResults([]);
  }

  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6">Nutrition Lab</h2>
      <div className="bg-green-100 p-8 rounded-2xl shadow-md max-w-xl mx-auto">
        <p className="mb-2">Experiment with balanced diets below.</p>
        <div className="flex flex-col gap-3 mb-4">
          {experiments.map((exp, i) => (
            <button
              key={exp.label}
              className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-700 transition"
              onClick={() => runExperiment(i)}
            >
              {exp.label}
            </button>
          ))}
        </div>
        {results.length > 0 && (
          <div className="mt-4 p-2 rounded bg-green-200 space-y-2">
            {results.map((res, i) => (
              <div key={i}>{res}</div>
            ))}
            <button className="mt-2 text-green-800 underline" onClick={resetLab}>
              Reset Experiments
            </button>
          </div>
        )}
        <button
          className="mt-4 text-green-700 underline"
          onClick={() => setPage("Dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </section>
  );
}
