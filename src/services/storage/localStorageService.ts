/**
 * Wrapper seguro sobre localStorage con namespace.
 */

const NAMESPACE = "secplan2026";

function key(k: string): string {
  return `${NAMESPACE}::${k}`;
}

function hasWindow(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export const localStorageService = {
  get<T>(k: string, fallback: T): T {
    if (!hasWindow()) return fallback;
    try {
      const raw = window.localStorage.getItem(key(k));
      if (raw == null) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },
  set<T>(k: string, value: T): void {
    if (!hasWindow()) return;
    try {
      window.localStorage.setItem(key(k), JSON.stringify(value));
    } catch {
      /* silencioso */
    }
  },
  remove(k: string): void {
    if (!hasWindow()) return;
    try {
      window.localStorage.removeItem(key(k));
    } catch {
      /* silencioso */
    }
  },
};
