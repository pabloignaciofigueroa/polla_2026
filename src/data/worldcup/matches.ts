import type { GroupCode } from "./groups";
import {
  OFFICIAL_FIXTURE,
  getGroupCodeFromFixtureName,
  getTeamIdFromFixtureName,
  getVenueIdFromFixtureLocation,
} from "./officialFixture";

export type MatchStage = "group" | "ro32" | "ro16" | "qf" | "sf" | "final" | "third";

export interface MatchEntry {
  id: string;
  matchNumber: number;
  groupCode?: GroupCode;
  stage: MatchStage;
  homeTeamId: string;
  awayTeamId: string;
  /** ISO date string en hora Chile (America/Santiago) */
  kickoffAt: string;
  venueId: string;
  status: "scheduled" | "live" | "finished";
  officialHomeScore?: number;
  officialAwayScore?: number;
}

export const MATCHES: MatchEntry[] = OFFICIAL_FIXTURE.matches.map((fixtureMatch) => ({
  id: `M${fixtureMatch.matchNumber.toString().padStart(3, "0")}`,
  matchNumber: fixtureMatch.matchNumber,
  groupCode: getGroupCodeFromFixtureName(fixtureMatch.group) as GroupCode,
  stage: "group",
  homeTeamId: getTeamIdFromFixtureName(fixtureMatch.homeTeam),
  awayTeamId: getTeamIdFromFixtureName(fixtureMatch.awayTeam),
  kickoffAt: fixtureMatch.dateChile,
  venueId: getVenueIdFromFixtureLocation(fixtureMatch.location),
  status: fixtureMatch.status,
  ...(fixtureMatch.homeTeamScore !== null ? { officialHomeScore: fixtureMatch.homeTeamScore } : {}),
  ...(fixtureMatch.awayTeamScore !== null ? { officialAwayScore: fixtureMatch.awayTeamScore } : {}),
}));

export function getMatchesByGroup(code: GroupCode): MatchEntry[] {
  return MATCHES.filter((m) => m.groupCode === code);
}

export function getMatch(id: string): MatchEntry | undefined {
  return MATCHES.find((m) => m.id === id);
}

export function getFeaturedMatch(): MatchEntry {
  // Para "Partido de la fecha" — el primer partido sin jugar
  const next = MATCHES.find((m) => m.status === "scheduled");
  return next ?? MATCHES[0]!;
}
