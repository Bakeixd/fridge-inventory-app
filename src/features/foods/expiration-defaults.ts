import { FoodCategory } from '@/types/models';
import { addDays, isValidDateOnly } from '@/utils/date';
import { normalizeFoodName } from './category';

export const EXPIRATION_DAYS: Record<FoodCategory, number> = { frozen: 180, dairy: 7, egg: 21, meat: 3, seafood: 2, vegetable: 7, fruit: 7, kimchiPickle: 30, sideDish: 5, processed: 30, beverage: 30, sauceSeasoning: 90, grainNoodle: 180, tofuBean: 5, bakery: 3, snack: 30, readyMeal: 7, other: 7 };
const exceptions: readonly [readonly string[], number][] = [[['우유'], 7], [['물만두', '군만두', '만두'], 180], [['고등어', '연어', '생선'], 2], [['닭가슴살'], 3]];

export function recommendedExpirationDays(name: string, category: FoodCategory): number {
  const normalized = normalizeFoodName(name);
  for (const [keywords, days] of exceptions) if (keywords.some(keyword => normalized.includes(keyword))) return days;
  return EXPIRATION_DAYS[category];
}
export function recommendedExpirationDate(name: string, category: FoodCategory, purchaseDate: string | null): string | null {
  if (!purchaseDate || !isValidDateOnly(purchaseDate)) return null;
  return addDays(purchaseDate, recommendedExpirationDays(name, category));
}
