import {
  FIXTURE_GROUP_ORDER,
  OFFICIAL_FIXTURE,
  getGroupCodeFromFixtureName,
  getTeamIdFromFixtureName,
} from "./officialFixture";

export type GroupCode =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "L";

export interface Group {
  code: GroupCode;
  teamIds: [string, string, string, string];
}

export const GROUP_CODES: GroupCode[] = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
];

export const GROUPS: Group[] = FIXTURE_GROUP_ORDER.map((fixtureGroupName) => {
  const teamIds = OFFICIAL_FIXTURE.groups[fixtureGroupName].map(getTeamIdFromFixtureName);

  return {
    code: getGroupCodeFromFixtureName(fixtureGroupName) as GroupCode,
    teamIds: teamIds as [string, string, string, string],
  };
});

export function getGroup(code: GroupCode): Group {
  const g = GROUPS.find((x) => x.code === code);
  if (!g) throw new Error(`Group ${code} not found`);
  return g;
}

export function getGroupOfTeam(teamId: string): Group | undefined {
  return GROUPS.find((g) => g.teamIds.includes(teamId));
}

/* Asegurar 48 equipos únicos en grupos (validación dev) */
if (import.meta.env?.DEV) {
  const all = GROUPS.flatMap((g) => g.teamIds);
  const set = new Set(all);
  if (set.size !== all.length) {
    // eslint-disable-next-line no-console
    console.warn("[groups] duplicados detectados en GROUPS");
  }
}
