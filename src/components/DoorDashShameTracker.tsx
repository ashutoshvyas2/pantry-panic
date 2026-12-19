'use client';

import React from 'react';
import { DollarSign, Trash2, HeartHandshake, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';

interface DoorDashShameTrackerProps {
  rescuedCount: number;
  totalSaved: number;
  potentialSavings?: number;
}

export const DoorDashShameTracker: React.FC<DoorDashShameTrackerProps> = ({
  rescuedCount,
  totalSaved,
  potentialSavings = 28.50,
}) => {
  // Estimated metrics
  const effectiveCount = Math.max(1, rescuedCount);
  const deliveryFeesSaved = ((rescuedCount > 0 ? rescuedCount : 1) * 4.99).toFixed(2);
  const serviceFeesSaved = ((rescuedCount > 0 ? rescuedCount : 1) * 3.75).toFixed(2);
  const driverTipsSaved = ((rescuedCount > 0 ? rescuedCount : 1) * 5.50).toFixed(2);
  const foodSavedGrams = (rescuedCount > 0 ? rescuedCount : 1) * 450; // ~450g per fridge cleanup

  return (
    <div className="bg-gradient-to-br from-graveyard-900 via-graveyard-850 to-emerald-950/40 border border-emerald-500/30 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-graveyard-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🛵🚫</span>
            <h3 className="text-lg font-bold text-white font-display">
              The DoorDash Shame & Savings Tracker
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time financial & emotional reparations for closing the fridge and cooking
          </p>
        </div>

        <div className="text-left sm:text-right bg-graveyard-950/80 px-4 py-2.5 rounded-xl border border-emerald-500/40">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            {totalSaved > 0 ? 'Total Wealth Preserved' : 'Estimated Meal Savings'}
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono">
            ${(totalSaved > 0 ? totalSaved : potentialSavings).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Stats Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        <div className="bg-graveyard-950/60 p-3 rounded-xl border border-graveyard-800">
          <span className="text-[11px] text-slate-400 block font-medium">Fridge Rescues</span>
          <span className="text-xl font-bold text-white mt-1 block">
            {rescuedCount} meal{rescuedCount === 1 ? '' : 's'}
          </span>
          <span className="text-[10px] text-slime-400 mt-0.5 block">0 Biohazard incidents</span>
        </div>

        <div className="bg-graveyard-950/60 p-3 rounded-xl border border-graveyard-800">
          <span className="text-[11px] text-slate-400 block font-medium">Delivery Fees Defeated</span>
          <span className="text-xl font-bold text-amber-300 font-mono mt-1 block">
            ${deliveryFeesSaved}
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">+$3.75 service fees</span>
        </div>

        <div className="bg-graveyard-950/60 p-3 rounded-xl border border-graveyard-800">
          <span className="text-[11px] text-slate-400 block font-medium">Landfill Diverted</span>
          <span className="text-xl font-bold text-teal-300 mt-1 block">
            {(foodSavedGrams / 1000).toFixed(1)} kg
          </span>
          <span className="text-[10px] text-teal-400/80 mt-0.5 block">Of green puddle slime</span>
        </div>

        <div className="bg-graveyard-950/60 p-3 rounded-xl border border-graveyard-800">
          <span className="text-[11px] text-slate-400 block font-medium">Guilt Rating</span>
          <span className="text-xl font-bold text-emerald-400 mt-1 block">
            0% Clean
          </span>
          <span className="text-[10px] text-emerald-300/80 mt-0.5 block">Dignity intact</span>
        </div>
      </div>

      {/* Motivational DoorDash Roast Banner */}
      <div className="mt-4 p-3 rounded-xl bg-graveyard-950/90 border border-graveyard-700/80 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-xs text-slate-300">
          <strong className="text-white font-semibold">The Cold Truth:</strong>{' '}
          A 10-minute scramble saves you $25, avoids a 45-minute wait for cold fries, and stops you from feeling like a criminal when taking out the trash.
        </div>
      </div>
    </div>
  );
};
