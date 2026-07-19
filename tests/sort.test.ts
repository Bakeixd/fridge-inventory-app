import { createSeedData } from '@/storage/storage';

test('날짜 후 이름순으로 안정 정렬할 수 있다', () => { const food = createSeedData().foods[0]; const foods = [{ ...food, id: '2', name: '호박', expirationDate: '2026-01-02' }, { ...food, id: '1', name: '가지', expirationDate: '2026-01-02' }, { ...food, id: '3', name: '만료', expirationDate: '2025-01-01' }]; foods.sort((a, b) => (a.expirationDate ?? '').localeCompare(b.expirationDate ?? '') || a.name.localeCompare(b.name, 'ko')); expect(foods.map(item => item.name)).toEqual(['만료', '가지', '호박']); });
