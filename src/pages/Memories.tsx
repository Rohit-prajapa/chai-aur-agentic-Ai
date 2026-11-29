import React from 'react';
import { Database, Search } from 'lucide-react';

export const Memories: React.FC = () => {
  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Memory Store</h1>
        <p className="text-slate-400">
          Manage long-term factual and episodic memories with vector semantic search.
        </p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 p-12 rounded-2xl backdrop-blur-sm shadow-xl flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
          <Database className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Memory Sidebar & Store Coming Soon</h2>
        <p className="text-sm text-slate-400 max-w-md mb-6">
          Long-term memory management, pgvector similarity search, and automatic memory inspection will be available here.
        </p>
        <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-indigo-300 font-medium">
          Phase 1 Foundation Complete
        </div>
      </div>
    </div>
  );
};
