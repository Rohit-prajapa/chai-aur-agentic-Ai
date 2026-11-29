import React from 'react';
import { MessageSquareText, Sparkles } from 'lucide-react';

export const Playground: React.FC = () => {
  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">AI Playground</h1>
        <p className="text-slate-400">
          Chat with multi-model LLMs backed by your personal memory store.
        </p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 p-12 rounded-2xl backdrop-blur-sm shadow-xl flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
          <Sparkles className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Playground Coming in Next Phase</h2>
        <p className="text-sm text-slate-400 max-w-md mb-6">
          The AI Playground with InsForge Model Gateway, short-term conversation memory, and automatic memory extraction will be implemented here.
        </p>
        <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-indigo-300 font-medium">
          Phase 1 Foundation Complete
        </div>
      </div>
    </div>
  );
};
