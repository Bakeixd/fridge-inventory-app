import { fireEvent, render } from '@testing-library/react-native';
import { createSubmissionGuard, FoodFormBody } from '@/components/food-form';
import { createSeedData } from '@/storage/storage';

describe('음식 폼 안정성', () => {
  test('저장 버튼 연속 입력으로 음식을 두 번 등록하지 않는다', () => {
    const onSave = jest.fn(() => true); const guard = createSubmissionGuard();
    guard.run(onSave); guard.run(onSave);
    expect(onSave).toHaveBeenCalledTimes(1);
  });
  test('수정 취소 시 원본 음식 객체를 변경하지 않는다', async () => {
    const food = createSeedData().foods[0]; const before = JSON.stringify(food); const onSave = jest.fn();
    const initial = { name: food.name, icon: food.icon, category: food.category, packageAmount: food.packageAmount, packageUnit: food.packageUnit, quantity: food.quantity, location: food.location, purchaseDate: food.purchaseDate, expirationDate: food.expirationDate, memo: food.memo };
    const screen = await render(<FoodFormBody initial={initial} editing onClose={jest.fn()} onSave={onSave} />);
    await fireEvent.changeText(screen.getByLabelText('음식 이름'), '변경된 이름');
    await fireEvent.press(screen.getByLabelText('취소'));
    expect(JSON.stringify(food)).toBe(before); expect(onSave).not.toHaveBeenCalled();
  });
});
