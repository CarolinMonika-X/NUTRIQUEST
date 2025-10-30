import { useState } from 'react';
import axios from 'axios';

export default function ChatBotWidget() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<{ role: string, content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!message.trim()) return;
    setChat([...chat, { role: 'user', content: message }]);
    setLoading(true);

    try {
      // Use your local Node.js AI proxy!
     const apiUrl = 'http://localhost:3001/api/chat';

      const response = await axios.post(apiUrl, {
        question: message
      });
      setChat((c) => [...c, { role: 'bot', content: response.data.answer || 'No answer.' }]);
    } catch (err) {
      setChat((c) => [...c, { role: 'bot', content: 'Sorry, I could not answer that. Try again!' }]);
    } finally {
      setMessage('');
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-md mx-auto my-8 flex flex-col">
      <h3 className="font-bold text-lg mb-3">NutriQuest ChatBot</h3>
      <div className="flex-1 mb-4 overflow-y-auto" style={{ maxHeight: 200 }}>
        {chat.map((msg, i) => (
          <div key={i} className={`mb-2 text-left ${msg.role === 'bot' ? 'text-blue-700' : 'text-gray-800'}`}>
            <b>{msg.role === 'bot' ? 'NutriBot' : 'You'}:</b> {msg.content}
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          type="text"
          value={message}
          placeholder="Ask any question..."
          onChange={e => setMessage(e.target.value)}
          className="px-2 py-1 border rounded w-full mr-2"
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          disabled={loading}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 py-1 rounded"
          disabled={loading}
        >Send</button>
      </div>
    </div>
  );
}
