import { RescueRecipe, RecipeStep } from '../types';
import { EMERGENCY_RECIPES } from '../data/emergencyRecipes';
import { generateDynamicRescueRecipes } from './recipeGenerator';

const SPOONACULAR_BASE_URL = 'https://api.spoonacular.com';

interface SpoonacularIngredientRecipe {
  id: number;
  title: string;
  image: string;
  usedIngredientCount: number;
  missedIngredientCount: number;
  missedIngredients: { name: string }[];
  usedIngredients: { name: string }[];
}

interface SpoonacularRecipeInfo {
  readyInMinutes: number;
  servings: number;
  analyzedInstructions: {
    steps: {
      number: number;
      step: string;
    }[];
  }[];
}

export const getStoredApiKey = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('pantrypanic_spoonacular_key') || '';
};

export const setStoredApiKey = (key: string): void => {
  if (typeof window === 'undefined') return;
  if (!key.trim()) {
    localStorage.removeItem('pantrypanic_spoonacular_key');
  } else {
    localStorage.setItem('pantrypanic_spoonacular_key', key.trim());
  }
};

/**
 * Smart dynamic recipe synthesis based on the user's exact ingredients
 */
export function getOfflineEmergencyMatches(ingredients: string[], seedOffset = 0): RescueRecipe[] {
  if (!ingredients.length) {
    return [];
  }

  // Generate unique custom-tailored recipes for the exact ingredients
  const dynamicRecipes = generateDynamicRescueRecipes(ingredients, seedOffset);

  // Also check if any built-in emergency recipes matched the ingredients
  const normalizedIngredients = ingredients.map((i) => i.toLowerCase().trim());
  const scoredCurated = EMERGENCY_RECIPES.map((recipe) => {
    let matchScore = 0;
    const matched: string[] = [];

    normalizedIngredients.forEach((ing) => {
      const isMatch = recipe.ingredientsMatched.some((recipeIng) => {
        return (
          ing.includes(recipeIng) ||
          recipeIng.includes(ing) ||
          recipe.title.toLowerCase().includes(ing) ||
          recipe.memeSubtitle.toLowerCase().includes(ing)
        );
      });

      if (isMatch) {
        matchScore += 2;
        matched.push(ing);
      }
    });

    return {
      recipe,
      score: matchScore,
      matchedList: matched,
    };
  }).filter((item) => item.score > 0);

  scoredCurated.sort((a, b) => b.score - a.score);

  // Interleave dynamic and curated for variety
  const result: RescueRecipe[] = [...dynamicRecipes];
  if (scoredCurated.length > 0 && seedOffset === 0) {
    result.push({
      ...scoredCurated[0].recipe,
      ingredientsMatched: scoredCurated[0].matchedList.length > 0 ? scoredCurated[0].matchedList : scoredCurated[0].recipe.ingredientsMatched.slice(0, 3),
    });
  }

  return result;
}

/**
 * Live search via Spoonacular with automatic fallback
 */
export async function searchRescueRecipes(
  ingredients: string[],
  userApiKey?: string,
  seedOffset = 0
): Promise<{ recipes: RescueRecipe[]; isFromApi: boolean; warning?: string }> {
  const apiKey = (userApiKey || getStoredApiKey()).trim();

  if (!ingredients.length) {
    return {
      recipes: [],
      isFromApi: false,
    };
  }

  // If no API key is provided, instantly return the dynamic emergency rescue cookbook
  if (!apiKey) {
    return {
      recipes: getOfflineEmergencyMatches(ingredients, seedOffset),
      isFromApi: false,
    };
  }

  try {
    const ingredientsQuery = encodeURIComponent(ingredients.join(','));
    const offsetParam = seedOffset > 0 ? `&offset=${seedOffset * 3}` : '';
    const response = await fetch(
      `${SPOONACULAR_BASE_URL}/recipes/findByIngredients?ingredients=${ingredientsQuery}&number=3&ranking=1&ignorePantry=false${offsetParam}&apiKey=${apiKey}`
    );

    if (!response.ok) {
      if (response.status === 401 || response.status === 402) {
        return {
          recipes: getOfflineEmergencyMatches(ingredients, seedOffset),
          isFromApi: false,
          warning: 'Spoonacular API key invalid or quota exceeded. Showing offline emergency rescue recipes!',
        };
      }
      throw new Error(`Spoonacular API error: ${response.statusText}`);
    }

    const items: SpoonacularIngredientRecipe[] = await response.json();

    if (!items || items.length === 0) {
      return {
        recipes: getOfflineEmergencyMatches(ingredients, seedOffset),
        isFromApi: false,
        warning: 'No more Spoonacular matches found for those ingredients. Showing generated rescue recipes!',
      };
    }

    // Fetch details/instructions for each recipe
    const detailedRecipes: RescueRecipe[] = await Promise.all(
      items.map(async (item) => {
        try {
          const infoRes = await fetch(
            `${SPOONACULAR_BASE_URL}/recipes/${item.id}/information?includeNutrition=false&apiKey=${apiKey}`
          );

          let instructions: RecipeStep[] = [];
          let readyTime = 10;
          let servings = 2;

          if (infoRes.ok) {
            const info: SpoonacularRecipeInfo = await infoRes.json();
            readyTime = Math.min(info.readyInMinutes || 10, 15); // Emergency speed
            servings = info.servings || 2;

            if (info.analyzedInstructions?.[0]?.steps?.length) {
              instructions = info.analyzedInstructions[0].steps.map((s) => ({
                number: s.number,
                step: s.step,
                durationMinutes: Math.max(1, Math.round(readyTime / info.analyzedInstructions[0].steps.length)),
                urgencyTip: 'Work quickly! The crisper biohazard is waiting.',
              }));
            }
          }

          if (instructions.length === 0) {
            instructions = [
              {
                number: 1,
                step: `Chop ${item.usedIngredients.map((u) => u.name).join(', ')} quickly.`,
                durationMinutes: 2,
                urgencyTip: 'Do not overthink knife cuts.',
              },
              {
                number: 2,
                step: 'Sauté in a pan with oil and seasonings over medium-high heat until tender.',
                durationMinutes: 4,
                urgencyTip: 'Keep high heat for rapid caramelization.',
              },
              {
                number: 3,
                step: 'Combine with pantry seasonings, toss thoroughly, and serve piping hot.',
                durationMinutes: 3,
                urgencyTip: 'Mission accomplished. Fridge biohazard avoided!',
              },
            ];
          }

          return {
            id: item.id,
            title: item.title,
            memeSubtitle: 'Spoonacular-powered rescue from the crisper drawer void',
            image: item.image,
            readyInMinutes: readyTime,
            servings,
            difficulty: 'Panic-Mode Easy',
            doorDashSavings: 27.50,
            panCount: 1,
            ingredientsMatched: item.usedIngredients.map((u) => u.name),
            missedIngredients: item.missedIngredients.map((m) => m.name),
            instructions,
            biohazardRescueScore: Math.min(99, 70 + item.usedIngredientCount * 10),
            tags: ['Spoonacular Live', `${readyTime} Min`, 'Produce Rescued'],
            source: 'spoonacular',
          };
        } catch {
          // Fallback to basic card
          return {
            id: item.id,
            title: item.title,
            memeSubtitle: 'Emergency quick-sauté rescue',
            image: item.image,
            readyInMinutes: 10,
            servings: 2,
            difficulty: '1-Pan Wonder',
            doorDashSavings: 26.00,
            panCount: 1,
            ingredientsMatched: item.usedIngredients.map((u) => u.name),
            missedIngredients: item.missedIngredients.map((m) => m.name),
            instructions: [
              { number: 1, step: 'Slice ingredients rapidly.', durationMinutes: 2 },
              { number: 2, step: 'Sear in a hot oiled skillet for 5 minutes.', durationMinutes: 5 },
              { number: 3, step: 'Season with salt and eat immediately.', durationMinutes: 3 },
            ],
            biohazardRescueScore: 85,
            tags: ['Spoonacular', '10 Min'],
            source: 'spoonacular',
          };
        }
      })
    );

    return {
      recipes: detailedRecipes,
      isFromApi: true,
    };
  } catch (error) {
    return {
      recipes: getOfflineEmergencyMatches(ingredients),
      isFromApi: false,
      warning: `Could not reach Spoonacular (${error instanceof Error ? error.message : 'Network error'}). Showing offline emergency recipes!`,
    };
  }
}
