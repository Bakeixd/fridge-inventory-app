import { act, fireEvent, render } from '@testing-library/react-native';
import { FoodCard } from '@/components/food-card';
import { EmptyState } from '@/components/common';
import { createSeedData } from '@/storage/storage';
import { Refrigerator } from '@/components/refrigerator';
import { layout } from '@/styles/tokens';
import { addDays, toDateOnly } from '@/utils/date';

describe('핵심 UI', () => {
  test('초기 물만두 카드에 350g × 3을 표시하고 선택할 수 있다', async () => {
    const onPress = jest.fn();
    const food = createSeedData(new Date(2026, 6, 19)).foods[0];
    const screen = await render(<FoodCard food={food} onPress={onPress} />);
    expect(screen.getByText('물만두')).toBeTruthy();
    expect(screen.getByText('350g × 3')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('데이터가 없을 때 빈 상태를 표시한다', async () => {
    expect((await render(<EmptyState message="등록된 음식이 없습니다." />)).getByText('등록된 음식이 없습니다.')).toBeTruthy();
  });
  test('웹 앱 콘텐츠 최대 너비는 768px이다', () => { expect(layout.maxWidth).toBe(768); });
  test('냉동실 음식은 아이콘 버튼으로 표시하고 focus로 정보를 연다', async () => {
    const food = createSeedData().foods[0]; const screen = await render(<Refrigerator foods={[food]} onFood={jest.fn()} />); const tile = screen.root?.queryAll(item => typeof item.props.onFocus === 'function').find(item => String(item.props.accessibilityLabel).includes('물만두'));
    expect(tile).toBeTruthy(); if (!tile) throw new Error('음식 타일을 찾지 못했습니다.'); expect(screen.queryByText('물만두')).toBeNull(); await act(() => tile.props.onFocus()); expect(screen.getByText('물만두')).toBeTruthy();
  });
  test('용량 없는 음식의 정보 팝업에는 포장 용량 행이 없다', async () => {
    const food = { ...createSeedData().foods[0], packageAmount: null, packageUnit: null }; const screen = await render(<Refrigerator foods={[food]} onFood={jest.fn()} />); const tile = screen.root?.queryAll(item => typeof item.props.onFocus === 'function').find(item => String(item.props.accessibilityLabel).includes('물만두')); if (!tile) throw new Error('음식 타일을 찾지 못했습니다.'); await act(() => tile.props.onFocus()); expect(screen.getByText('물만두')).toBeTruthy(); expect(screen.queryByText(/포장 용량/)).toBeNull();
  });
  test.each([[3, 'D-3'], [0, '오늘까지'], [-1, '만료']])('유통기한 %p일 상태를 타일에 텍스트로 표시한다', async (offset, label) => {
    const food = { ...createSeedData().foods[0], expirationDate: addDays(toDateOnly(new Date()), offset), quantity: 3 };
    const screen = await render(<Refrigerator foods={[food]} onFood={jest.fn()} />);
    expect(screen.getByText(label)).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
  });
});
