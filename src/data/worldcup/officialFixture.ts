import fixtureData from "../../../polla_secplan_fixture_fase_grupos_mundial_2026.json";
import { getTeamByJsonName } from "./teams";

export type FixtureGroupName =
  | "Group A"
  | "Group B"
  | "Group C"
  | "Group D"
  | "Group E"
  | "Group F"
  | "Group G"
  | "Group H"
  | "Group I"
  | "Group J"
  | "Group K"
  | "Group L";

export interface OfficialFixtureMatch {
  matchNumber: number;
  roundNumber: number;
  stage: string;
  group: FixtureGroupName;
  dateUtc: string;
  dateChile: string;
  timeChile: string;
  location: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamScore: number | null;
  awayTeamScore: number | null;
  status: "scheduled" | "live" | "finished";
}

export interface OfficialFixtureData {
  competition: string;
  version: string;
  scope: string;
  groups: Record<FixtureGroupName, [string, string, string, string]>;
  matches: OfficialFixtureMatch[];
}

export const OFFICIAL_FIXTURE = fixtureData as OfficialFixtureData;

export const FIXTURE_GROUP_ORDER: FixtureGroupName[] = [
  "Group A",
  "Group B",
  "Group C",
  "Group D",
  "Group E",
  "Group F",
  "Group G",
  "Group H",
  "Group I",
  "Group J",
  "Group K",
  "Group L",
];

const GROUP_CODE_BY_FIXTURE_NAME: Record<FixtureGroupName, string> = {
  "Group A": "A",
  "Group B": "B",
  "Group C": "C",
  "Group D": "D",
  "Group E": "E",
  "Group F": "F",
  "Group G": "G",
  "Group H": "H",
  "Group I": "I",
  "Group J": "J",
  "Group K": "K",
  "Group L": "L",
};

const VENUE_ID_BY_FIXTURE_LOCATION: Record<string, string> = {
  "Atlanta Stadium": "ATL",
  "BC Place Vancouver": "VAN",
  "Boston Stadium": "BOS",
  "Dallas Stadium": "DAL",
  "Guadalajara Stadium": "GDL",
  "Houston Stadium": "HOU",
  "Kansas City Stadium": "KCY",
  "Los Angeles Stadium": "LAX",
  "Mexico City Stadium": "MEX",
  "Miami Stadium": "MIA",
  "Monterrey Stadium": "MTY",
  "New York/New Jersey Stadium": "NYC",
  "Philadelphia Stadium": "PHL",
  "San Francisco Bay Area Stadium": "SFO",
  "Seattle Stadium": "SEA",
  "Toronto Stadium": "TOR",
};

export function getGroupCodeFromFixtureName(groupName: FixtureGroupName): string {
  return GROUP_CODE_BY_FIXTURE_NAME[groupName];
}

export function getTeamIdFromFixtureName(teamName: string): string {
  const team = getTeamByJsonName(teamName);
  if (!team) {
    throw new Error(`Fixture team not found in TEAMS: ${teamName}`);
  }
  return team.id;
}

export function getVenueIdFromFixtureLocation(location: string): string {
  const venueId = VENUE_ID_BY_FIXTURE_LOCATION[location];
  if (!venueId) {
    throw new Error(`Fixture venue not found in STADIUMS: ${location}`);
  }
  return venueId;
}
