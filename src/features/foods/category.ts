import { FOOD_CATEGORIES } from '@/constants/app';
import { FoodCategory } from '@/types/models';

const rules: readonly [readonly string[], FoodCategory][] = [
  [['계란', '달걀'], 'egg'], [['우유', '요거트', '요구르트', '버터', '치즈'], 'dairy'],
  [['새우', '고등어', '연어', '생선', '오징어', '참치'], 'seafood'], [['닭가슴살', '소고기', '쇠고기', '돼지고기', '닭고기', '고기'], 'meat'],
  [['물만두', '군만두', '만두', '아이스크림'], 'frozen'], [['당근', '양파', '감자', '토마토', '옥수수', '버섯', '채소', '야채'], 'vegetable'],
  [['사과', '바나나', '딸기', '과일'], 'fruit'], [['김치', '피클', '절임'], 'kimchiPickle'], [['두부', '콩', '두유'], 'tofuBean'],
  [['빵', '베이글', '크루아상'], 'bakery'], [['쌀', '밥', '면', '국수', '파스타'], 'grainNoodle'], [['주스', '음료', '탄산', '커피', '차'], 'beverage'],
  [['소스', '양념', '간장', '고추장', '된장'], 'sauceSeasoning'], [['햄버거', '피자', '도시락', '즉석'], 'readyMeal'], [['과자', '초콜릿', '사탕'], 'snack'],
  [['반찬'], 'sideDish'], [['햄', '소시지', '가공'], 'processed'],
];

export function normalizeFoodName(value: string): string { return value.trim().normalize('NFC').toLocaleLowerCase('ko-KR'); }
export function recommendCategory(name: string): FoodCategory {
  const normalized = normalizeFoodName(name);
  for (const [keywords, category] of rules) if (keywords.some(keyword => normalized.includes(keyword))) return category;
  return 'other';
}
export function isFoodCategory(value: unknown): value is FoodCategory { return typeof value === 'string' && FOOD_CATEGORIES.includes(value as FoodCategory); }

const legacy: Record<string, FoodCategory> = { 야채: 'vegetable', 채소: 'vegetable', 과일: 'fruit', 계란: 'egg', 달걀: 'egg', 유제품: 'dairy', 육류: 'meat', 정육: 'meat', 생선: 'seafood', 수산: 'seafood', 냉동: 'frozen', 냉동식품: 'frozen', 가공: 'processed', 가공식품: 'processed', 반찬: 'sideDish', 음료: 'beverage', 식품: 'other', 기타: 'other' };
export function migrateCategory(value: unknown, name = ''): FoodCategory {
  if (isFoodCategory(value)) return value;
  if (typeof value === 'string') return legacy[value.trim()] ?? recommendCategory(name);
  return recommendCategory(name);
}
