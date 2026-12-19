'use client';

import React from 'react';
import { AlertTriangle, Biohazard, Flame, ShieldAlert, Sparkles } from 'lucide-react';
import { DecayLevel } from '../types';

interface BiohazardMeterProps {
  level: DecayLevel;
  onLevelChange: (level: DecayLevel) => void;
  selectedCount: number;
}

export const BiohazardMeter: React.FC<BiohazardMeterProps> = ({
  level,
  onLevelChange,
  selectedCount,
}) => {
  const getLevelConfig = () => {
    switch (level) {
      case 1:
        return {
          title: 'Condition: Limp & Melancholy',
          badge: 'Level 1: Sad Produce',
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
          description: 'Slightly bendy carrots and stale bread. Salvageable with minimal culinary courage.',
          icon: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
          progress: 33,
        };
      case 2:
        return {
          title: 'Condition: Highly Questionable',
          badge: 'Level 2: Suspicious Softness',
          color: 'text-amber-400',
          bgColor: 'bg-amber-500/10',
          borderColor: 'border-amber-500/40',
          description: 'Wrinkled skin, sprouted onions, crusty cheese edges. DoorDash Temptation is rising!',
          icon: <Flame className="w-5 h-5 text-amber-400" />,
          progress: 66,
        };
      case 3:
      default:
        return {
          title: 'Condition: ☣️ SENTIENT GREEN PUDDLE ALERT',
          badge: 'Level 3: Crisper Catastrophe',
          color: 'text-emerald-400',
          bgColor: 'bg-emerald-950/70',
          borderColor: 'border-slime-500/60',
          description: 'Spinach has surrendered solid form and is now a bioluminescent liquid swamp. RESCUE IMMEDIATELY.',
          icon: <Biohazard className="w-5 h-5 text-slime-400 animate-pulse-fast" />,
          progress: 100,
        };
    }
  };

  const config = getLevelConfig();

  return (
    <div className={`rounded-xl border ${config.borderColor} ${config.bgColor} p-4 sm:p-5 backdrop-blur-sm transition-all shadow-lg`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-graveyard-900 border border-graveyard-700">
            {config.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Fridge Decay Gauge
              </span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${config.bgColor} ${config.color} border ${config.borderColor}`}>
                {config.badge}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
              {config.title}
            </h3>
          </div>
        </div>

        {/* Level Selector Buttons */}
        <div className="flex items-center gap-1.5 bg-graveyard-900/90 p-1 rounded-lg border border-graveyard-700 w-full sm:w-auto justify-between sm:justify-start">
          <button
            type="button"
            onClick={() => onLevelChange(1)}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              level === 1
                ? 'bg-yellow-500 text-graveyard-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Limp
          </button>
          <button
            type="button"
            onClick={() => onLevelChange(2)}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              level === 2
                ? 'bg-amber-500 text-graveyard-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Questionable
          </button>
          <button
            type="button"
            onClick={() => onLevelChange(3)}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              level === 3
                ? 'bg-slime-500 text-graveyard-950 font-bold shadow slime-glow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Green Puddle ☣️
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-graveyard-900 rounded-full h-2.5 overflow-hidden border border-graveyard-800">
        <div
          className={`h-full transition-all duration-500 rounded-full ${
            level === 1
              ? 'bg-yellow-400 w-1/3'
              : level === 2
              ? 'bg-amber-500 w-2/3'
              : 'bg-gradient-to-r from-slime-500 via-emerald-400 to-slime-300 w-full animate-pulse'
          }`}
        />
      </div>

      <p className="text-xs text-slate-300 mt-2.5 flex items-center justify-between">
        <span>{config.description}</span>
        {selectedCount > 0 && (
          <span className="text-slime-400 font-medium">
            {selectedCount} item{selectedCount > 1 ? 's' : ''} in the crosshairs
          </span>
        )}
      </p>
    </div>
  );
};
