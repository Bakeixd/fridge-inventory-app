export class WriteQueue {
  private tail: Promise<void> = Promise.resolve();
  private pending = 0;

  private onPendingChange: (pending: number) => void;

  constructor(onPendingChange: (pending: number) => void = () => undefined) { this.onPendingChange = onPendingChange; }

  setPendingListener(listener: (pending: number) => void): void { this.onPendingChange = listener; }

  enqueue(operation: () => Promise<void>): Promise<void> {
    this.pending += 1;
    this.onPendingChange(this.pending);
    const result = this.tail.then(operation);
    this.tail = result.catch(() => undefined).finally(() => {
      this.pending -= 1;
      this.onPendingChange(this.pending);
    });
    return result;
  }

  whenIdle(): Promise<void> { return this.tail; }
}
