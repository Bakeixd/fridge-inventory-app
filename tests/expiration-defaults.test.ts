import { recommendedExpirationDate, recommendedExpirationDays } from '@/features/foods/expiration-defaults';

describe('유통기한 추천 기본값', () => {
  test.each([
    ['frozen', 180], ['dairy', 7], ['egg', 21], ['meat', 3],
    ['seafood', 2], ['vegetable', 7], ['other', 7],
  ] as const)('%s 카테고리에 %i일을 추천한다', (category, days) => {
    expect(recommendedExpirationDays('', category)).toBe(days);
  });

  test('이름의 구체적인 규칙을 카테고리보다 우선한다', () => {
    expect(recommendedExpirationDays('냉동 물만두', 'other')).toBe(180);
    expect(recommendedExpirationDays('고등어', 'frozen')).toBe(2);
  });

  test('날짜 전용 문자열로 월말과 윤년을 안전하게 더한다', () => {
    expect(recommendedExpirationDate('두부', 'tofuBean', '2024-02-28')).toBe('2024-03-04');
    expect(recommendedExpirationDate('소고기', 'meat', '2026-12-30')).toBe('2027-01-02');
  });

  test('구입일이 없거나 잘못되면 추천일도 비운다', () => {
    expect(recommendedExpirationDate('우유', 'dairy', null)).toBeNull();
    expect(recommendedExpirationDate('우유', 'dairy', '2026-02-30')).toBeNull();
  });
});
