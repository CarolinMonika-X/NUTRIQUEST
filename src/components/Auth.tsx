import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useApp } from "../contexts/AppContext";

const defaultAvatars = ["🦁", "🐼", "🐧", "🦊", "🐸", "🐯"];

function Auth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState(defaultAvatars[0]);
  const [isSignUp, setIsSignUp] = useState(false);

  const { setUser, setCurrentView } = useApp();

  async function handleAuth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        if (!username) throw new Error("Please enter a username.");
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert("Check your email for the confirmation link!");
        // You can optionally save 'username' and 'avatar' to a user profile table here!
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data?.user) {
          const user = {
            id: data.user.id,
            username: data.user.user_metadata?.username || email.split('@')[0],
            role: "student" as const,
            points: 100,
            level: 1,
            avatarUrl: data.user.user_metadata?.avatar || avatar, // fallback if metadata missing
          };
          setUser(user);
          setCurrentView('dashboard');
        }
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">🎯 NutriQuest</h1>
          <p className="text-gray-600">{isSignUp ? "Create Your Nutrition Quest Profile" : "Welcome Back to Voice-First Nutrition Gaming!"}</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {isSignUp && (
            <>
              <label className="block font-medium">
                Username
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mt-1"
                  placeholder="Choose a username"
                  aria-label="Username"
                />
              </label>
              <label className="block font-medium">
                Choose an Avatar
                <div className="flex gap-2 mt-2 mb-2">
                  {defaultAvatars.map(icon => (
                    <button
                      type="button"
                      key={icon}
                      className={`text-2xl px-3 py-1 rounded ${
                        avatar === icon ? "bg-indigo-300" : "bg-gray-200"
                      }`}
                      onClick={() => setAvatar(icon)}
                      aria-label={`Choose ${icon}`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </label>
            </>
          )}
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="your@email.com"
            aria-label="Email address"
          />
          <input
            type="password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="••••••••"
            aria-label="Password"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
          >
            {loading ? "Loading..." : (isSignUp ? "Sign Up" : "Sign In")}
          </button>
        </form>
        <div className="mt-4 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-indigo-600 hover:text-indigo-500 text-sm"
          >
            {isSignUp
              ? "Already have an account? Sign In"
              : "Don't have an account? Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;
