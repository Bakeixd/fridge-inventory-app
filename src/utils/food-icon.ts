import { normalizeFoodName } from '@/features/foods/category';
import { FoodCategory } from '@/types/models';

const keywordIcons: readonly [readonly string[], string][] = [
  [['물만두', '군만두', '만두'], '🥟'], [['닭가슴살'], '🍗'], [['새우'], '🍤'], [['오징어'], '🐟'], [['우유'], '🥛'], [['계란', '달걀'], '🥚'],
  [['소고기', '쇠고기', '돼지고기'], '🥩'], [['닭고기'], '🍗'], [['고등어', '연어', '생선'], '🐟'], [['당근'], '🥕'], [['양파'], '🧅'], [['감자'], '🥔'],
  [['토마토'], '🍅'], [['옥수수'], '🌽'], [['버섯'], '🍄'], [['사과'], '🍎'], [['바나나'], '🍌'], [['딸기'], '🍓'], [['빵'], '🍞'], [['치즈'], '🧀'],
  [['햄버거'], '🍔'], [['피자'], '🍕'], [['아이스크림'], '🍦'],
];
const fallback: Record<FoodCategory, string> = { vegetable: '🥬', fruit: '🍎', egg: '🥚', dairy: '🥛', meat: '🥩', seafood: '🐟', frozen: '❄️', processed: '🥫', sideDish: '🍱', kimchiPickle: '🥬', beverage: '🥤', sauceSeasoning: '🧂', grainNoodle: '🍜', tofuBean: '🫘', bakery: '🍞', snack: '🍪', readyMeal: '🍽️', other: '🍴' };
export function getFoodIcon(name: string, category?: FoodCategory | null): string {
  const normalized = normalizeFoodName(name);
  for (const [keywords, icon] of keywordIcons) if (keywords.some(keyword => normalized.includes(keyword))) return icon;
  return category ? fallback[category] : fallback.other;
}
