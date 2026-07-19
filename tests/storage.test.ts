import AsyncStorage from '@react-native-async-storage/async-storage';
import { SCHEMA_VERSION, STORAGE_KEY } from '@/constants/app';
import { createSeedData, loadData, recoverData } from '@/storage/storage';

describe('저장 데이터', () => {
  beforeEach(async () => { await AsyncStorage.clear(); });
  test('정상 데이터를 읽고 예시 데이터는 물만두 하나다', () => { const data = createSeedData(new Date(2026, 6, 19)); expect(recoverData(data)?.foods).toHaveLength(1); expect(data.foods[0]).toMatchObject({ name: '물만두', packageAmount: 350, packageUnit: 'g', quantity: 3 }); });
  test('손상 항목만 버리고 복구한다', () => { const data = createSeedData(); expect(recoverData({ ...data, foods: [...data.foods, { id: 3 }] })?.foods).toHaveLength(1); });
  test('완전히 알 수 없는 구조는 거부한다', () => { expect(recoverData({ hello: 'world' })).toBeNull(); });
  test('동시 최초 로드는 같은 초기화 결과를 공유하고 예시를 한 번만 저장한다', async () => {
    const setItem = jest.spyOn(AsyncStorage, 'setItem');
    const [first, second] = await Promise.all([loadData(), loadData()]);
    expect(first.data.initializedAt).toBe(second.data.initializedAt);
    expect(first.data.foods[0].id).toBe(second.data.foods[0].id);
    expect(setItem).toHaveBeenCalledTimes(1);
  });
  test('기존 사용자 데이터가 있으면 예시 데이터로 덮어쓰지 않는다', async () => {
    const existing = createSeedData(); existing.foods[0].name = '사용자 음식';
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    const result = await loadData();
    expect(result.data.foods[0].name).toBe('사용자 음식');
  });
  test('손상 JSON을 읽어도 원본 저장값을 삭제하지 않는다', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, '{broken');
    const result = await loadData();
    expect(result.recovered).toBe(true);
    expect(await AsyncStorage.getItem(STORAGE_KEY)).toBe('{broken');
  });
  test('schemaVersion 1 음식의 카테고리를 변환하고 음식과 door 위치를 보존한다', () => {
    const data = createSeedData(); const food = { ...data.foods[0], category: '야채', location: 'door', icon: '❓' };
    const recovered = recoverData({ ...data, schemaVersion: 1, foods: [food] });
    expect(recovered?.schemaVersion).toBe(SCHEMA_VERSION); expect(recovered?.foods).toHaveLength(1); expect(recovered?.foods[0]).toMatchObject({ category: 'vegetable', location: 'door', packageAmount: 350, packageUnit: 'g' });
  });
  test('기존 용량 없는 음식은 packageAmount와 packageUnit을 모두 null로 변환한다', () => {
    const data = createSeedData(); const recovered = recoverData({ ...data, schemaVersion: 1, foods: [{ ...data.foods[0], packageAmount: null, packageUnit: 'g' }] });
    expect(recovered?.foods[0]).toMatchObject({ packageAmount: null, packageUnit: null });
  });
});
