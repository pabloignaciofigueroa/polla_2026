/**
 * Interface común para clientes realtime (mock o supabase real).
 */

export interface RealtimeUpdate<T = unknown> {
  channel: string;
  event: string;
  payload: T;
}

export interface RealtimeClient {
  subscribe<T = unknown>(channel: string, onUpdate: (u: RealtimeUpdate<T>) => void): () => void;
  publish<T = unknown>(channel: string, event: string, payload: T): Promise<void>;
  disconnect(): void;
}
