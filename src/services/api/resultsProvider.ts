/**
 * Proveedor de resultados oficiales — V1 lee de localStorage / mockBackend.
 * V2 enchufa API real vía SSR endpoint.
 */

import type { NormalizedMatch } from "./normalizedMatchData";

export async function fetchOfficialResults(): Promise<NormalizedMatch[]> {
  return [];
}
