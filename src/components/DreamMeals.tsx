import { useState } from "react";
type PageSetter = { setPage: (p: string) => void };
const meals = [
  "🥗 Veggie Wrap",
  "🥒 Chickpea Salad",
  "🍓 Fruit Bowl",
  "🥞 Oat Pancakes"
];

export default function DreamMeals({ setPage }: PageSetter) {
  const [meal, setMeal] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [customMeal, setCustomMeal] = useState("");

  function addFavorite() {
    if (meal && !favorites.includes(meal)) setFavorites(favs => [...favs, meal]);
  }
  function resetFavs() {
    setFavorites([]);
  }
  function handleCustomAdd() {
    if (customMeal && !favorites.includes(customMeal)) {
      setFavorites(favs => [...favs, customMeal]);
      setCustomMeal("");
    }
  }

  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6">Dream Meals</h2>
      <div className="bg-yellow-100 p-8 rounded-2xl shadow-md max-w-xl mx-auto">
        <p>Customize and discover healthy, yummy recipes!</p>
        <button
          className="bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600 transition mt-4"
          onClick={() => setMeal(meals[Math.floor(Math.random() * meals.length)])}
        >
          Explore Meal Ideas
        </button>
        {meal && (
          <div className="mt-6 font-bold text-yellow-800 animate-fade-in">
            Try making: {meal}!
            <button className="ml-3 bg-yellow-400 text-white px-2 py-1 rounded" onClick={addFavorite}>Add to Favorites</button>
          </div>
        )}

        <div className="mt-4">
          <input
            type="text"
            value={customMeal}
            onChange={e => setCustomMeal(e.target.value)}
            placeholder="Add your own meal idea!"
            className="px-3 py-2 border border-gray-300 rounded w-full mb-2"
          />
          <button
            className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700"
            onClick={handleCustomAdd}
          >
            Add Custom Meal
          </button>
        </div>
        {favorites.length > 0 && (
          <div className="mt-6 text-sm">
            <div className="font-bold mb-1">Favorite Meals:</div>
            <ul>
              {favorites.map(f => (
                <li key={f} className="mb-1">{f}</li>
              ))}
            </ul>
            <button className="mt-2 underline text-yellow-800" onClick={resetFavs}>Clear Favorites</button>
          </div>
        )}
        <button
          className="ml-4 text-yellow-700 underline"
          onClick={() => setPage("Challenges")}
        >
          Back to Challenges
        </button>
      </div>
    </section>
  );
}
