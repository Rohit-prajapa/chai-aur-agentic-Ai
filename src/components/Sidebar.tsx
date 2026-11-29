import React from 'react';
import { ActiveTab } from '../types';
import { LayoutDashboard, MessageSquareText, Database } from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'playground' as ActiveTab, label: 'AI Playground', icon: MessageSquareText },
    { id: 'memories' as ActiveTab, label: 'Memory Store', icon: Database },
  ];

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-900/40 p-4 flex flex-col gap-2 min-h-[calc(100vh-4rem)]">
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">
        Navigation
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Icon className={`h-5 w-5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
            <span>{item.label}</span>
          </button>
        );
      })}

      <div className="mt-auto p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400">
        <p className="font-medium text-slate-300 mb-1">Phase 1 Status</p>
        <p className="text-slate-500">Authentication active, InsForge SDK connected.</p>
      </div>
    </aside>
  );
};
