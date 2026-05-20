/**
 * Switch entre backend mock (localStorage) y supabase real.
 * Lee env.PUBLIC_BACKEND_MODE.
 */

export type BackendMode = "mock" | "supabase";

export function getBackendMode(): BackendMode {
  const mode = import.meta.env.PUBLIC_BACKEND_MODE;
  return mode === "supabase" ? "supabase" : "mock";
}

export const IS_MOCK_BACKEND = getBackendMode() === "mock";
