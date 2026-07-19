import { fireEvent, render } from '@testing-library/react-native';
import { expirationSummary, InventoryAccordion, inventorySummary, sortInventory } from '@/components/inventory-accordion';
import { addDays, toDateOnly } from '@/utils/date';
import { createSeedData } from '@/storage/storage';

describe('냉장고 전체 목록', () => {
  test('만료와 3일 이내 항목을 별도로 집계한다', () => { const seed = createSeedData().foods[0]; const today = toDateOnly(new Date()); expect(expirationSummary([{ ...seed, id: 'expired', expirationDate: addDays(today, -1) }, { ...seed, id: 'd3', expirationDate: addDays(today, 3) }, { ...seed, id: 'd4', expirationDate: addDays(today, 4) }, { ...seed, id: 'none', expirationDate: null }])).toEqual({ expired: 1, withinThreeDays: 1 }); });
  test('위치별 종류 수와 총 수량을 계산한다', () => { const foods = createSeedData().foods; expect(inventorySummary(foods)).toEqual({ kinds: 1, quantity: 3 }); });
  test('만료 우선, 기한 미입력 마지막으로 안정 정렬한다', () => { const seed = createSeedData().foods[0]; const sorted = sortInventory([{ ...seed, id: 'none', name: '가', expirationDate: null }, { ...seed, id: 'expired', name: '나', expirationDate: '2020-01-01' }]); expect(sorted.map(food => food.id)).toEqual(['expired', 'none']); });
  test('아코디언을 펼치고 접으며 aria-expanded를 갱신한다', async () => { const screen = await render(<InventoryAccordion foods={createSeedData().foods} onFood={jest.fn()} />); const fridge = screen.getByLabelText('냉장실 목록'); expect(fridge.props.accessibilityState.expanded).toBe(false); await fireEvent.press(fridge); expect(screen.getByLabelText('냉장실 목록').props.accessibilityState.expanded).toBe(true); });
  test('기존 door 항목을 별도 그룹으로 보존한다', async () => { const food = { ...createSeedData().foods[0], location: 'door' as const }; const screen = await render(<InventoryAccordion foods={[food]} onFood={jest.fn()} />); expect(screen.getByLabelText('기존 문 수납 항목 목록')).toBeTruthy(); });
});
