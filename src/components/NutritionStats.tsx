import { useNutritionDataset } from '../contexts/NutritionDatasetContext';
import { mean, max, min } from 'simple-statistics';

export default function NutritionStats() {
  const { data } = useNutritionDataset();
  const calories = data.map(d => Number(d['Caloric Value'] || d.Calories)).filter(Boolean);
  const meanCalories = calories.length ? mean(calories) : 0;
  const maxCalories = calories.length ? max(calories) : 0;
  const minCalories = calories.length ? min(calories) : 0;

  return (
    <div className="p-4 bg-yellow-50 rounded-xl mb-4">
      <h3 className="font-bold text-lg mb-3">Nutrition Data Science - Key Stats</h3>
      {calories.length 
        ? <>
            <div>Average Calories: <b>{meanCalories.toFixed(2)}</b></div>
            <div>Max Calories: <b>{maxCalories}</b></div>
            <div>Min Calories: <b>{minCalories}</b></div>
          </>
        : <div className="text-gray-500">Upload your nutrition CSV to analyze!</div>
      }
    </div>
  );
}
