export type PackageUnit = 'g' | 'kg' | 'ml' | 'L' | '개입' | '팩' | '봉' | '병' | '캔';
export type FoodLocation = 'freezer' | 'fridge' | 'vegetable' | 'door';
export type FoodCategory = 'vegetable' | 'fruit' | 'egg' | 'dairy' | 'meat' | 'seafood' | 'frozen' | 'processed' | 'sideDish' | 'kimchiPickle' | 'beverage' | 'sauceSeasoning' | 'grainNoodle' | 'tofuBean' | 'bakery' | 'snack' | 'readyMeal' | 'other';

export interface Refrigerator {
  id: string;
  name: string;
  createdAt: string;
}

export interface Food {
  id: string;
  refrigeratorId: string;
  name: string;
  icon: string;
  category: FoodCategory;
  packageAmount: number | null;
  packageUnit: PackageUnit | null;
  quantity: number;
  location: FoodLocation;
  purchaseDate: string | null;
  expirationDate: string | null;
  memo: string;
  createdAt: string;
  updatedAt: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantityText: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Settings { appName: string }

export interface AppData {
  schemaVersion: number;
  refrigerators: Refrigerator[];
  activeRefrigeratorId: string;
  foods: Food[];
  shoppingItems: ShoppingItem[];
  settings: Settings;
  initializedAt: string;
  updatedAt: string;
}

export type FoodDraft = Omit<Food, 'id' | 'refrigeratorId' | 'createdAt' | 'updatedAt'>;
