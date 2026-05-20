/**
 * Snapshots históricos de odds — stub para futuro registro en Supabase.
 */

import type { MatchOdds } from "./mockOdds";

export interface OddsSnapshot extends MatchOdds {
  provider: string;
  capturedAt: string;
}

export const ODDS_SNAPSHOTS: OddsSnapshot[] = [];
