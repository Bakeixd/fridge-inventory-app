import { normalizeFoodName } from '@/features/foods/category';
import { FoodCategory } from '@/types/models';

export const FOOD_EMOJIS = ['🥟', '🥛', '🥚', '🥩', '🍗', '🐟', '🍤', '🦑', '🥕', '🧅', '🥔', '🍅', '🌽', '🍄', '🥬', '🍎', '🍌', '🍓', '🍞', '🧀', '🍔', '🍕', '🍦', '🥤', '🧂', '🍚', '🍜', '🫘', '🍱', '🍪', '🍽️'] as const;
export const FOOD_EMOJI_LABEL: Record<string, string> = { '🥟': '만두', '🥛': '우유', '🥚': '계란', '🥩': '정육', '🍗': '닭고기', '🐟': '생선', '🍤': '새우', '🦑': '오징어', '🥕': '당근', '🧅': '양파', '🥔': '감자', '🍅': '토마토', '🌽': '옥수수', '🍄': '버섯', '🥬': '채소', '🍎': '사과', '🍌': '바나나', '🍓': '딸기', '🍞': '빵', '🧀': '치즈', '🍔': '햄버거', '🍕': '피자', '🍦': '아이스크림', '🥤': '음료', '🧂': '소스·양념', '🍚': '곡류', '🍜': '면', '🫘': '두부·콩', '🍱': '식사', '🍪': '간식', '🍽️': '기타 음식' };

const keywordEmoji: readonly [readonly string[], string][] = [
  [['물만두', '군만두', '만두'], '🥟'], [['닭가슴살', '닭고기'], '🍗'], [['새우'], '🍤'], [['오징어'], '🦑'], [['고등어', '연어', '생선'], '🐟'],
  [['우유'], '🥛'], [['계란', '달걀'], '🥚'], [['소고기', '쇠고기', '돼지고기'], '🥩'], [['당근'], '🥕'], [['양파'], '🧅'], [['감자'], '🥔'], [['토마토'], '🍅'], [['옥수수'], '🌽'], [['버섯'], '🍄'],
  [['사과'], '🍎'], [['바나나'], '🍌'], [['딸기'], '🍓'], [['빵'], '🍞'], [['치즈'], '🧀'], [['햄버거'], '🍔'], [['피자'], '🍕'], [['아이스크림'], '🍦'],
];
const fallback: Record<FoodCategory, string> = { vegetable: '🥬', fruit: '🍎', egg: '🥚', dairy: '🥛', meat: '🥩', seafood: '🐟', frozen: '🧊', processed: '🍱', sideDish: '🍱', kimchiPickle: '🥬', beverage: '🥤', sauceSeasoning: '🧂', grainNoodle: '🍜', tofuBean: '🫘', bakery: '🍞', snack: '🍪', readyMeal: '🍱', other: '🍽️' };
const legacyKeys: Record<string, string> = { dumpling: '🥟', milk: '🥛', egg: '🥚', meat: '🥩', chicken: '🍗', fish: '🐟', shrimp: '🍤', carrot: '🥕', vegetable: '🥬', fruit: '🍎', bread: '🍞', cheese: '🧀', burger: '🍔', pizza: '🍕', iceCream: '🍦', drink: '🥤', sauce: '🧂', grain: '🍚', bean: '🫘', snack: '🍪', meal: '🍱', food: '🍽️' };

export function getFoodIcon(name: string, category?: FoodCategory | null): string { const normalized = normalizeFoodName(name); for (const [keywords, emoji] of keywordEmoji) if (keywords.some(keyword => normalized.includes(keyword))) return emoji; return category ? fallback[category] : '🍽️'; }
export function normalizeFoodEmoji(value: unknown, name: string, category?: FoodCategory | null): string { if (typeof value !== 'string') return getFoodIcon(name, category); const trimmed = value.trim(); if (legacyKeys[trimmed]) return legacyKeys[trimmed]; return isValidFoodEmoji(trimmed) ? trimmed : getFoodIcon(name, category); }
export function isValidFoodEmoji(value: string): boolean { const trimmed = value.trim(); return trimmed.length > 0 && [...trimmed].length <= 4 && /\p{Extended_Pictographic}/u.test(trimmed); }
