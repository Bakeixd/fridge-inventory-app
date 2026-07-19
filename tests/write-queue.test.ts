import { WriteQueue } from '@/storage/write-queue';

function deferred() {
  let resolve!: () => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<void>((ok, fail) => { resolve = ok; reject = fail; });
  return { promise, resolve, reject };
}

describe('저장 쓰기 큐', () => {
  test('오래된 저장이 끝난 뒤 최신 저장을 실행해 최신 상태를 마지막에 남긴다', async () => {
    const first = deferred(); const writes: string[] = []; const queue = new WriteQueue(() => undefined);
    const oldWrite = queue.enqueue(async () => { await first.promise; writes.push('old'); });
    const latestWrite = queue.enqueue(async () => { writes.push('latest'); });
    expect(writes).toEqual([]);
    first.resolve(); await Promise.all([oldWrite, latestWrite]);
    expect(writes).toEqual(['old', 'latest']);
  });
  test('초기화도 앞선 저장 뒤에 실행되어 이전 저장이 데이터를 복구하지 못한다', async () => {
    const first = deferred(); let stored = ''; const queue = new WriteQueue(() => undefined);
    const oldWrite = queue.enqueue(async () => { await first.promise; stored = 'old'; });
    const reset = queue.enqueue(async () => { stored = 'reset'; });
    first.resolve(); await Promise.all([oldWrite, reset]);
    expect(stored).toBe('reset');
  });
  test('저장 실패가 큐를 막지 않아 최신 상태 재저장이 가능하다', async () => {
    const queue = new WriteQueue(() => undefined); const writes: string[] = [];
    await expect(queue.enqueue(async () => { throw new Error('disk full'); })).rejects.toThrow('disk full');
    await queue.enqueue(async () => { writes.push('retry-latest'); });
    expect(writes).toEqual(['retry-latest']);
  });
  test('여러 작업이 남아 있는 동안 pending은 0이 되지 않는다', async () => {
    const first = deferred(); const pending: number[] = []; const queue = new WriteQueue(value => pending.push(value));
    const one = queue.enqueue(() => first.promise); const two = queue.enqueue(async () => undefined);
    first.resolve(); await Promise.all([one, two]);
    expect(pending).toEqual([1, 2, 1, 0]);
  });
});
