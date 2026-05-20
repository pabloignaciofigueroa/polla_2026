/**
 * Stub Supabase realtime — se implementará en V2 cuando haya backend real.
 */

import type { RealtimeClient } from "./realtimeClient";

export function createSupabaseRealtimeClient(): RealtimeClient {
  // eslint-disable-next-line no-console
  console.warn("[realtime] Supabase realtime no implementado (V2).");
  return {
    subscribe: () => () => {},
    publish: async () => {},
    disconnect: () => {},
  };
}
