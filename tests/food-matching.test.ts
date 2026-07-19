import { migrateCategory, recommendCategory } from '@/features/foods/category';
import { getFoodIcon } from '@/utils/food-icon';

describe('음식 아이콘 매칭', () => {
  test.each([['물만두', '🥟'], ['우유', '🥛'], ['달걀', '🥚'], ['소고기', '🥩'], ['고등어', '🐟'], ['당근', '🥕']])('%s에 알맞은 아이콘을 선택한다', (name, icon) => expect(getFoodIcon(name, null)).toBe(icon));
  test('구체적인 식품 키워드가 냉동 표현보다 우선한다', () => expect(getFoodIcon(' 냉동 새우 ', 'frozen')).toBe('🍤'));
  test('이름을 모르면 카테고리 fallback을 사용한다', () => expect(getFoodIcon('처음 보는 식품', 'dairy')).toBe('🥛'));
  test('카테고리도 없으면 일반 fallback을 사용한다', () => expect(getFoodIcon('처음 보는 식품')).toBe('🍴'));
});

describe('카테고리 추천과 변환', () => {
  test.each([['당근', 'vegetable'], ['계란', 'egg'], ['우유', 'dairy'], ['소고기', 'meat'], ['생선', 'seafood'], ['물만두', 'frozen']])('%s의 카테고리를 추천한다', (name, category) => expect(recommendCategory(name)).toBe(category));
  test('기존 한국어 카테고리를 변환하고 알 수 없는 값은 other로 둔다', () => { expect(migrateCategory('야채')).toBe('vegetable'); expect(migrateCategory('육류')).toBe('meat'); expect(migrateCategory('알 수 없음', '정체불명')).toBe('other'); });
});
