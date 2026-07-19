import { migrateCategory, recommendCategory } from '@/features/foods/category';
import { getFoodIcon } from '@/utils/food-icon';

describe('음식 선 아이콘 매칭', () => {
  test.each([
    ['물만두', 'dumpling'], ['우유', 'milk'], ['계란', 'egg'], ['달걀', 'egg'],
    ['소고기', 'meat'], ['고등어', 'fish'], ['당근', 'carrot'],
  ])('%s에 알맞은 아이콘 키를 선택한다', (name, icon) => expect(getFoodIcon(name, null)).toBe(icon));

  test('구체적인 음식 키워드가 냉동 분류보다 우선한다', () => {
    expect(getFoodIcon(' 냉동 새우 ', 'frozen')).toBe('shrimp');
  });

  test('이름을 모르면 카테고리 fallback을 사용한다', () => {
    expect(getFoodIcon('처음 보는 제품', 'dairy')).toBe('milk');
  });

  test('카테고리도 없으면 일반 fallback을 사용한다', () => {
    expect(getFoodIcon('처음 보는 제품')).toBe('food');
  });
});

describe('카테고리 추천과 변환', () => {
  test.each([
    ['당근', 'vegetable'], ['계란', 'egg'], ['우유', 'dairy'],
    ['소고기', 'meat'], ['생선', 'seafood'], ['물만두', 'frozen'],
  ])('%s의 카테고리를 추천한다', (name, category) => expect(recommendCategory(name)).toBe(category));

  test('기존 한국어 카테고리를 변환하고 모르는 값은 other로 둔다', () => {
    expect(migrateCategory('야채')).toBe('vegetable');
    expect(migrateCategory('육류')).toBe('meat');
    expect(migrateCategory('처음봄', '정체불명')).toBe('other');
  });
});
