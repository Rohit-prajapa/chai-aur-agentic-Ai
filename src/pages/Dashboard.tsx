import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Brain, Database, MessageSquareText, Shield, Zap } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Active Memory Store', value: '0 items', icon: Database, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { label: 'Short-term Conversations', value: '0 threads', icon: MessageSquareText, color: 'text-violet-400', bg: 'bg-violet-500/10' },
    { label: 'Vector Embeddings', value: '0 vectors', icon: Zap, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-slate-400">
          Welcome back, <span className="text-indigo-400 font-medium">{user?.email}</span>. Your Agentic Memory Engine is initialized and ready.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-400">{stat.label}</span>
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-2">Phase 1: Foundation established</div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl backdrop-blur-sm shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">System Architecture & Phase 1 Status</h2>
            <p className="text-xs text-slate-400">InsForge PostgreSQL backend & TypeScript frontend</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Authentication & Session Management
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Fully authenticated user session using InsForge SDK (`insforge.auth`). Row Level Security (RLS) policies secure user data.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              Upcoming Phases (Memory & AI)
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Ready for implementing short-term conversation threads, long-term episodic/factual memories, pgvector embeddings, and AI playground.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
