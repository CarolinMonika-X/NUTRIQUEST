import { useState } from 'react';
type PageSetter = { setPage: (p: string) => void };
import DailyTip from './DailyTip';
import QuizGame from './QuizGame';
import PersonalProgress from './PersonalProgress';
import LeaderboardWidget from './LeaderboardWidget';
import ChatBotWidget from './ChatBotWidget';
import FoodExplorer from './FoodExplorer'; // <-- Add this import

export default function Dashboard({ setPage }: PageSetter) {
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [customGoal, setCustomGoal] = useState('');
  const [goalSet, setGoalSet] = useState<string>('');
  const [showToast, setShowToast] = useState(false);

  return (
    <section className="mt-8">
      <FoodExplorer />
      <div className="mb-4">
        <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
        <div className="text-gray-600 mb-2 text-lg">
          Welcome back! Level up your nutrition quest today. 🥗🎯
        </div>
        <button
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
          onClick={() => setShowGoalModal(true)}
        >
          Set My Daily Goal
        </button>
        {goalSet && (
          <div className="mt-3 font-bold text-blue-600">
            Your Daily Goal: {goalSet}
          </div>
        )}
      </div>
      <div className="grid md:grid-cols-3 gap-8 mb-10">
        <DailyTip setPage={setPage} />
        <QuizGame />
        <PersonalProgress />
      </div>
      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <LeaderboardWidget />
        <ChatBotWidget />
      </div>
      <button className="mt-8 text-blue-700 underline" onClick={() => setPage("Parent Dashboard")}>
        Go to Parent Dashboard
      </button>
      {showGoalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg w-96">
            <h3 className="font-bold mb-4 text-indigo-700">Set Your Daily Goal</h3>
            <input
              type="text"
              value={customGoal}
              onChange={e => setCustomGoal(e.target.value)}
              placeholder="e.g. 8 glasses / 4 veggies"
              className="w-full p-2 border rounded mb-3"
            />
            <button
              className="bg-blue-500 text-white px-5 py-2 rounded"
              onClick={() => {
                setGoalSet(customGoal);
                setCustomGoal('');
                setShowGoalModal(false);
                setShowToast(true);
                setTimeout(() => setShowToast(false), 1500);
              }}
            >Save Goal</button>
            <button
              className="ml-3 underline text-sm"
              onClick={() => setShowGoalModal(false)}
            >Cancel</button>
          </div>
        </div>
      )}
      {showToast && (
        <div className="fixed bottom-10 right-10 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg text-lg animate-bounce z-50">
          🎉 Goal Saved!
        </div>
      )}
    </section>
  );
}
