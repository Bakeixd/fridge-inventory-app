import { fireEvent, render } from '@testing-library/react-native';
import { InventoryDrawer } from '@/components/inventory-drawer';
import { createSeedData } from '@/storage/storage';

describe('전체 재고 드로어', () => {
  test('열린 드로어에 목록을 표시하고 닫기 버튼과 바깥 영역으로 닫는다', async () => {
    const onClose = jest.fn();
    const screen = await render(<InventoryDrawer visible foods={createSeedData().foods} onClose={onClose} onFood={jest.fn()} />);
    expect(screen.getByText('냉장고 전체 목록')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('목록 닫기'));
    await fireEvent.press(screen.getByLabelText('전체 목록 닫기'));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  test('음식 행을 선택하면 드로어를 닫고 상세 선택을 전달한다', async () => {
    const onClose = jest.fn(); const onFood = jest.fn(); const food = createSeedData().foods[0];
    const screen = await render(<InventoryDrawer visible foods={[food]} onClose={onClose} onFood={onFood} />);
    await fireEvent.press(screen.getByLabelText('물만두 상세 보기'));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onFood).toHaveBeenCalledWith(food);
  });
});
