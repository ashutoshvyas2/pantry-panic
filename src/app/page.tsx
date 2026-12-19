'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { BiohazardMeter } from '../components/BiohazardMeter';
import { GraveyardSelector } from '../components/GraveyardSelector';
import { RecipeCard } from '../components/RecipeCard';
import { RescueTimer } from '../components/RescueTimer';
import { DoorDashShameTracker } from '../components/DoorDashShameTracker';
import { SettingsModal } from '../components/SettingsModal';
import { DecayLevel, RescueRecipe } from '../types';
import { searchRescueRecipes, getOfflineEmergencyMatches } from '../services/spoonacular';
import { soundManager } from '../utils/audio';
import { Sparkles, Utensils, AlertTriangle, ShieldCheck, Flame, RefreshCw, Shuffle } from 'lucide-react';

export default function Home() {
  // State: start empty so no recipes are shown until the user selects and clicks "Show Recipes"
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [decayLevel, setDecayLevel] = useState<DecayLevel>(3);
  const [recipes, setRecipes] = useState<RescueRecipe[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [recipeSeed, setRecipeSeed] = useState<number>(0);
  const [activeTimerRecipe, setActiveTimerRecipe] = useState<RescueRecipe | null>(null);
  const [rescuedCount, setRescuedCount] = useState<number>(0);
  const [totalSaved, setTotalSaved] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [apiWarning, setApiWarning] = useState<string | null>(null);
  const [isLiveFromApi, setIsLiveFromApi] = useState<boolean>(false);

  const handleSearch = async (ingredients: string[], seed = 0) => {
    if (ingredients.length === 0) {
      setRecipes([]);
      setActiveTimerRecipe(null);
      return;
    }

    setIsLoading(true);
    setApiWarning(null);
    try {
      const result = await searchRescueRecipes(ingredients, undefined, seed);
      setRecipes(result.recipes);
      setIsLiveFromApi(result.isFromApi);
      if (result.warning) {
        setApiWarning(result.warning);
      }
      if (result.recipes.length > 0) {
        setActiveTimerRecipe(result.recipes[0]);
      }
    } catch {
      const fallback = getOfflineEmergencyMatches(ingredients, seed);
      setRecipes(fallback);
      if (fallback.length > 0) {
        setActiveTimerRecipe(fallback[0]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowRecipes = () => {
    if (selectedIngredients.length === 0) return;
    setHasSearched(true);
    handleSearch(selectedIngredients, recipeSeed);
    // Smooth scroll to recipe results
    setTimeout(() => {
      const el = document.getElementById('recipes-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleRollNewRecipes = () => {
    soundManager.playTick();
    const nextSeed = recipeSeed + 1;
    setRecipeSeed(nextSeed);
    handleSearch(selectedIngredients, nextSeed);
  };

  const handleToggleIngredient = (name: string) => {
    setSelectedIngredients((prev) => {
      const exists = prev.some((i) => i.toLowerCase() === name.toLowerCase());
      if (exists) {
        return prev.filter((i) => i.toLowerCase() !== name.toLowerCase());
      } else {
        return [...prev, name];
      }
    });
  };

  const handleAddCustomIngredient = (name: string) => {
    if (!selectedIngredients.some((i) => i.toLowerCase() === name.toLowerCase())) {
      setSelectedIngredients((prev) => [...prev, name]);
    }
  };

  const handleRemoveIngredient = (name: string) => {
    setSelectedIngredients((prev) => prev.filter((i) => i.toLowerCase() !== name.toLowerCase()));
  };

  const handleClearAll = () => {
    setSelectedIngredients([]);
    setRecipes([]);
    setHasSearched(false);
    setActiveTimerRecipe(null);
  };

  const handleSelectForTimer = (recipe: RescueRecipe) => {
    soundManager.playTick();
    setActiveTimerRecipe(recipe);
  };

  const handleTimerComplete = () => {
    setRescuedCount((prev) => prev + 1);
    setTotalSaved((prev) => prev + (activeTimerRecipe ? activeTimerRecipe.doorDashSavings : 26.5));
  };

  return (
    <div className="min-h-screen flex flex-col bg-graveyard-950 text-slate-100">
      {/* Navigation Header */}
      <Header
        onOpenSettings={() => {
          soundManager.playTick();
          setIsSettingsOpen(true);
        }}
        totalSavings={totalSaved}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl bg-gradient-to-r from-graveyard-900 via-graveyard-850 to-emerald-950/60 border border-slime-500/30 p-6 sm:p-10 overflow-hidden shadow-2xl">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-slime-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-slime-500/10 text-slime-400 border border-slime-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Anti-Waste Rescue Engine • The Crisper Drawer Crisis Solved</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight">
              Before your spinach becomes a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slime-400 to-emerald-300">
                sentient green puddle
              </span>
              .
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We all know the meme: You buy fresh vegetables with high hopes of becoming healthy ➡️
              The bag of spinach turns into a green puddle at the bottom of your fridge while you order
              a $25 DoorDash burrito. <strong>PantryPanic</strong> takes your 3 dying ingredients and spits out a 10-minute rescue recipe.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-slime-400" />
                <span>Zero food waste • 10 minutes flat • 1 pan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Biohazard Decay Meter */}
        <BiohazardMeter
          level={decayLevel}
          onLevelChange={(level) => {
            soundManager.playTick();
            setDecayLevel(level);
          }}
          selectedCount={selectedIngredients.length}
        />

        {/* The Graveyard Selector */}
        <GraveyardSelector
          selectedIngredients={selectedIngredients}
          onToggleIngredient={handleToggleIngredient}
          onAddCustomIngredient={handleAddCustomIngredient}
          onRemoveIngredient={handleRemoveIngredient}
          onClearAll={handleClearAll}
          onShowRecipes={handleShowRecipes}
          isLoading={isLoading}
        />

        {/* DoorDash Savings Banner - Only shown after user clicks Show Recipes and recipes are displayed */}
        {hasSearched && recipes.length > 0 && (
          <DoorDashShameTracker
            rescuedCount={rescuedCount}
            totalSaved={totalSaved}
            potentialSavings={recipes[0]?.doorDashSavings || 28.5}
          />
        )}

        {/* API warning or live status indicator */}
        {apiWarning && (
          <div className="p-3.5 rounded-xl bg-amber-950/50 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{apiWarning}</span>
          </div>
        )}

        {/* Rescue Recipes & Active Timer Grid */}
        <div id="recipes-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start scroll-mt-24">
          {/* Left Column: Recipe Results (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-display flex items-center gap-2">
                  <span>10-Minute Rescue Recipes</span>
                  {isLoading && <RefreshCw className="w-4 h-4 text-slime-400 animate-spin" />}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {hasSearched
                    ? `${recipes.length} survival protocol${recipes.length === 1 ? '' : 's'} ready for your dying produce`
                    : 'Select dying ingredients above and click "Show Recipes"'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {hasSearched && recipes.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRollNewRecipes}
                    disabled={isLoading}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-graveyard-800 hover:bg-graveyard-700 border border-graveyard-700 hover:border-amber-500/50 text-xs font-semibold text-amber-300 hover:text-white transition-all shadow-sm active:scale-95"
                    title="Generate different rescue ideas with these same ingredients"
                  >
                    <Shuffle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Roll New Recipes</span>
                  </button>
                )}

                {isLiveFromApi && (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-500/40">
                    Powered by Spoonacular API
                  </span>
                )}
              </div>
            </div>

            {!hasSearched ? (
              <div className="p-8 sm:p-12 text-center rounded-3xl bg-graveyard-900/60 border border-graveyard-800/80 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slime-500/10 border border-slime-500/30 flex items-center justify-center text-3xl">
                  🥦
                </div>
                <div className="max-w-md mx-auto space-y-1.5">
                  <h3 className="text-lg font-bold text-white">No Recipes Shown Yet</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Select your dying fridge ingredients in the graveyard above, then click the{' '}
                    <strong className="text-slime-400">&quot;Show Recipes&quot;</strong> button to generate your 10-minute rescue plan!
                  </p>
                </div>
              </div>
            ) : recipes.length === 0 && !isLoading ? (
              <div className="p-8 sm:p-12 text-center rounded-3xl bg-graveyard-900/60 border border-graveyard-800/80 space-y-3">
                <span className="text-4xl">🔍</span>
                <h3 className="text-base font-bold text-white">No Recipes Matched</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  We couldn&apos;t match recipes for those exact items. Try selecting common staples like Spinach, Eggs, Bread, or Tomato!
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {recipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onSelectForTimer={handleSelectForTimer}
                    isTimerActive={activeTimerRecipe?.id === recipe.id}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Rescue Timer & Quick Guides (1 Col) */}
          <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
            {activeTimerRecipe ? (
              <RescueTimer
                initialMinutes={activeTimerRecipe.readyInMinutes}
                recipeTitle={activeTimerRecipe.title}
                onComplete={handleTimerComplete}
              />
            ) : (
              <div className="bg-graveyard-900 border border-graveyard-800 rounded-2xl p-6 text-center text-slate-400 text-xs">
                Select a recipe to activate the 10-minute rescue timer.
              </div>
            )}

            {/* Crisper Survival Rules Box */}
            <div className="p-5 rounded-2xl bg-graveyard-900/90 border border-graveyard-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slime-400 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>Crisper Survival Axioms</span>
              </h4>
              <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-slime-400 font-bold">•</span>
                  <span><strong>Spinach Shrinkage:</strong> 2 entire grocery bags of spinach will condense into 1 tablespoon once heated. Dump it all in.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slime-400 font-bold">•</span>
                  <span><strong>The Egg Cloak:</strong> When in doubt, beat 3 eggs and pour over everything. Frittatas forgive all sins.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slime-400 font-bold">•</span>
                  <span><strong>DoorDash Tax:</strong> Every avoided delivery order keeps $28 in your bank account and saves 400g of landfill methane.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-graveyard-800 bg-graveyard-950 py-8 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="flex items-center justify-center gap-2">
            <span>🥦 PantryPanic (&quot;Leftover Graveyard&quot;)</span>
            <span>•</span>
            <span>Anti-Waste Recipe Rescuer</span>
            <span>•</span>
            <span>React / Next.js / Tailwind CSS / Spoonacular API</span>
          </p>
          <p className="text-slate-600">
            No bags of spinach were liquefied in the making of this software.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onKeySaved={() => handleSearch(selectedIngredients)}
      />
    </div>
  );
}
