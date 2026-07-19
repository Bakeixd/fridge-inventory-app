import { SCHEMA_VERSION } from '@/constants/app';
import { createSeedData, recoverData } from '@/storage/storage';

describe('선 아이콘 데이터 마이그레이션', () => {
  test('기존 이모지를 선 아이콘 키로 바꾸면서 음식과 door 위치를 보존한다', () => {
    const seed = createSeedData();
    const legacy = { ...seed.foods[0], name: '우유', icon: '🥛', category: '유제품', location: 'door', memo: '버리지 말 것' };
    const recovered = recoverData({ ...seed, schemaVersion: 2, foods: [legacy] });
    expect(recovered?.schemaVersion).toBe(SCHEMA_VERSION);
    expect(recovered?.foods).toHaveLength(1);
    expect(recovered?.foods[0]).toMatchObject({ icon: 'milk', category: 'dairy', location: 'door', memo: '버리지 말 것', packageAmount: 350 });
  });

  test('이미 직접 선택한 유효 아이콘 키는 그대로 보존한다', () => {
    const seed = createSeedData();
    const recovered = recoverData({ ...seed, schemaVersion: 2, foods: [{ ...seed.foods[0], name: '우유', icon: 'fish' }] });
    expect(recovered?.foods[0].icon).toBe('fish');
  });
});
