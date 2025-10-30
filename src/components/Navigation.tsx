type PageSetter = { page: string; setPage: (p: string) => void };

const navItems = [
  { name: "Challenges", color: "green" },
  { name: "Nutrition Lab", color: "yellow" },
  { name: "Parent Dashboard", color: "blue" },
  { name: "Stories", color: "purple" },
  { name: "Voice Coach", color: "pink" },
  { name: "Dream Meals", color: "yellow" },
  { name: "Dashboard", color: "blue" },
  { name: "Games", color: "red" },
  { name: "Leaderboard", color: "indigo" },
];

// Map color names to Tailwind class strings (500/300)
const colorClass: Record<string, { active: string; inactive: string }> = {
  green: { active: "bg-green-500 text-white", inactive: "bg-green-300 text-gray-900" },
  yellow: { active: "bg-yellow-500 text-white", inactive: "bg-yellow-300 text-gray-900" },
  blue: { active: "bg-blue-500 text-white", inactive: "bg-blue-300 text-gray-900" },
  purple: { active: "bg-purple-500 text-white", inactive: "bg-purple-300 text-gray-900" },
  pink: { active: "bg-pink-500 text-white", inactive: "bg-pink-300 text-gray-900" },
  red: { active: "bg-red-500 text-white", inactive: "bg-red-300 text-gray-900" },
  indigo: { active: "bg-indigo-500 text-white", inactive: "bg-indigo-300 text-gray-900" },
};

export default function Navigation({ page, setPage }: PageSetter) {
  return (
    <nav className="space-x-2 flex flex-wrap mb-8 justify-center">
      {navItems.map((item) => {
        const classes = colorClass[item.color] || colorClass.blue;
        return (
          <button
            key={item.name}
            onClick={() => setPage(item.name)}
            className={`px-4 py-2 rounded shadow transition hover:scale-105 font-semibold ${
              page === item.name ? classes.active : classes.inactive
            }`}
          >
            {item.name}
          </button>
        );
      })}
    </nav>
  );
}
