'use client';

import React, { useState } from 'react';
import { PRESET_DYING_INGREDIENTS } from '../data/dyingIngredients';
import { DyingIngredient } from '../types';
import { Plus, X, Shuffle, Trash2, CheckCircle2, Utensils, RefreshCw, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface GraveyardSelectorProps {
  selectedIngredients: string[];
  onToggleIngredient: (name: string) => void;
  onAddCustomIngredient: (name: string) => void;
  onRemoveIngredient: (name: string) => void;
  onClearAll: () => void;
  onShowRecipes: () => void;
  isLoading?: boolean;
}

export const GraveyardSelector: React.FC<GraveyardSelectorProps> = ({
  selectedIngredients,
  onToggleIngredient,
  onAddCustomIngredient,
  onRemoveIngredient,
  onClearAll,
  onShowRecipes,
  isLoading = false,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    onAddCustomIngredient(customInput.trim());
    setCustomInput('');
    soundManager.playTick();
  };

  const handleRandomize = () => {
    soundManager.playTick();
    onClearAll();
    const shuffled = [...PRESET_DYING_INGREDIENTS].sort(() => 0.5 - Math.random());
    const picked = shuffled.slice(0, 3);
    picked.forEach((item) => onToggleIngredient(item.name));
  };

  const categories = [
    { id: 'all', label: 'All Expiring Produce' },
    { id: 'leafy', label: '🥬 Leafy Slime' },
    { id: 'vegetable', label: '🥕 Rubber Veggies' },
    { id: 'allium', label: '🧅 Sprouting Alliums' },
    { id: 'dairy', label: '🧀 Mystery Dairy' },
    { id: 'carb', label: '🍞 Concrete Carbs' },
  ];

  const filteredPresets = PRESET_DYING_INGREDIENTS.filter((item) => {
    if (filterCategory === 'all') return true;
    return item.category === filterCategory;
  });

  return (
    <div className="space-y-4">
      {/* Selection Status & Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-graveyard-900/60 p-4 rounded-xl border border-graveyard-800 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <span>Select Your 3 Dying Ingredients</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slime-500/20 text-slime-300 border border-slime-500/30">
                {selectedIngredients.length} Selected
              </span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            What is currently on death row in your refrigerator crisper drawer?
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRandomize}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-graveyard-800 hover:bg-graveyard-700 border border-graveyard-700 text-xs text-amber-300 font-medium transition-all"
            title="Pick 3 random expiring ingredients"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Randomize My Sad Fridge</span>
          </button>

          {selectedIngredients.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-graveyard-800 hover:bg-red-950/40 border border-graveyard-700 hover:border-red-500/40 text-xs text-slate-400 hover:text-red-300 font-medium transition-all"
              title="Clear all selections"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Selected Ingredients Chips Preview */}
      {selectedIngredients.length > 0 && (
        <div className="p-3.5 rounded-xl bg-graveyard-900 border border-slime-500/30 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 mr-1">
            Current Crime Scene:
          </span>
          {selectedIngredients.map((ing) => (
            <span
              key={ing}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slime-950 border border-slime-500/40 text-slime-300 text-xs font-medium animate-in fade-in zoom-in-95 duration-150"
            >
              <span>{ing}</span>
              <button
                type="button"
                onClick={() => onRemoveIngredient(ing)}
                className="hover:text-red-400 transition-colors p-0.5"
                title={`Remove ${ing}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {selectedIngredients.length < 3 && (
            <span className="text-xs text-amber-400/80 italic ml-1">
              (Select {3 - selectedIngredients.length} more to hit the classic trio!)
            </span>
          )}
        </div>
      )}

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id)}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              filterCategory === cat.id
                ? 'bg-slime-500/20 text-slime-300 border border-slime-500/40 font-semibold'
                : 'bg-graveyard-900/60 text-slate-400 border border-graveyard-800 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Preset Dying Produce Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {filteredPresets.map((item) => {
          const isSelected = selectedIngredients.some(
            (s) => s.toLowerCase() === item.name.toLowerCase()
          );

          return (
            <div
              key={item.id}
              onClick={() => {
                soundManager.playTick();
                onToggleIngredient(item.name);
              }}
              className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 text-left group ${
                isSelected
                  ? 'bg-slime-950/80 border-slime-500 shadow-md slime-glow'
                  : 'bg-graveyard-900/70 border-graveyard-800 hover:border-graveyard-700 hover:bg-graveyard-850'
              }`}
            >
              <div className="text-2xl p-1.5 rounded-lg bg-graveyard-950/80 border border-graveyard-800 group-hover:scale-110 transition-transform flex-shrink-0">
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-sm font-semibold text-white truncate">
                    {item.name}
                  </h4>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-slime-400 flex-shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-slate-400 leading-tight mt-1 line-clamp-2">
                  {item.memeDescription}
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <span
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                      item.puddleRisk === 'catastrophic'
                        ? 'bg-emerald-950 text-slime-400 border border-slime-500/30'
                        : item.puddleRisk === 'moderate'
                        ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                        : 'bg-slate-900 text-slate-400 border border-slate-700'
                    }`}
                  >
                    Risk: {item.puddleRisk}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Dying Ingredient Input Form */}
      <form onSubmit={handleAddCustom} className="flex gap-2 pt-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Type any other expiring fridge survivor (e.g. 'half a bell pepper', 'mystery yogurt')..."
          className="flex-1 bg-graveyard-900/80 border border-graveyard-700 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-slime-500 transition-colors"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slime-600 hover:bg-slime-500 text-graveyard-950 font-bold text-xs sm:text-sm transition-all shadow-md hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Survivor</span>
        </button>
      </form>

      {/* Show Recipes Action Bar */}
      <div className="pt-2">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-graveyard-900 via-graveyard-850 to-emerald-950/40 border border-slime-500/40 shadow-xl backdrop-blur-md">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>Selected Ingredients</span>
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  selectedIngredients.length > 0
                    ? 'bg-slime-500 text-graveyard-950 shadow-sm'
                    : 'bg-graveyard-800 text-slate-400'
                }`}
              >
                {selectedIngredients.length} chosen
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {selectedIngredients.length === 0
                ? '👆 Choose dying ingredients above, then click Show Recipes'
                : `Ready to rescue: ${selectedIngredients.join(', ')}`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playTick();
              onShowRecipes();
            }}
            disabled={selectedIngredients.length === 0 || isLoading}
            className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-black text-sm transition-all shadow-lg ${
              selectedIngredients.length === 0
                ? 'bg-graveyard-800 text-slate-500 border border-graveyard-700 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-slime-500 to-emerald-400 hover:from-slime-400 hover:to-emerald-300 text-graveyard-950 slime-glow hover:scale-[1.03] cursor-pointer'
            }`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-graveyard-950" />
                <span>Finding Recipes...</span>
              </>
            ) : (
              <>
                <Utensils className="w-4 h-4" />
                <span>Show Recipes</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
