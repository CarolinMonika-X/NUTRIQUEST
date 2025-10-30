import NutritionLab from './components/NutritionLab';
import ParentDashboard from './components/ParentDashboard';
import Stories from './components/Stories';
import VoiceCoach from './components/VoiceCoach';
import Challenges from './components/Challenges';
import Games from './components/Games';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import { useState } from 'react';
import { NutritionDatasetProvider } from './contexts/NutritionDatasetContext'; // Context for dataset

const navStyle = (name: string, main: string, color: string, page: string) =>
  `px-4 py-2 rounded transition duration-200 shadow hover:scale-105 font-semibold ${
    page === name ? `${color} text-white` : `${main} text-gray-900`
  }`;

function App() {
  const [page, setPage] = useState<string>('Challenges');
  const [showModal, setShowModal] = useState<boolean>(false);

  return (
    // Wrap app content in NutritionDatasetProvider to provide global dataset access
    <NutritionDatasetProvider>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-100 to-purple-100 p-6 relative">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-blue-500 to-purple-500 animate-pulse">
            NutriQuest Starter!
          </h1>
          <nav className="space-x-2">
            <button onClick={() => setPage('Challenges')}      className={navStyle('Challenges', 'bg-green-300', 'bg-green-500', page)}>Challenges</button>
            <button onClick={() => setPage('NutritionLab')}    className={navStyle('NutritionLab', 'bg-yellow-300', 'bg-yellow-500', page)}>Nutrition Lab</button>
            <button onClick={() => setPage('ParentDashboard')} className={navStyle('ParentDashboard', 'bg-blue-300', 'bg-blue-500', page)}>Parent Dashboard</button>
            <button onClick={() => setPage('Stories')}         className={navStyle('Stories', 'bg-purple-300', 'bg-purple-500', page)}>Stories</button>
            <button onClick={() => setPage('VoiceCoach')}      className={navStyle('VoiceCoach', 'bg-pink-300', 'bg-pink-500', page)}>Voice Coach</button>
            <button onClick={() => setPage('Dashboard')}       className={navStyle('Dashboard', 'bg-blue-300', 'bg-blue-500', page)}>Dashboard</button>
            <button onClick={() => setPage('Games')}           className={navStyle('Games', 'bg-red-300', 'bg-red-500', page)}>Games</button>
            <button onClick={() => setPage('Leaderboard')}     className={navStyle('Leaderboard', 'bg-indigo-300', 'bg-indigo-500', page)}>Leaderboard</button>
          </nav>
        </header>

        {/* Interactive Feature Card Grid for Challenges */}
        {page === 'Challenges' && (
          <div className="grid md:grid-cols-3 gap-8 mt-8 mb-16">
            <div
              className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer"
              onClick={() => setPage('Dashboard')}
            >
              <h2 className="font-semibold text-lg mb-2 text-indigo-700">Daily Nutrition Tips</h2>
              <p>Get science-backed health tips every morning.</p>
              <div className="mt-3 text-indigo-600 text-sm">→ Click to view dashboard</div>
            </div>
            <div
              className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer"
              onClick={() => setPage('Games')}
            >
              <h2 className="font-semibold text-lg mb-2 text-green-700">Gamified Quizzes</h2>
              <p>Test yourself and climb the leaderboard!</p>
              <div className="mt-3 text-green-600 text-sm">→ Click to play games</div>
            </div>
            <div
              className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer"
              onClick={() => setPage('Dashboard')}
            >
              <h2 className="font-semibold text-lg mb-2 text-pink-700">Personal Progress</h2>
              <p>Track achievements, badges, and goal progress visually.</p>
              <div className="mt-3 text-pink-600 text-sm">→ Click to track progress</div>
            </div>
          </div>
        )}

        {/* Main routed pages */}
        <main>
          {page === 'Challenges'      && <Challenges setPage={setPage} />}
          {page === 'NutritionLab'    && <NutritionLab setPage={setPage} />}
          {page === 'ParentDashboard' && <ParentDashboard setPage={setPage} />}
          {page === 'Stories'         && <Stories setPage={setPage} />}
          {page === 'VoiceCoach'      && <VoiceCoach setPage={setPage} />}
          {page === 'Dashboard'       && <Dashboard setPage={setPage} />}
          {page === 'Games'           && <Games setPage={setPage} />}
          {page === 'Leaderboard'     && <Leaderboard setPage={setPage} />}
        </main>

        {/* Floating quiz/games button */}
        <div className="fixed bottom-8 right-8 z-50">
          <button
            className="bg-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-indigo-800 transition text-lg"
            onClick={() => setPage('Games')}
          >
            Quick Games
          </button>
        </div>

        {/* Modal popup (sample quiz) */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 shadow-xl max-w-sm w-full">
              <h3 className="mb-4 text-xl font-bold text-indigo-700">Quick Nutrition Quiz</h3>
              <p className="mb-6">Which vitamin is mainly found in carrots?</p>
              <ul className="mb-6">
                <li><button className="bg-pink-100 px-2 py-1 rounded hover:bg-pink-300 transition">Vitamin A</button></li>
                <li><button className="bg-blue-100 px-2 py-1 rounded hover:bg-blue-300 transition mt-2">Vitamin D</button></li>
                <li><button className="bg-green-100 px-2 py-1 rounded hover:bg-green-300 transition mt-2">Vitamin C</button></li>
              </ul>
              <button
                onClick={() => setShowModal(false)}
                className="mt-2 bg-red-500 text-white px-4 py-1 rounded"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </NutritionDatasetProvider>
  );
}

export default App;
