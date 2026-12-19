import { RescueRecipe, RecipeStep } from '../types';

// Helper to clean up meme names into clean culinary ingredient names
export function cleanIngredientName(rawName: string): string {
  const lower = rawName.toLowerCase();
  if (lower.includes('spinach')) return 'Spinach';
  if (lower.includes('carrot')) return 'Carrot';
  if (lower.includes('onion')) return 'Onion';
  if (lower.includes('tomato')) return 'Tomato';
  if (lower.includes('bell pepper') || lower.includes('pepper')) return 'Bell Pepper';
  if (lower.includes('garlic')) return 'Garlic';
  if (lower.includes('celery')) return 'Celery';
  if (lower.includes('banana')) return 'Banana';
  if (lower.includes('cheese') || lower.includes('cheddar')) return 'Cheese';
  if (lower.includes('egg')) return 'Egg';
  if (lower.includes('bread')) return 'Bread';
  if (lower.includes('mushroom')) return 'Mushroom';
  if (lower.includes('cream')) return 'Cream';
  if (lower.includes('cilantro')) return 'Cilantro';
  if (lower.includes('zucchini')) return 'Zucchini';
  if (lower.includes('avocado')) return 'Avocado';
  if (lower.includes('potato')) return 'Potato';
  if (lower.includes('broccoli')) return 'Broccoli';

  // Capitalize custom input
  return rawName.charAt(0).toUpperCase() + rawName.slice(1);
}

interface ArchetypeTemplate {
  idPrefix: string;
  generateTitle: (primary: string, secondary: string) => string;
  generateSubtitle: (ingredients: string[]) => string;
  readyInMinutes: number;
  difficulty: 'Brainless' | 'Panic-Mode Easy' | '1-Pan Wonder';
  doorDashSavings: number;
  panCount: number;
  tags: string[];
  generateInstructions: (primary: string, secondary: string, all: string[]) => RecipeStep[];
}

const RECIPE_ARCHETYPES: ArchetypeTemplate[] = [
  // 1. Flash Charred Stir Fry
  {
    idPrefix: 'stirfry',
    generateTitle: (p, s) => `Flash-Charred ${p} & ${s} Sizzling Skillet`,
    generateSubtitle: (all) => `High-heat caramelization that revives tired textures of ${all.join(' & ')} in under 8 minutes`,
    readyInMinutes: 8,
    difficulty: 'Panic-Mode Easy',
    doorDashSavings: 29.50,
    panCount: 1,
    tags: ['High Heat', 'Takeout Flavor', '1-Pan', '8 Minutes'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Roughly chop ${p} and ${s} into thin, bite-sized fragments so they flash-sear instantly.`,
        durationMinutes: 2,
        urgencyTip: 'Do not aim for aesthetic precision—speed is what matters.',
      },
      {
        number: 2,
        step: `Crank your skillet to high heat with 1.5 tbsp of oil. Once shimmering hot, dump in ${all.filter(i => !i.toLowerCase().includes('spinach')).join(' and ')}. Stir continuously for 2 minutes.`,
        durationMinutes: 2,
        urgencyTip: 'High heat blister caramelizes natural sugars without boiling the produce.',
      },
      {
        number: 3,
        step: `If you have leafy greens like ${all.find(i => i.toLowerCase().includes('spinach') || i.toLowerCase().includes('cilantro')) || p}, throw them in now. Splash 2 tbsp soy sauce or vinegar and hot sauce.`,
        durationMinutes: 2,
        urgencyTip: 'Greens will reduce in 30 seconds into glossy sauce coats.',
      },
      {
        number: 4,
        step: `Toss with leftover rice, noodles, or serve straight over toasted bread. Consume piping hot.`,
        durationMinutes: 2,
        urgencyTip: 'You just defeated a 45-minute wait for cold delivery chow mein.',
      },
    ],
  },

  // 2. Desperation Frittata / Scramble
  {
    idPrefix: 'scramble',
    generateTitle: (p, s) => `The ${p} & ${s} Desperation Pan Scramble`,
    generateSubtitle: (all) => `Whisked eggs form the ultimate biological safety net for ${all.join(', ')}`,
    readyInMinutes: 7,
    difficulty: '1-Pan Wonder',
    doorDashSavings: 27.00,
    panCount: 1,
    tags: ['Protein Rich', '7 Minutes', 'Zero Effort', '1-Pan'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Melt 1 tbsp butter or oil in a pan over medium heat. Dice ${p} and ${s} quickly.`,
        durationMinutes: 1,
        urgencyTip: 'Thinner slices cook through twice as fast.',
      },
      {
        number: 2,
        step: `Sauté ${all.join(' and ')} in the foaming butter for 2 minutes until aromatic and tender.`,
        durationMinutes: 2,
        urgencyTip: 'Listen for that comforting sizzle.',
      },
      {
        number: 3,
        step: `Crack 2-3 eggs directly into the pan (or whisk with a fork in a mug first) and pour over the softened produce.`,
        durationMinutes: 2,
        urgencyTip: 'Gently push curds toward center with your spatula.',
      },
      {
        number: 4,
        step: `Pull pan off heat while eggs are still glossy and soft. Season with salt, black pepper, or grated cheese crust remnants.`,
        durationMinutes: 2,
        urgencyTip: 'Plate immediately. Creamy, hot, and zero produce sent to the grave.',
      },
    ],
  },

  // 3. Garlic Velvet Pasta / Noodle Toss
  {
    idPrefix: 'pasta',
    generateTitle: (p, s) => `Garlic-Burst ${p} & ${s} Velvet Pasta Toss`,
    generateSubtitle: (all) => `Starchy pasta emulsion binds ${all.join(' and ')} into an authentic midnight restaurant dish`,
    readyInMinutes: 10,
    difficulty: '1-Pan Wonder',
    doorDashSavings: 32.00,
    panCount: 1,
    tags: ['Italian Comfort', 'Garlic Bomb', '10 Minutes', 'Starch Emulsion'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Drop pasta (or instant ramen block) into a skillet with just 2 cups of boiling salted water. It cooks in 4 minutes flat!`,
        durationMinutes: 4,
        urgencyTip: 'Save 1/3 cup of cloudy cooking water before draining.',
      },
      {
        number: 2,
        step: `In the same pan, heat generous olive oil over medium. Add sliced garlic, ${p}, and ${s}. Sauté for 2 minutes until blistering.`,
        durationMinutes: 2,
        urgencyTip: 'Let produce juices release into the warm oil.',
      },
      {
        number: 3,
        step: `Add ${all.join(', ')} along with the reserved cloudy pasta water. Swirl vigorously until oil and water fuse into a glossy, velvety glaze.`,
        durationMinutes: 2,
        urgencyTip: 'The starch naturally thickens into a rich coating without heavy cream.',
      },
      {
        number: 4,
        step: `Toss noodles directly through the sauce. Shower with cracked pepper, chili flakes, or any cheese in sight.`,
        durationMinutes: 2,
        urgencyTip: 'You just made a $24 trattoria specialty out of fridge casualties.',
      },
    ],
  },

  // 4. Crispy Melted Quesadilla / Toast Pocket
  {
    idPrefix: 'melt',
    generateTitle: (p, s) => `Crispy ${p} & ${s} Salvage Melt`,
    generateSubtitle: (all) => `Molten cheese shields and seals ${all.join(' and ')} between blistered golden crusts`,
    readyInMinutes: 6,
    difficulty: 'Brainless',
    doorDashSavings: 24.50,
    panCount: 1,
    tags: ['Cheesy', 'Crunchy', '6 Minutes', 'Fast Crunch'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Finely shave or slice ${all.join(' and ')} so they fit seamlessly between bread slices or inside a folded tortilla.`,
        durationMinutes: 1,
        urgencyTip: 'Fine slices cook right through inside the melt.',
      },
      {
        number: 2,
        step: `Butter two slices of bread (or a tortilla) and place one down in a medium-hot skillet. Scatter a layer of shredded cheese.`,
        durationMinutes: 1,
        urgencyTip: 'Cheese acts as culinary mortar holding the vegetables in place.',
      },
      {
        number: 3,
        step: `Layer ${p} and ${s} on top of the cheese, add a second layer of cheese, and cap with the top bread slice or fold tortilla in half.`,
        durationMinutes: 2,
        urgencyTip: 'Press firmly with spatula to weld together.',
      },
      {
        number: 4,
        step: `Flip once bottom is golden brown and crispy (about 2 minutes). Cook second side for 1.5 minutes until cheese oozes.`,
        durationMinutes: 2,
        urgencyTip: 'Cut diagonally. Golden, crunchy, and zero biohazard residue.',
      },
    ],
  },

  // 5. Spiced 8-Minute Recovery Curry
  {
    idPrefix: 'curry',
    generateTitle: (p, s) => `Spiced ${p} & ${s} 8-Minute Express Curry`,
    generateSubtitle: (all) => `Warm coconut or savory broth that turns ${all.join(', ')} into rich comfort`,
    readyInMinutes: 9,
    difficulty: 'Panic-Mode Easy',
    doorDashSavings: 31.00,
    panCount: 1,
    tags: ['Warm Broth', 'Spiced', 'Cozy', '9 Minutes'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Chop ${p} and ${s} into chunky bite sizes.`,
        durationMinutes: 2,
        urgencyTip: 'Curry broths love rustic, imperfect chops.',
      },
      {
        number: 2,
        step: `Heat 1 tbsp oil in a saucepan or skillet. Stir in 1 tsp curry powder, cumin, or curry paste for 30 seconds until fragrant.`,
        durationMinutes: 1,
        urgencyTip: 'Blooming the spices in warm oil unlocks 10x the aroma.',
      },
      {
        number: 3,
        step: `Add ${all.join(' and ')} and pour in 1/2 cup of broth, coconut milk, or milk with a pinch of salt. Bring to a rapid bubbling simmer for 4 minutes.`,
        durationMinutes: 4,
        urgencyTip: 'Tougher root veggies soften quickly under the steam.',
      },
      {
        number: 4,
        step: `Stir in any delicate greens at the final 30 seconds. Serve with rice, bread, or ladle straight into a warm bowl.`,
        durationMinutes: 2,
        urgencyTip: 'Spicy, rich, and fragrant—landfill averted.',
      },
    ],
  },

  // 6. Crispy Pan Hash
  {
    idPrefix: 'hash',
    generateTitle: (p, s) => `Crispy Golden ${p} & ${s} Pan Hash`,
    generateSubtitle: (all) => `Shredding and pan-frying ${all.join(' and ')} creates irresistible caramelized crunch`,
    readyInMinutes: 8,
    difficulty: '1-Pan Wonder',
    doorDashSavings: 26.50,
    panCount: 1,
    tags: ['Ultra Crispy', 'Breakfast for Dinner', '8 Minutes'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Shred or grate ${p} and ${s} using a box grater (or slice into thin matchsticks with a knife).`,
        durationMinutes: 2,
        urgencyTip: 'Shredding exposes massive surface area for explosive crispiness.',
      },
      {
        number: 2,
        step: `Heat 2 tbsp oil or butter in a skillet over medium-high heat until hot. Spread ${all.join(' and ')} in an even layer.`,
        durationMinutes: 2,
        urgencyTip: 'Do NOT stir immediately! Let a deep golden crust form on the bottom for 3 minutes.',
      },
      {
        number: 3,
        step: `Flip in sections with your spatula. Season generously with salt, garlic powder, and paprika. Crisp the second side for 2 minutes.`,
        durationMinutes: 2,
        urgencyTip: 'Edges should look brown and shatteringly crisp.',
      },
      {
        number: 4,
        step: `Optionally slide a fried egg on top. Dig into crunchy, savory perfection.`,
        durationMinutes: 2,
        urgencyTip: 'You rescued forgotten veggies into hashbrown royalty.',
      },
    ],
  },

  // 7. Power Blend of Mercy (Smoothie / Blitz)
  {
    idPrefix: 'blend',
    generateTitle: (p, s) => `The ${p} & ${s} Power Blend of Mercy`,
    generateSubtitle: (all) => `A blender knows no prejudice—purees ${all.join(' and ')} into delicious vitality`,
    readyInMinutes: 4,
    difficulty: 'Brainless',
    doorDashSavings: 20.00,
    panCount: 0,
    tags: ['No-Cook', 'Blender', '4 Minutes', 'Liquid Rescue'],
    generateInstructions: (p, s, all) => [
      {
        number: 1,
        step: `Toss ${p} and ${s} directly into blender carafe. No peeling needed if skins are edible!`,
        durationMinutes: 1,
        urgencyTip: 'High-speed blades liquefy everything in seconds.',
      },
      {
        number: 2,
        step: `Add 1 cup of liquid (water, milk, yogurt, or cold brewed tea) and 3-4 ice cubes.`,
        durationMinutes: 1,
        urgencyTip: 'Liquid on the bottom helps the vortex form.',
      },
      {
        number: 3,
        step: `Add a spoonful of honey, peanut butter, or a pinch of salt depending on whether it is sweet or savory.`,
        durationMinutes: 1,
        urgencyTip: 'Balances out any sharp earthy tones.',
      },
      {
        number: 4,
        step: `Blend on highest speed for 60 seconds until silky smooth. Pour into a tall glass and hydrate like a champion.`,
        durationMinutes: 1,
        urgencyTip: 'Instant nutrients absorbed before spoilage occurs.',
      },
    ],
  },
];

/**
 * Dynamically synthesizes bespoke 10-minute rescue recipes based on
 * the EXACT ingredients selected by the user.
 */
export function generateDynamicRescueRecipes(
  selectedIngredients: string[],
  seedOffset = 0
): RescueRecipe[] {
  if (!selectedIngredients || selectedIngredients.length === 0) {
    return [];
  }

  const cleaned = selectedIngredients.map(cleanIngredientName);
  const primary = cleaned[0] || 'Produce';
  const secondary = cleaned[1] || (cleaned.length > 2 ? cleaned[2] : 'Crisper Drawer Stash');
  const tertiary = cleaned.length > 2 ? cleaned[2] : '';

  // Determine which archetypes are best suited
  const hasFruit = cleaned.some(i => ['Banana', 'Fruit', 'Apple', 'Berry'].includes(i));

  // Rotate through archetypes using seedOffset so clicking "Roll New Recipes" delivers new recipes!
  const pool = [...RECIPE_ARCHETYPES];
  if (hasFruit) {
    // prioritize smoothie/blend
    const blendIdx = pool.findIndex(a => a.idPrefix === 'blend');
    if (blendIdx > -1) {
      const [blendItem] = pool.splice(blendIdx, 1);
      pool.unshift(blendItem);
    }
  }

  // Pick 3 or 4 recipes starting from seedOffset
  const count = 3;
  const results: RescueRecipe[] = [];

  for (let i = 0; i < count; i++) {
    const index = (seedOffset + i) % pool.length;
    const template = pool[index];

    // Alternate primary & secondary pairings for variety
    const p = i % 2 === 0 ? primary : (secondary || primary);
    const s = i % 2 === 0 ? (secondary || (tertiary || 'Crisper Staples')) : primary;

    const title = template.generateTitle(p, s);
    const subtitle = template.generateSubtitle(cleaned);
    const instructions = template.generateInstructions(p, s, cleaned);

    results.push({
      id: `dynamic-${template.idPrefix}-${seedOffset}-${i}-${cleaned.join('-').toLowerCase()}`,
      title,
      memeSubtitle: subtitle,
      readyInMinutes: template.readyInMinutes,
      servings: 2,
      difficulty: template.difficulty,
      doorDashSavings: template.doorDashSavings,
      panCount: template.panCount,
      ingredientsMatched: cleaned,
      missedIngredients: ['cooking oil or butter', 'salt & pepper', 'pantry seasonings'],
      instructions,
      biohazardRescueScore: Math.min(99, 85 + i * 4),
      tags: template.tags,
      source: 'offline-emergency',
    });
  }

  return results;
}
