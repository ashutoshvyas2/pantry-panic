export type DecayLevel = 1 | 2 | 3; // 1: Limp, 2: Suspicious, 3: Biohazard / Green Puddle

export interface DyingIngredient {
  id: string;
  name: string;
  emoji: string;
  category: 'leafy' | 'vegetable' | 'dairy' | 'protein' | 'fruit' | 'carb' | 'allium';
  memeDescription: string;
  decayLevel: DecayLevel;
  puddleRisk: 'low' | 'moderate' | 'catastrophic';
}

export interface RecipeStep {
  number: number;
  step: string;
  durationMinutes?: number;
  urgencyTip?: string;
}

export interface RescueRecipe {
  id: string | number;
  title: string;
  memeSubtitle: string;
  image?: string;
  readyInMinutes: number;
  servings: number;
  difficulty: 'Brainless' | 'Panic-Mode Easy' | '1-Pan Wonder';
  doorDashSavings: number; // e.g. 26.50
  panCount: number; // e.g. 1
  ingredientsMatched: string[];
  missedIngredients: string[];
  instructions: RecipeStep[];
  biohazardRescueScore: number; // 0-100%
  tags: string[];
  source: 'offline-emergency' | 'spoonacular';
}
