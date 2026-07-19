import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { APP_NAME, SCHEMA_VERSION, STORAGE_KEY } from '@/constants/app';
import { AppData, Food, FoodLocation, PackageUnit, ShoppingItem } from '@/types/models';
import { addDays, isValidDateOnly, toDateOnly } from '@/utils/date';
import { migrateCategory } from '@/features/foods/category';
import { getFoodIcon, isFoodIconKey } from '@/utils/food-icon';

export function createId(): string { return Crypto.randomUUID() }

export function createSeedData(now = new Date()): AppData {
  const stamp = now.toISOString();
  const today = toDateOnly(now);
  return { schemaVersion: SCHEMA_VERSION, foods: [{ id: createId(), name: '물만두', icon: 'dumpling', category: 'frozen', packageAmount: 350, packageUnit: 'g', quantity: 3, location: 'freezer', purchaseDate: today, expirationDate: addDays(today, 120), memo: '', createdAt: stamp, updatedAt: stamp }], shoppingItems: [], settings: { appName: APP_NAME }, initializedAt: stamp, updatedAt: stamp };
}

const units: PackageUnit[] = ['g', 'kg', 'ml', 'L', '개입', '팩', '봉', '병', '캔'];
const locations: FoodLocation[] = ['freezer', 'fridge', 'vegetable', 'door'];
function migrateFood(value: unknown): Food | null {
  if (!value || typeof value !== 'object') return null;
  const f = value as Partial<Food>;
  const packageAmount = f.packageAmount === null ? null : typeof f.packageAmount === 'number' && Number.isFinite(f.packageAmount) && f.packageAmount > 0 ? f.packageAmount : undefined;
  const packageUnit = packageAmount === null ? null : units.includes(f.packageUnit as PackageUnit) ? f.packageUnit as PackageUnit : undefined;
  if (typeof f.id !== 'string' || typeof f.name !== 'string' || packageAmount === undefined || packageUnit === undefined || typeof f.quantity !== 'number' || !Number.isInteger(f.quantity) || f.quantity < 0 || f.quantity > 999 || !locations.includes(f.location as FoodLocation) || !(f.purchaseDate === null || (typeof f.purchaseDate === 'string' && isValidDateOnly(f.purchaseDate))) || !(f.expirationDate === null || (typeof f.expirationDate === 'string' && isValidDateOnly(f.expirationDate))) || typeof f.memo !== 'string' || typeof f.createdAt !== 'string' || typeof f.updatedAt !== 'string') return null;
  const category = migrateCategory(f.category, f.name);
  return { id: f.id, name: f.name, icon: isFoodIconKey(f.icon) ? f.icon : getFoodIcon(f.name, category), category, packageAmount, packageUnit, quantity: f.quantity, location: f.location as FoodLocation, purchaseDate: f.purchaseDate, expirationDate: f.expirationDate, memo: f.memo, createdAt: f.createdAt, updatedAt: f.updatedAt };
}
function validShopping(value: unknown): value is ShoppingItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<ShoppingItem>;
  return typeof item.id === 'string' && typeof item.name === 'string' && typeof item.quantityText === 'string' && typeof item.completed === 'boolean' && typeof item.createdAt === 'string' && typeof item.updatedAt === 'string';
}
export function recoverData(value: unknown): AppData | null {
  if (!value || typeof value !== 'object') return null;
  const data = value as Partial<AppData>;
  const stamp = new Date().toISOString();
  const foodIds = new Set<string>();
  const shoppingIds = new Set<string>();
  const foods = Array.isArray(data.foods) ? data.foods.reduce<Food[]>((result, item) => { const food = migrateFood(item); if (food && !foodIds.has(food.id)) { foodIds.add(food.id); result.push(food); } return result; }, []) : [];
  const shoppingItems = Array.isArray(data.shoppingItems) ? data.shoppingItems.filter(item => validShopping(item) && !shoppingIds.has(item.id) && Boolean(shoppingIds.add(item.id))) : [];
  if (!Array.isArray(data.foods) && !Array.isArray(data.shoppingItems)) return null;
  return { schemaVersion: SCHEMA_VERSION, foods, shoppingItems, settings: { appName: data.settings?.appName || APP_NAME }, initializedAt: typeof data.initializedAt === 'string' ? data.initializedAt : stamp, updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : stamp };
}
let activeLoad: Promise<{ data: AppData; recovered: boolean }> | null = null;

async function readData(): Promise<{ data: AppData; recovered: boolean }> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (raw === null) { const data = createSeedData(); await saveData(data); return { data, recovered: false }; }
  try {
    const parsed: unknown = JSON.parse(raw);
    const recovered = recoverData(parsed);
    if (recovered) {
      const original = parsed as Partial<AppData>;
      const changed = recovered.schemaVersion !== original.schemaVersion || recovered.foods.length !== original.foods?.length || recovered.shoppingItems.length !== original.shoppingItems?.length;
      return { data: recovered, recovered: changed };
    }
  } catch (error) { if (__DEV__) console.warn('저장 데이터 파싱 실패', error); }
  return { data: { ...createSeedData(), foods: [], shoppingItems: [] }, recovered: true };
}
export function loadData(): Promise<{ data: AppData; recovered: boolean }> {
  if (activeLoad) return activeLoad;
  activeLoad = readData().finally(() => { activeLoad = null; });
  return activeLoad;
}
export async function saveData(data: AppData): Promise<void> { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)) }
export async function clearData(): Promise<void> { await AsyncStorage.removeItem(STORAGE_KEY) }
