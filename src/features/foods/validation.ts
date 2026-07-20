import { FOOD_CATEGORIES, LOCATIONS, PACKAGE_UNITS } from '@/constants/app';
import { FoodDraft } from '@/types/models';
import { isValidDateOnly } from '@/utils/date';
import { isValidFoodEmoji } from '@/utils/food-icon';

export type FoodErrors = Partial<Record<keyof FoodDraft, string>>;
export function validateFood(draft: FoodDraft): FoodErrors {
  const errors: FoodErrors = {};
  const name = draft.name.trim();
  if (!name) errors.name = '음식 이름을 입력해 주세요.';
  else if (name.length > 40) errors.name = '음식 이름은 40자 이하로 입력해 주세요.';
  if (!isValidFoodEmoji(draft.icon)) errors.icon = '음식 이모지는 하나의 짧은 이모지로 입력해 주세요.';
  if (draft.packageAmount !== null && (!Number.isFinite(draft.packageAmount) || draft.packageAmount <= 0)) errors.packageAmount = '포장 용량은 0보다 큰 숫자여야 합니다.';
  if ((draft.packageAmount === null) !== (draft.packageUnit === null)) errors.packageUnit = '포장 용량과 단위를 함께 입력해 주세요.';
  if (!Number.isInteger(draft.quantity) || draft.quantity < 0 || draft.quantity > 999) errors.quantity = '수량은 0~999 사이의 정수여야 합니다.';
  if (!LOCATIONS.includes(draft.location)) errors.location = '보관 위치를 선택해 주세요.';
  if (draft.packageUnit !== null && !PACKAGE_UNITS.includes(draft.packageUnit)) errors.packageUnit = '올바른 단위를 선택해 주세요.';
  if (!FOOD_CATEGORIES.includes(draft.category)) errors.category = '카테고리를 선택해 주세요.';
  if (draft.purchaseDate && !isValidDateOnly(draft.purchaseDate)) errors.purchaseDate = '날짜는 YYYY-MM-DD 형식이어야 합니다.';
  if (draft.expirationDate && !isValidDateOnly(draft.expirationDate)) errors.expirationDate = '날짜는 YYYY-MM-DD 형식이어야 합니다.';
  if (draft.purchaseDate && draft.expirationDate && isValidDateOnly(draft.purchaseDate) && isValidDateOnly(draft.expirationDate) && draft.expirationDate < draft.purchaseDate) errors.expirationDate = '유통기한은 구입일보다 빠를 수 없습니다.';
  if (draft.memo.length > 300) errors.memo = '메모는 300자 이하로 입력해 주세요.';
  return errors;
}
