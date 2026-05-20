/**
 * Tipos compartidos por el motor de scoring.
 */

export interface MatchPrediction {
  participantId: string;
  matchId: string;
  homeScore: number;
  awayScore: number;
}

export interface MatchOfficialResult {
  matchId: string;
  homeScore: number;
  awayScore: number;
}

export interface GroupPrediction {
  participantId: string;
  groupCode: string;
  firstPlaceTeamId: string;
  secondPlaceTeamId: string;
}

export interface GroupOfficialResult {
  groupCode: string;
  firstPlaceTeamId: string;
  secondPlaceTeamId: string;
}

export type ScoringHitKind =
  | "exact"
  | "lone-wolf"
  | "trend"
  | "group-first"
  | "group-second"
  | "miss";

export interface ScoringHit {
  matchId?: string;
  groupCode?: string;
  kind: ScoringHitKind;
  points: number;
  rationale: string;
}

export interface ParticipantBreakdown {
  participantId: string;
  total: number;
  hits: ScoringHit[];
}
