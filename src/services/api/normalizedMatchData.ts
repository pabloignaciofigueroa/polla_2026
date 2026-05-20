/**
 * Forma común para data normalizada de partidos provenientes de cualquier API externa.
 */

export interface NormalizedMatch {
  externalId: string;
  homeTeamCode: string;
  awayTeamCode: string;
  kickoffAt: string;
  status: "scheduled" | "live" | "finished";
  homeScore?: number;
  awayScore?: number;
}
