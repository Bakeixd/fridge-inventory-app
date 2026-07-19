import { FoodCategory, FoodLocation, PackageUnit } from '@/types/models';

export const APP_NAME = '냉장고 뭐있지?';
export const APP_VERSION = '1.0.0';
export const SCHEMA_VERSION = 2;
export const STORAGE_KEY = '@fridge-helper/app-data';
export const LOCATIONS: readonly FoodLocation[] = ['freezer', 'fridge', 'vegetable', 'door'];
export const NEW_FOOD_LOCATIONS: readonly Exclude<FoodLocation, 'door'>[] = ['freezer', 'fridge', 'vegetable'];
export const LOCATION_LABEL: Record<FoodLocation, string> = {
  freezer: '냉동실', fridge: '냉장실', vegetable: '야채칸', door: '문 수납칸',
};
export const PACKAGE_UNITS: readonly PackageUnit[] = ['g', 'kg', 'ml', 'L', '개입', '팩', '봉', '병', '캔'];
export const FOOD_ICONS = ['🥟', '🥬', '🥚', '🥛', '🍎', '🍖', '🧀', '🥫'] as const;
export const FOOD_CATEGORIES: readonly FoodCategory[] = ['vegetable', 'fruit', 'egg', 'dairy', 'meat', 'seafood', 'frozen', 'processed', 'sideDish', 'kimchiPickle', 'beverage', 'sauceSeasoning', 'grainNoodle', 'tofuBean', 'bakery', 'snack', 'readyMeal', 'other'];
export const CATEGORY_LABEL: Record<FoodCategory, string> = {
  vegetable: '채소', fruit: '과일', egg: '계란', dairy: '유제품', meat: '정육', seafood: '수산', frozen: '냉동식품', processed: '가공식품', sideDish: '반찬', kimchiPickle: '김치·절임', beverage: '음료', sauceSeasoning: '소스·양념', grainNoodle: '곡류·면', tofuBean: '두부·콩류', bakery: '베이커리', snack: '간식', readyMeal: '즉석식품', other: '기타',
};
