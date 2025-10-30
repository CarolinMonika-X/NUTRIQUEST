import { useState } from "react";
type PageSetter = { setPage: (p: string) => void };

export default function Challenges({ setPage }: PageSetter) {
  const [open, setOpen] = useState(false);
  const [water, setWater] = useState(0);
  const [veggies, setVeggies] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  function handleDailySubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      setWater(0);
      setVeggies(0);
    }, 1500);
    // Here, submit values to backend/log in context: water, veggies
  }

  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6">Challenges</h2>
      <div className="flex gap-6 flex-wrap">
        <div className="bg-orange-100 p-6 rounded-2xl shadow-md flex-1 min-w-[300px]">
          <h3 className="font-bold mb-2">Daily Challenge</h3>
          <p>Complete today's nutrition goal!</p>
          <button
            className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
            onClick={() => setOpen(true)}
          >
            Start
          </button>
        </div>
        <div className="bg-red-100 p-6 rounded-2xl shadow-md flex-1 min-w-[300px]">
          <h3 className="font-bold mb-2">Weekly Challenge</h3>
          <p>Try 5 new healthy recipes this week!</p>
          <button
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            onClick={() => setPage("Dream Meals")}
          >
            Dream Meals
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg w-80">
            <h3 className="mb-4 text-xl font-bold">Today's Challenge</h3>
            <p className="mb-6">Track your water and veggie intake!</p>
            <form onSubmit={handleDailySubmit} className="space-y-3">
              <label className="block">Water (glasses)
                <input
                  type="number"
                  min={0}
                  max={15}
                  value={water}
                  onChange={e => setWater(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded"
                  disabled={submitted}
                />
              </label>
              <label className="block">Vegetables (servings)
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={veggies}
                  onChange={e => setVeggies(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded"
                  disabled={submitted}
                />
              </label>
              <button
                type="submit"
                className="bg-orange-500 text-white px-5 py-1 rounded mt-4 w-full"
                disabled={submitted}
              >
                {submitted ? "✔ Saved!" : "Log Today's Intake"}
              </button>
            </form>
            <button
              className="mt-3 text-gray-500 underline"
              onClick={() => setOpen(false)}
              disabled={submitted}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
