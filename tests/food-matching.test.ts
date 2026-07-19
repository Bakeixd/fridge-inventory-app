import { getFoodIcon, isValidFoodEmoji, normalizeFoodEmoji } from '@/utils/food-icon';

describe('음식 이모지 매칭', () => {
  test.each([
    ['물만두', '🥟'], ['우유', '🥛'], ['계란', '🥚'], ['달걀', '🥚'],
    ['소고기', '🥩'], ['고등어', '🐟'], ['당근', '🥕'],
  ])('%s에 알맞은 이모지를 선택한다', (name, icon) => expect(getFoodIcon(name, null)).toBe(icon));
  test('구체적인 음식 키워드가 냉동 분류보다 우선한다', () => expect(getFoodIcon(' 냉동 새우 ', 'frozen')).toBe('🍤'));
  test('이름을 모르면 카테고리 fallback을 사용한다', () => expect(getFoodIcon('처음 보는 제품', 'dairy')).toBe('🥛'));
  test('카테고리도 없으면 일반 fallback을 사용한다', () => expect(getFoodIcon('처음 보는 제품')).toBe('🍽️'));
  test('기존 사용자 이모지는 그대로 보존한다', () => expect(normalizeFoodEmoji('🍙', '주먹밥', 'readyMeal')).toBe('🍙'));
  test('이전 선 아이콘 키는 대응 이모지로 마이그레이션한다', () => expect(normalizeFoodEmoji('milk', '우유', 'dairy')).toBe('🥛'));
  test('단일 음식 이모지만 유효하다', () => { expect(isValidFoodEmoji('🥟')).toBe(true); expect(isValidFoodEmoji('not-emoji')).toBe(false); });
});
