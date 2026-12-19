'use client';

import React, { useState } from 'react';
import { RescueRecipe } from '../types';
import { Clock, Utensils, DollarSign, Check, ChevronDown, ChevronUp, Flame, ShieldCheck, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface RecipeCardProps {
  recipe: RescueRecipe;
  onSelectForTimer: (recipe: RescueRecipe) => void;
  isTimerActive: boolean;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onSelectForTimer,
  isTimerActive,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (stepNumber: number) => {
    soundManager.playTick();
    setCompletedSteps((prev) =>
      prev.includes(stepNumber) ? prev.filter((s) => s !== stepNumber) : [...prev, stepNumber]
    );
  };

  return (
    <div className="rounded-2xl border border-graveyard-700 bg-graveyard-900/80 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-slime-500/50 hover:shadow-xl shadow-lg group">
      {/* Recipe Header Banner */}
      <div className="p-5 sm:p-6 border-b border-graveyard-800">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 flex-1 min-w-[240px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slime-500/20 text-slime-400 border border-slime-500/40">
                <Clock className="w-3 h-3" />
                {recipe.readyInMinutes} Min Rescue
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-graveyard-800 text-slate-300 border border-graveyard-700">
                <Utensils className="w-3 h-3" />
                {recipe.panCount === 0 ? 'No-Cook / Blender' : `${recipe.panCount}-Pan Only`}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                <DollarSign className="w-3 h-3" />
                Saves ${recipe.doorDashSavings.toFixed(2)}
              </span>
              {recipe.source === 'spoonacular' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-500/40">
                  Spoonacular Live
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white font-display leading-tight group-hover:text-slime-300 transition-colors">
              {recipe.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 italic">
              &quot;{recipe.memeSubtitle}&quot;
            </p>
          </div>

          {/* Action to Start Timer */}
          <button
            type="button"
            onClick={() => onSelectForTimer(recipe)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md ${
              isTimerActive
                ? 'bg-amber-500 text-graveyard-950 shadow-amber-500/20'
                : 'bg-slime-500 hover:bg-slime-400 text-graveyard-950 slime-glow hover:scale-[1.02]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{isTimerActive ? 'Active in Timer' : 'Cook with 10-Min Timer'}</span>
          </button>
        </div>

        {/* Matched Ingredients Chips */}
        <div className="mt-4 pt-3 border-t border-graveyard-800/80 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Rescuing:</span>
          {recipe.ingredientsMatched.map((ing, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slime-950 text-slime-300 border border-slime-500/30 capitalize"
            >
              ✓ {ing}
            </span>
          ))}

          {recipe.missedIngredients.length > 0 && (
            <>
              <span className="text-xs text-slate-500 ml-2">Pantry Staples Needed:</span>
              {recipe.missedIngredients.slice(0, 3).map((ing, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-graveyard-800 text-slate-400 border border-graveyard-700 capitalize"
                >
                  + {ing}
                </span>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Accordion Toggle for Steps */}
      <div className="bg-graveyard-950/40 px-5 sm:px-6 py-2.5 border-b border-graveyard-800 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Step-by-Step Instructions ({completedSteps.length}/{recipe.instructions.length} completed)
        </span>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
        >
          <span>{isExpanded ? 'Collapse Steps' : 'View Steps'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Step Instructions Checklist */}
      {isExpanded && (
        <div className="p-5 sm:p-6 space-y-3.5">
          {recipe.instructions.map((step) => {
            const isDone = completedSteps.includes(step.number);

            return (
              <div
                key={step.number}
                onClick={() => toggleStep(step.number)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  isDone
                    ? 'bg-slime-950/30 border-slime-500/30 opacity-70'
                    : 'bg-graveyard-850/60 border-graveyard-700/80 hover:border-graveyard-600'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold transition-colors ${
                    isDone
                      ? 'bg-slime-500 text-graveyard-950'
                      : 'bg-graveyard-750 border border-graveyard-600 text-slate-300'
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.number}
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm leading-relaxed transition-all ${
                      isDone ? 'line-through text-slate-400' : 'text-slate-200'
                    }`}
                  >
                    {step.step}
                  </p>

                  {step.urgencyTip && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300/90 font-medium">
                      <Flame className="w-3 h-3 text-amber-400 flex-shrink-0" />
                      <span>{step.urgencyTip}</span>
                    </div>
                  )}
                </div>

                {step.durationMinutes && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-graveyard-900 border border-graveyard-800 text-slate-400 flex-shrink-0">
                    ~{step.durationMinutes}m
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
