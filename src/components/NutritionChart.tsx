import { useNutritionDataset } from '../contexts/NutritionDatasetContext';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function NutritionChart() {
  const { data } = useNutritionDataset();
  // Data for statistics
  const calorieValues = data.map((row: any) => Number(row['Caloric Value'] || row.Calories || 0)).filter(v => !isNaN(v));
  const proteinValues = data.map((row: any) => Number(row.Protein || 0)).filter(v => !isNaN(v));
  const fatValues = data.map((row: any) => Number(row.Fat || 0)).filter(v => !isNaN(v));
  const avg = (arr: number[]) => arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : "0";
  const total = (arr: number[]) => arr.length ? arr.reduce((a, b) => a + b, 0).toFixed(2) : "0";
  
  // Top 10 chart data
  const foods = data.slice(0, 10).map(d => d.food || d.Food);
  const calories = data.slice(0, 10).map(d => Number(d['Caloric Value'] || d.Calories));
  const chartData = {
    labels: foods,
    datasets: [{
      label: 'Calories',
      data: calories,
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    }]
  };

  return (
    <div className="p-4 bg-blue-50 rounded-xl mb-4">
      <h3 className="font-bold text-lg mb-3">Nutrition Data Science - Key Stats</h3>
      {data.length > 0 ? (
        <div className="mb-4 bg-yellow-50 p-3 rounded">
          <ul>
            <li><b>Total Foods:</b> {data.length}</li>
            <li><b>Average Calories:</b> {avg(calorieValues)}</li>
            <li><b>Total Calories:</b> {total(calorieValues)}</li>
            <li><b>Average Protein:</b> {avg(proteinValues)} g</li>
            <li><b>Average Fat:</b> {avg(fatValues)} g</li>
          </ul>
        </div>
      ) : (
        <div className="text-gray-500 mb-3">Upload your nutrition CSV to analyze!</div>
      )}
      <h3 className="font-bold text-lg mb-3">Calories Chart (Top 10 Foods)</h3>
      {foods.length
        ? <Bar data={chartData} />
        : <div className="text-gray-500">Upload your nutrition CSV to see a chart!</div>
      }
    </div>
  );
}
