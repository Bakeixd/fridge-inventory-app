import { fireEvent, render } from '@testing-library/react-native';
import { FoodCard } from '@/components/food-card';
import { EmptyState } from '@/components/common';
import { createSeedData } from '@/storage/storage';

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
});
