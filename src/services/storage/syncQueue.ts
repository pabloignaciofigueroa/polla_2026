/**
 * Cola de sincronización offline-first — stub para V2.
 */

export interface QueuedAction {
  id: string;
  type: string;
  payload: unknown;
  attemptedAt?: string;
}

const queue: QueuedAction[] = [];

export const syncQueue = {
  enqueue(action: Omit<QueuedAction, "id">): string {
    const id = crypto.randomUUID();
    queue.push({ id, ...action });
    return id;
  },
  drain(): QueuedAction[] {
    const items = [...queue];
    queue.length = 0;
    return items;
  },
  size(): number {
    return queue.length;
  },
};
