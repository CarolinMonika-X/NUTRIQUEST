import { useState, useEffect } from "react";
type PageSetter = { setPage: (p: string) => void };

type Story = {
  title: string;
  text: string;
  img: string;
};

const exampleStories: Story[] = [
  { title: "A Healthy Start", text: "A kid chose carrots over chips...", img: "🥕" },
  { title: "Super Snack", text: "Choosing apple slices boosted energy!", img: "🍏" },
  { title: "Hydration Win", text: "Remember: water keeps you strong and smart.", img: "💧" },
];

export default function Stories({ setPage }: PageSetter) {
  const [step, setStep] = useState(0);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState<string[]>(() => {
    const saved = localStorage.getItem('bookmarkedStories');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('bookmarkedStories', JSON.stringify(bookmarked));
  }, [bookmarked]);

  // Like/Bookmark logic
  function like() {
    setLiked(true);
  }
  function bookmark() {
    const title = exampleStories[step].title;
    setBookmarked(bm => bm.includes(title) ? bm : [...bm, title]);
  }
  function nextStory() {
    setStep(prev => (prev + 1) % exampleStories.length);
    setLiked(false);
  }

  const story = exampleStories[step];

  return (
    <section className="mt-4">
      <h2 className="text-2xl font-bold mb-6">Stories</h2>
      <div className="bg-purple-100 p-8 rounded-2xl shadow-md max-w-xl mx-auto">
        <div className="text-3xl text-center mb-2">{story.img}</div>
        <h3 className="font-bold mb-2">{story.title}</h3>
        <p>{story.text}</p>
        <div className="mt-4 flex gap-2">
          <button
            className={`px-3 py-1 rounded ${liked ? "bg-green-400 text-white" : "bg-purple-300"}`}
            onClick={like}
            disabled={liked}
          >
            {liked ? "Liked! 👍" : "Like"}
          </button>
          <button className="px-3 py-1 rounded bg-purple-300" onClick={bookmark}>
            {bookmarked.includes(story.title) ? "Bookmarked!" : "Bookmark"}
          </button>
        </div>
        <button
          className="bg-purple-500 text-white px-5 py-2 rounded hover:bg-purple-700 transition mt-4"
          onClick={nextStory}
        >
          Next
        </button>
        <button className="ml-4 text-purple-700 underline" onClick={() => setPage("Voice Coach")}>
          Try Voice Coach
        </button>
        {bookmarked.length > 0 && (
          <div className="mt-4 text-xs text-purple-900">
            Bookmarked stories: {bookmarked.join(', ')}
          </div>
        )}
      </div>
    </section>
  );
}
