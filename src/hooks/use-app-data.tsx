import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { appReducer } from '@/features/foods/reducer';
import { validateFood } from '@/features/foods/validation';
import { clearData, createId, createSeedData, loadData, saveData } from '@/storage/storage';
import { WriteQueue } from '@/storage/write-queue';
import { AppData, Food, FoodDraft, ShoppingItem } from '@/types/models';

interface AppContextValue {
  data: AppData | null; loading: boolean; saving: boolean; error: string | null;
  addFood(draft: FoodDraft): boolean; updateFood(id: string, draft: FoodDraft): boolean;
  removeFood(id: string): void; changeQuantity(id: string, delta: number): void;
  addRefrigerator(name: string): boolean; selectRefrigerator(id: string): void;
  addShopping(name: string, quantityText: string): boolean; toggleShopping(id: string): void;
  removeShopping(id: string): void; clearCompleted(): void; resetSeed(): Promise<void>; deleteAll(): Promise<void>; retry(): void;
}
const AppContext = createContext<AppContextValue | null>(null);

export function AppDataProvider({ children }: PropsWithChildren) {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef<AppData | null>(null);
  const mounted = useRef(true);
  const [queue] = useState(() => new WriteQueue());

  useEffect(() => {
    queue.setPendingListener(pending => { if (mounted.current) setSaving(pending > 0); });
    return () => { mounted.current = false; queue.setPendingListener(() => undefined); };
  }, [queue]);

  const initialize = useCallback(() => {
    setLoading(true); setError(null);
    loadData().then(({ data: loaded, recovered }) => {
      if (!mounted.current) return;
      latest.current = loaded; setData(loaded);
      if (recovered) setError('저장 데이터 일부를 불러오지 못해 안전한 값으로 복구했습니다.');
    }).catch(cause => { if (__DEV__) console.warn(cause); if (mounted.current) setError('저장 데이터를 불러오지 못했습니다. 다시 시도해 주세요.'); }).finally(() => { if (mounted.current) setLoading(false); });
  }, []);
  useEffect(() => {
    loadData().then(({ data: loaded, recovered }) => {
      if (!mounted.current) return;
      latest.current = loaded; setData(loaded);
      if (recovered) setError('저장 데이터 일부를 불러오지 못해 안전한 값으로 복구했습니다.');
    }).catch(cause => {
      if (__DEV__) console.warn(cause);
      if (mounted.current) setError('저장 데이터를 불러오지 못했습니다. 다시 시도해 주세요.');
    }).finally(() => { if (mounted.current) setLoading(false); });
  }, []);

  const commit = useCallback((action: Parameters<typeof appReducer>[1]) => {
    if (!latest.current) return;
    const next = appReducer(latest.current, action);
    latest.current = next; setData(next);
    void queue.enqueue(() => saveData(next)).catch(cause => {
      if (__DEV__) console.warn('저장 실패', cause);
      if (mounted.current) setError('변경사항 저장에 실패했습니다. 최신 상태를 다시 저장해 주세요.');
    });
  }, [queue]);

  const addFood = (draft: FoodDraft) => {
    if (Object.keys(validateFood(draft)).length) return false;
    const stamp = new Date().toISOString();
    if (!latest.current) return false;
    const food: Food = { ...draft, name: draft.name.trim(), id: createId(), refrigeratorId: latest.current.activeRefrigeratorId, createdAt: stamp, updatedAt: stamp };
    commit({ type: 'addFood', food }); return true;
  };
  const updateFood = (id: string, draft: FoodDraft) => { if (Object.keys(validateFood(draft)).length) return false; commit({ type: 'updateFood', id, draft, now: new Date().toISOString() }); return true; };
  const addShopping = (name: string, quantityText: string) => {
    const trimmed = name.trim(); if (!trimmed) return false;
    const stamp = new Date().toISOString(); const item: ShoppingItem = { id: createId(), name: trimmed, quantityText: quantityText.trim(), completed: false, createdAt: stamp, updatedAt: stamp };
    commit({ type: 'addShopping', item }); return true;
  };
  const addRefrigerator = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed || !latest.current || latest.current.refrigerators.some(item => item.name.toLocaleLowerCase('ko') === trimmed.toLocaleLowerCase('ko'))) return false;
    commit({ type: 'addRefrigerator', refrigerator: { id: createId(), name: trimmed, createdAt: new Date().toISOString() } });
    return true;
  };
  const replacePersisted = async (next: AppData, clearFirst = false) => {
    latest.current = next; if (mounted.current) setData(next);
    await queue.enqueue(async () => { if (clearFirst) await clearData(); await saveData(next); });
    if (mounted.current) setError(null);
  };
  const resetSeed = async () => { try { await replacePersisted(createSeedData()); } catch { if (mounted.current) { setError('초기화 상태를 저장하지 못했습니다. 다시 저장해 주세요.'); Alert.alert('초기화 실패', '저장소에 데이터를 쓸 수 없습니다. 최신 화면 상태를 유지합니다.'); } } };
  const deleteAll = async () => { const blank = createSeedData(); blank.foods = []; try { await replacePersisted(blank, true); } catch { if (mounted.current) { setError('삭제 상태를 저장하지 못했습니다. 다시 저장해 주세요.'); Alert.alert('삭제 실패', '저장소의 데이터를 삭제할 수 없습니다. 최신 화면 상태를 유지합니다.'); } } };
  const retry = () => { if (!latest.current) { initialize(); return; } void queue.enqueue(() => saveData(latest.current as AppData)).then(() => { if (mounted.current) setError(null); }).catch(cause => { if (__DEV__) console.warn('재저장 실패', cause); if (mounted.current) setError('최신 상태를 저장하지 못했습니다. 다시 시도해 주세요.'); }); };

  return <AppContext.Provider value={{ data, loading, saving, error, addFood, updateFood, removeFood: id => commit({ type: 'removeFood', id }), changeQuantity: (id, delta) => commit({ type: 'changeQuantity', id, delta, now: new Date().toISOString() }), addRefrigerator, selectRefrigerator: id => commit({ type: 'selectRefrigerator', id }), addShopping, toggleShopping: id => commit({ type: 'toggleShopping', id, now: new Date().toISOString() }), removeShopping: id => commit({ type: 'removeShopping', id }), clearCompleted: () => commit({ type: 'clearCompleted' }), resetSeed, deleteAll, retry }}>{children}</AppContext.Provider>;
}
export function useAppData(): AppContextValue { const context = useContext(AppContext); if (!context) throw new Error('AppDataProvider가 필요합니다.'); return context; }
