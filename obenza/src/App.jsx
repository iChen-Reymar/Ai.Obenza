import React from 'react'
import { useState } from 'react';
import { askAi } from './Lib/ai';

export default function App() {
  const [promt, setPromt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = async (e) => {
    setPromt(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const response = await askAi(promt);
    setResponse(response);
    setPromt('');
    setIsLoading(false);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
      <div className="flex flex-col gap-6 items-center bg-neutral-800/80 p-10 rounded-2xl shadow-2xl w-full max-w-md">
      <h1 className="text-3xl font-extrabold tracking-tight text-cyan-400 drop-shadow-lg mb-2">A.I Assistance</h1>
        <div className="w-full flex flex-col gap-2">
          <div className={`rounded-2xl px-5 py-4 min-h-[64px] bg-neutral-700/80 text-lg text-white shadow-inner transition-all border border-neutral-600`}>
            {response === '' ? <span className="text-neutral-400 italic">Ask something....</span> : response}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="flex w-full gap-2">
          <input
           className="flex-1 rounded-lg px-4 py-2 bg-slate-900 border border-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white text-base placeholder:text-cyan-500 shadow-sm"
            value={promt}
            onChange={handleInputChange}
            placeholder="Type your question..."
            disabled={isLoading}
            autoFocus
          />
          <button
            type="submit"
           className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-base font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition"
            disabled={isLoading || !promt.trim()}
          >
            {isLoading ? (
              <span className="animate-pulse">...</span>
            ) : (
              "Send"
            )}
          </button>
        </form>
      </div>
      <footer>
        <div className="flex justify-center gap-6 mt-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Online</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>AI Powered</span>
          </div>
        </div></footer>
    </div>
  );
}