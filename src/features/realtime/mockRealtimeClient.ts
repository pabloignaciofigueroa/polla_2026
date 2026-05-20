import type { RealtimeClient, RealtimeUpdate } from "./realtimeClient";

export function createMockRealtimeClient(): RealtimeClient {
  const subs = new Map<string, Set<(u: RealtimeUpdate) => void>>();

  return {
    subscribe(channel, onUpdate) {
      let set = subs.get(channel);
      if (!set) {
        set = new Set();
        subs.set(channel, set);
      }
      set.add(onUpdate as (u: RealtimeUpdate) => void);
      return () => set!.delete(onUpdate as (u: RealtimeUpdate) => void);
    },
    async publish(channel, event, payload) {
      const set = subs.get(channel);
      if (!set) return;
      set.forEach((cb) => cb({ channel, event, payload }));
    },
    disconnect() {
      subs.clear();
    },
  };
}
