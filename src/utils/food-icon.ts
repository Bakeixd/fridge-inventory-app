import { normalizeFoodName } from '@/features/foods/category';
import { FoodCategory, FoodIconKey } from '@/types/models';

export const FOOD_ICON_KEYS: readonly FoodIconKey[] = ['dumpling', 'milk', 'egg', 'meat', 'chicken', 'fish', 'shrimp', 'carrot', 'vegetable', 'fruit', 'bread', 'cheese', 'burger', 'pizza', 'iceCream', 'drink', 'sauce', 'grain', 'bean', 'snack', 'meal', 'food'];
export const FOOD_ICON_LABEL: Record<FoodIconKey, string> = { dumpling: '만두', milk: '우유', egg: '계란', meat: '정육', chicken: '닭고기', fish: '생선', shrimp: '새우', carrot: '당근', vegetable: '채소', fruit: '과일', bread: '빵', cheese: '치즈', burger: '햄버거', pizza: '피자', iceCream: '아이스크림', drink: '음료', sauce: '소스', grain: '곡류·면', bean: '두부·콩', snack: '간식', meal: '식사', food: '기타 음식' };

const keywordIcons: readonly [readonly string[], FoodIconKey][] = [
  [['물만두', '군만두', '만두'], 'dumpling'], [['닭가슴살', '닭고기'], 'chicken'], [['새우'], 'shrimp'], [['오징어', '고등어', '연어', '생선'], 'fish'],
  [['우유'], 'milk'], [['계란', '달걀'], 'egg'], [['소고기', '쇠고기', '돼지고기'], 'meat'], [['당근'], 'carrot'], [['양파', '감자', '토마토', '옥수수', '버섯'], 'vegetable'],
  [['사과', '바나나', '딸기'], 'fruit'], [['빵'], 'bread'], [['치즈'], 'cheese'], [['햄버거'], 'burger'], [['피자'], 'pizza'], [['아이스크림'], 'iceCream'],
];
const fallback: Record<FoodCategory, FoodIconKey> = { vegetable: 'vegetable', fruit: 'fruit', egg: 'egg', dairy: 'milk', meat: 'meat', seafood: 'fish', frozen: 'food', processed: 'food', sideDish: 'meal', kimchiPickle: 'vegetable', beverage: 'drink', sauceSeasoning: 'sauce', grainNoodle: 'grain', tofuBean: 'bean', bakery: 'bread', snack: 'snack', readyMeal: 'meal', other: 'food' };

export function isFoodIconKey(value: unknown): value is FoodIconKey { return typeof value === 'string' && FOOD_ICON_KEYS.includes(value as FoodIconKey); }
export function getFoodIcon(name: string, category?: FoodCategory | null): FoodIconKey {
  const normalized = normalizeFoodName(name);
  for (const [keywords, icon] of keywordIcons) if (keywords.some(keyword => normalized.includes(keyword))) return icon;
  return category ? fallback[category] : 'food';
}
