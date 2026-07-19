import { fireEvent, render } from '@testing-library/react-native';
import { createEmptyDraft, createSubmissionGuard, FoodFormBody } from '@/components/food-form';
import { createSeedData } from '@/storage/storage';
import { addDays, toDateOnly } from '@/utils/date';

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
    const initial = { ...createSeedData().foods[0], name: '', icon: 'food' as const, category: 'other' as const, packageAmount: null, packageUnit: null };
    const screen = await render(<FoodFormBody initial={initial} editing={false} onClose={jest.fn()} onSave={jest.fn()} />); await fireEvent.changeText(screen.getByLabelText('음식 이름'), '우유'); expect(screen.getByText('추천: 유제품')).toBeTruthy(); await fireEvent.press(screen.getByLabelText('채소')); await fireEvent.changeText(screen.getByLabelText('음식 이름'), '계란'); expect(screen.getByLabelText('채소').props.accessibilityState.selected).toBe(true);
  });
  test('유통기한이 구입일보다 빠르면 저장하지 않는다', async () => {
    const initial = { ...createSeedData().foods[0], purchaseDate: '2026-07-20', expirationDate: '2026-07-19' }; const onSave = jest.fn(); const screen = await render(<FoodFormBody initial={initial} editing onClose={jest.fn()} onSave={onSave} />); await fireEvent.press(screen.getByLabelText('저장')); expect(screen.getByText('유통기한은 구입일보다 빠를 수 없습니다.')).toBeTruthy(); expect(onSave).not.toHaveBeenCalled();
  });
  test('새 음식은 오늘 구입과 카테고리 추천 유통기한으로 시작한다', () => {
    expect(createEmptyDraft(new Date(2026, 6, 19, 23, 30))).toMatchObject({ purchaseDate: '2026-07-19', expirationDate: '2026-07-26' });
  });
  test('어제 빠른 선택은 로컬 오늘 기준 하루 전을 적용한다', async () => {
    const screen = await render(<FoodFormBody initial={createEmptyDraft()} editing={false} onClose={jest.fn()} onSave={jest.fn()} />);
    await fireEvent.press(screen.getByLabelText('어제'));
    expect(screen.getByLabelText('구입일').props.value).toBe(addDays(toDateOnly(new Date()), -1));
  });
  test('수정 화면은 기존 구입일과 유통기한을 유지한다', async () => {
    const initial = { ...createEmptyDraft(), purchaseDate: '2025-01-02', expirationDate: '2025-03-04' };
    const screen = await render(<FoodFormBody initial={initial} editing onClose={jest.fn()} onSave={jest.fn()} />);
    expect(screen.getByLabelText('구입일').props.value).toBe('2025-01-02');
    expect(screen.getByLabelText('유통기한').props.value).toBe('2025-03-04');
  });
  test('직접 고른 아이콘은 이름 변경에도 유지하고 자동 추천으로 되돌릴 수 있다', async () => {
    const screen = await render(<FoodFormBody initial={createEmptyDraft(new Date(2026, 6, 19))} editing={false} onClose={jest.fn()} onSave={jest.fn()} />);
    await fireEvent.press(screen.getByLabelText('아이콘 직접 선택'));
    await fireEvent.press(screen.getByLabelText('생선 아이콘'));
    await fireEvent.changeText(screen.getByLabelText('음식 이름'), '우유');
    expect(screen.getByLabelText('생선 아이콘').props.accessibilityState.selected).toBe(true);
    await fireEvent.press(screen.getByLabelText('자동 아이콘 다시 적용'));
    expect(screen.getByLabelText('우유 아이콘').props.accessibilityState.selected).toBe(true);
  });
  test('직접 바꾼 유통기한은 이름 변경에도 유지하고 추천을 다시 적용할 수 있다', async () => {
    const screen = await render(<FoodFormBody initial={createEmptyDraft(new Date(2026, 6, 19))} editing={false} onClose={jest.fn()} onSave={jest.fn()} />);
    await fireEvent.changeText(screen.getByLabelText('유통기한'), '2026-08-31');
    await fireEvent.changeText(screen.getByLabelText('음식 이름'), '우유');
    expect(screen.getByLabelText('유통기한').props.value).toBe('2026-08-31');
    await fireEvent.press(screen.getByLabelText('추천 다시 적용'));
    expect(screen.getByLabelText('유통기한').props.value).toBe('2026-07-26');
  });
});
