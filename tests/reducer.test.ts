import { appReducer } from '@/features/foods/reducer';
import { createSeedData } from '@/storage/storage';

describe('음식 상태', () => {
  test('추가, 수정, 삭제를 처리한다', () => { const state = createSeedData(new Date(2026, 0, 1)); const food = { ...state.foods[0], id: 'new' }; const added = appReducer(state, { type: 'addFood', food }); expect(added.foods).toHaveLength(2); const updated = appReducer(added, { type: 'updateFood', id: 'new', draft: { ...food, name: ' 달걀 ' }, now: 'now' }); expect(updated.foods[1].name).toBe('달걀'); expect(appReducer(updated, { type: 'removeFood', id: 'new' }).foods).toHaveLength(1); });
  test('수량은 0~999를 넘지 않고 소수가 되지 않는다', () => { const state = createSeedData(); const id = state.foods[0].id; const zero = appReducer(state, { type: 'changeQuantity', id, delta: -9999, now: 'now' }); expect(zero.foods[0].quantity).toBe(0); const max = appReducer(zero, { type: 'changeQuantity', id, delta: 9999, now: 'now' }); expect(max.foods[0].quantity).toBe(999); });
  test('연속 업데이트가 최신 상태를 기반으로 한다', () => { const state = createSeedData(); const id = state.foods[0].id; const once = appReducer(state, { type: 'changeQuantity', id, delta: 1, now: 'a' }); const twice = appReducer(once, { type: 'changeQuantity', id, delta: 1, now: 'b' }); expect(twice.foods[0].quantity).toBe(5); });
});
