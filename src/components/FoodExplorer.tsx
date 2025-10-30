import { useNutritionDataset } from '../contexts/NutritionDatasetContext';
import Papa from 'papaparse';
import type { ParseResult } from 'papaparse';
import { useState } from 'react';
import { Bar } from 'react-chartjs-2'; // Chart import
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function FoodExplorer() {
  const { data, setData } = useNutritionDataset();
  const [search, setSearch] = useState('');

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      complete: (results: ParseResult<any>) => setData(results.data),
    });
  }

  // Stats
  const calorieValues = data.map((row: any) => Number(row['Caloric Value'] || row.Calories || 0)).filter(v => !isNaN(v));
  const proteinValues = data.map((row: any) => Number(row.Protein || 0)).filter(v => !isNaN(v));
  const fatValues = data.map((row: any) => Number(row.Fat || 0)).filter(v => !isNaN(v));
  const avg = (arr: number[]) => arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : "0";
  const total = (arr: number[]) => arr.length ? arr.reduce((a, b) => a + b, 0).toFixed(2) : "0";

  // Bar chart for statistics
  const statsChartData = {
    labels: ['Avg Calories', 'Avg Protein (g)', 'Avg Fat (g)'],
    datasets: [{
      label: 'Averages',
      data: [
        Number(avg(calorieValues)),
        Number(avg(proteinValues)),
        Number(avg(fatValues))
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(255, 99, 132, 0.7)'
      ],
    }]
  };

  const statsChartOptions = {
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Average Nutrition Values' }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  const filtered = search
    ? data.filter((row: any) => ((row.food || row.Food || '').toLowerCase().includes(search.toLowerCase())))
    : data.slice(0, 20);

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-2xl mx-auto my-8">
      <h3 className="font-bold text-lg mb-3">Nutrition Data Explorer</h3>
      <input
        type="file"
        accept=".csv"
        onChange={handleUpload}
        className="mb-3"
      />
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search foods..."
        className="mb-4 px-2 py-1 border rounded w-full"
      />
      {data.length > 0 && (
        <>
          <div className="mb-6 bg-blue-50 p-4 rounded">
            <h4 className="font-bold mb-2">Nutrition Statistics</h4>
            <ul className="mb-1">
              <li><b>Total Foods:</b> {data.length}</li>
              <li><b>Average Calories:</b> {avg(calorieValues)}</li>
              <li><b>Total Calories:</b> {total(calorieValues)}</li>
              <li><b>Average Protein:</b> {avg(proteinValues)} g</li>
              <li><b>Average Fat:</b> {avg(fatValues)} g</li>
            </ul>
          </div>
          <div className="mb-6 bg-yellow-50 p-4 rounded">
            <Bar data={statsChartData} options={statsChartOptions} />
          </div>
        </>
      )}

      {filtered.length > 0 && (
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-1">Food</th>
              <th className="text-left p-1">Calories</th>
              <th className="text-left p-1">Protein</th>
              <th className="text-left p-1">Fat</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row: any, idx: number) => (
              <tr key={idx} className="border-t">
                <td className="p-1">{row.food || row.Food}</td>
                <td className="p-1">{row['Caloric Value'] || row.Calories}</td>
                <td className="p-1">{row.Protein}</td>
                <td className="p-1">{row.Fat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {data.length === 0 && (
        <div className="text-gray-500 mt-2">Upload a nutrition CSV to get started!</div>
      )}
    </div>
  );
}
