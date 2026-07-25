import { AppData, Food, FoodDraft, Refrigerator, ShoppingItem } from '@/types/models';

export type AppAction =
  | { type: 'replace'; data: AppData }
  | { type: 'addFood'; food: Food }
  | { type: 'updateFood'; id: string; draft: FoodDraft; now: string }
  | { type: 'removeFood'; id: string }
  | { type: 'changeQuantity'; id: string; delta: number; now: string }
  | { type: 'addRefrigerator'; refrigerator: Refrigerator }
  | { type: 'selectRefrigerator'; id: string }
  | { type: 'addShopping'; item: ShoppingItem }
  | { type: 'toggleShopping'; id: string; now: string }
  | { type: 'removeShopping'; id: string }
  | { type: 'clearCompleted' };

export function appReducer(state: AppData, action: AppAction): AppData {
  let next = state;
  switch (action.type) {
    case 'replace': return action.data;
    case 'addFood': next = { ...state, foods: [...state.foods, action.food] }; break;
    case 'updateFood': next = { ...state, foods: state.foods.map(food => food.id === action.id ? { ...food, ...action.draft, refrigeratorId: food.refrigeratorId, name: action.draft.name.trim(), updatedAt: action.now } : food) }; break;
    case 'removeFood': next = { ...state, foods: state.foods.filter(food => food.id !== action.id) }; break;
    case 'changeQuantity': next = { ...state, foods: state.foods.map(food => food.id === action.id ? { ...food, quantity: Math.max(0, Math.min(999, food.quantity + action.delta)), updatedAt: action.now } : food) }; break;
    case 'addRefrigerator':
      if (state.refrigerators.some(item => item.id === action.refrigerator.id)) return state;
      next = { ...state, refrigerators: [...state.refrigerators, action.refrigerator], activeRefrigeratorId: action.refrigerator.id };
      break;
    case 'selectRefrigerator':
      if (!state.refrigerators.some(item => item.id === action.id)) return state;
      next = { ...state, activeRefrigeratorId: action.id };
      break;
    case 'addShopping': next = { ...state, shoppingItems: [...state.shoppingItems, action.item] }; break;
    case 'toggleShopping': next = { ...state, shoppingItems: state.shoppingItems.map(item => item.id === action.id ? { ...item, completed: !item.completed, updatedAt: action.now } : item) }; break;
    case 'removeShopping': next = { ...state, shoppingItems: state.shoppingItems.filter(item => item.id !== action.id) }; break;
    case 'clearCompleted': next = { ...state, shoppingItems: state.shoppingItems.filter(item => !item.completed) }; break;
  }
  return { ...next, updatedAt: new Date().toISOString() };
}
