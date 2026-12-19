'use client';

import React from 'react';
import { Skull, Sparkles, KeyRound, DollarSign } from 'lucide-react';

interface HeaderProps {
  onOpenSettings: () => void;
  totalSavings: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSettings, totalSavings }) => {
  return (
    <header className="border-b border-graveyard-800/80 bg-graveyard-900/80 backdrop-blur-md sticky top-0 z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-slime-500/20 to-emerald-950 border border-slime-500/40 shadow-inner group cursor-pointer">
            <span className="text-2xl group-hover:scale-110 transition-transform">🥦</span>
            <span className="absolute -bottom-1 -right-1 text-xs">🪦</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5 font-display">
                Pantry<span className="text-slime-400">Panic</span>
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-slime-950 text-slime-400 border border-slime-500/30">
                Leftover Graveyard
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              10-minute rescue recipes before your produce turns into a biohazard
            </p>
          </div>
        </div>

        {/* Action Controls & Savings Pill */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live DoorDash Defeated Badge (only shown when savings earned) */}
          {totalSavings > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-sm animate-in fade-in">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>Saved: <strong className="text-emerald-300 font-mono text-sm">${totalSavings.toFixed(2)}</strong></span>
            </div>
          )}

          {/* Spoonacular API Settings */}
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-graveyard-850 hover:bg-graveyard-800 border border-graveyard-700 text-slate-300 text-xs sm:text-sm font-medium transition-all"
            title="Configure Spoonacular Recipe API Key"
          >
            <KeyRound className="w-4 h-4 text-slate-400" />
            <span className="hidden md:inline">API</span>
          </button>
        </div>
      </div>
    </header>
  );
};
