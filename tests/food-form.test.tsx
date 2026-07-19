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
  test('포장 용량 기본값은 숨기고 선택 해제 저장 시 두 값이 null이다', async () => {
    const initial = { ...createSeedData().foods[0], packageAmount: null, packageUnit: null };
    const onSave = jest.fn(() => true); const screen = await render(<FoodFormBody initial={initial} editing={false} onClose={jest.fn()} onSave={onSave} />);
    expect(screen.queryByLabelText('포장 용량')).toBeNull(); await fireEvent.press(screen.getByLabelText('포장 용량 입력')); expect(screen.getByLabelText('포장 용량')).toBeTruthy(); await fireEvent.press(screen.getByLabelText('포장 용량 입력')); await fireEvent.press(screen.getByLabelText('저장'));
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ packageAmount: null, packageUnit: null }));
  });
  test('이름으로 카테고리를 추천하고 수동 선택 후 덮어쓰지 않는다', async () => {
    const initial = { ...createSeedData().foods[0], name: '', icon: '🍴', category: 'other' as const, packageAmount: null, packageUnit: null };
    const screen = await render(<FoodFormBody initial={initial} editing={false} onClose={jest.fn()} onSave={jest.fn()} />); await fireEvent.changeText(screen.getByLabelText('음식 이름'), '우유'); expect(screen.getByText('추천: 유제품')).toBeTruthy(); await fireEvent.press(screen.getByLabelText('채소')); await fireEvent.changeText(screen.getByLabelText('음식 이름'), '계란'); expect(screen.getByLabelText('채소').props.accessibilityState.selected).toBe(true);
  });
  test('유통기한이 구입일보다 빠르면 저장하지 않는다', async () => {
    const initial = { ...createSeedData().foods[0], purchaseDate: '2026-07-20', expirationDate: '2026-07-19' }; const onSave = jest.fn(); const screen = await render(<FoodFormBody initial={initial} editing onClose={jest.fn()} onSave={onSave} />); await fireEvent.press(screen.getByLabelText('저장')); expect(screen.getByText('유통기한은 구입일보다 빠를 수 없습니다.')).toBeTruthy(); expect(onSave).not.toHaveBeenCalled();
  });
});
