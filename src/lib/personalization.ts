import type { MenuItem, HungerLevel, Craving } from './types';
import { menuItems } from './menuData';

const DIETARY_TAG_MAP: Record<string, string> = {
  'Vegetarian': 'V',
  'Vegan': 'VG',
  'Gluten-Free': 'GF',
  'Dairy-Free': 'DF',
  'Nut-Free': 'NF',
  'Shellfish-Free': 'SF',
  'Pork-Free': 'PF',
};

const HUNGER_TO_CRAVINGS: Record<HungerLevel, Craving[]> = {
  'Snack': ['Light', 'Savory', 'Sweet', 'Spicy'],
  'Regular': ['Spicy', 'Savory', 'Sweet', 'Light', 'Hearty'],
  'Hungry': ['Spicy', 'Savory', 'Hearty'],
};

export function getAvailableCravings(hungerLevel: HungerLevel): Craving[] {
  return HUNGER_TO_CRAVINGS[hungerLevel];
}

export function getRecommendations(
  hungerLevel: HungerLevel,
  selectedCravings: Craving[],
  dietary: string[]
): MenuItem[] {
  const targetCravings = selectedCravings.length > 0 ? selectedCravings : HUNGER_TO_CRAVINGS[hungerLevel];
  const skipDietary = dietary.includes('None') || dietary.length === 0;

  const pool = menuItems.filter(item => {
    if (item.category === 'Beverages') return false;
    if (!item.hungerLevel.includes(hungerLevel)) return false;
    if (!item.cravings.some(c => targetCravings.includes(c))) return false;

    if (!skipDietary) {
      for (const need of dietary) {
        if (need === 'No Red Meat') {
          if (item.name === 'Heavyweight Steak & Crab') return false;
        } else {
          const tag = DIETARY_TAG_MAP[need];
          if (tag && !item.tags.includes(tag)) return false;
        }
      }
    }
    return true;
  });

  const scored = pool
    .map(item => ({
      item,
      score: item.cravings.filter(c => targetCravings.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 5).map(s => s.item);
}
