import { addDays, daysUntil, ddayText, expirationLevel, expirationStatusText, isValidDateOnly } from '@/utils/date';

describe('날짜 유틸리티', () => {
  test('오늘, 내일, 어제를 정확히 표시한다', () => { expect(ddayText('2026-07-19', '2026-07-19')).toBe('D-DAY'); expect(ddayText('2026-07-20', '2026-07-19')).toBe('D-1'); expect(ddayText('2026-07-18', '2026-07-19')).toBe('D+1'); });
  test('월말과 연말을 넘긴다', () => { expect(addDays('2026-01-31', 1)).toBe('2026-02-01'); expect(addDays('2026-12-31', 1)).toBe('2027-01-01'); });
  test('윤년 2월 29일을 처리한다', () => { expect(isValidDateOnly('2028-02-29')).toBe(true); expect(isValidDateOnly('2027-02-29')).toBe(false); });
  test('기한 미입력과 잘못된 날짜를 처리한다', () => { expect(ddayText(null)).toBe('기한 미입력'); expect(isValidDateOnly('2026-13-40')).toBe(false); });
  test('시간대와 무관하게 날짜 단위 일수를 계산한다', () => expect(daysUntil('2026-03-09', '2026-03-08')).toBe(1));
  test.each([[-1, 'expired'], [0, 'today'], [1, 'urgent'], [2, 'urgent'], [3, 'urgent'], [4, 'free']])('D%p 임계값을 분류한다', (offset, level) => expect(expirationLevel(addDays('2026-07-19', offset), '2026-07-19')).toBe(level));
  test('기한 없음은 none이다', () => expect(expirationLevel(null, '2026-07-19')).toBe('none'));
  test('긴급 상태를 텍스트로도 구분한다', () => { expect(expirationStatusText('2026-07-19', '2026-07-19')).toBe('오늘까지'); expect(expirationStatusText('2026-07-16', '2026-07-19')).toBe('3일 지남'); });
});
