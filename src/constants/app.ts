import { FoodLocation, PackageUnit } from '@/types/models';

export const APP_NAME = '냉장고 뭐있지?';
export const APP_VERSION = '1.0.0';
export const SCHEMA_VERSION = 1;
export const STORAGE_KEY = '@fridge-helper/app-data';
export const LOCATIONS: readonly FoodLocation[] = ['freezer', 'fridge', 'vegetable', 'door'];
export const LOCATION_LABEL: Record<FoodLocation, string> = {
  freezer: '냉동실', fridge: '냉장실', vegetable: '야채칸', door: '문 수납칸',
};
export const PACKAGE_UNITS: readonly PackageUnit[] = ['g', 'kg', 'ml', 'L', '개입'];
export const FOOD_ICONS = ['🥟', '🥬', '🥚', '🥛', '🍎', '🍖', '🧀', '🥫'] as const;
