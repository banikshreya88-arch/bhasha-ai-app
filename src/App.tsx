import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Sparkles, Mic } from 'lucide-react';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Nomoskar! Ami BHASHA AI. Ki help korte pari?' }
  ]);
  const [loading, setLoading] = useState(false);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  const sendMessage = async () => {
    if (!prompt.trim() || loading) return;
    const userText = prompt.trim();
    setPrompt('');
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY missing in GitHub Secrets.');
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userText
      });
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: response.text || 'No response received.' }
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: `Error: ${err?.message || 'Failed to connect'}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100">
      <header className="flex items-center gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800">
        <Sparkles className="w-6 h-6 text-indigo-400" />
        <h1 className="text-lg font-bold tracking-wide">BHASHA AI</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
              m.role === 'user'
                ? 'ml-auto bg-indigo-600 text-white'
                : 'mr-auto bg-slate-800 text-slate-100'
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="mr-auto bg-slate-800 text-slate-400 rounded-2xl px-4 py-2 text-sm">
            Thinking...
          </div>
        )}
      </main>

      <footer className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <button
          type="button"
          className="p-2.5 rounded-full bg-slate-800 text-slate-300"
          title="Voice input"
        >
          <Mic className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask BHASHA AI..."
          className="flex-1 bg-slate-800 rounded-full px-4 py-2.5 text-sm text-white outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="button"
          onClick={sendMessage}
          disabled={loading}
          className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white"
        >
          <Send className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
}
