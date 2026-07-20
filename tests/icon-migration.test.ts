import { SCHEMA_VERSION } from '@/constants/app';
import { createSeedData, recoverData } from '@/storage/storage';

describe('이모지 데이터 마이그레이션', () => {
  test('이전 데이터의 음식과 door 위치를 보존하며 이모지로 변환한다', () => {
    const seed = createSeedData();
    const legacy = { ...seed.foods[0], name: '우유', icon: 'milk', category: '유제품', location: 'door', memo: '버리지 말 것' };
    const recovered = recoverData({ ...seed, schemaVersion: 3, foods: [legacy] });
    expect(recovered?.schemaVersion).toBe(SCHEMA_VERSION);
    expect(recovered?.foods).toHaveLength(1);
    expect(recovered?.foods[0]).toMatchObject({ icon: '🥛', category: 'dairy', location: 'door', memo: '버리지 말 것', packageAmount: 350 });
  });

  test('기존 사용자가 직접 저장한 이모지는 그대로 보존한다', () => {
    const seed = createSeedData();
    const recovered = recoverData({ ...seed, schemaVersion: 3, foods: [{ ...seed.foods[0], name: '주먹밥', icon: '🍙' }] });
    expect(recovered?.foods[0].icon).toBe('🍙');
  });
});
