import { MATCHES, type MatchEntry } from "@data/worldcup/matches";

export async function fetchFixture(): Promise<MatchEntry[]> {
  return MATCHES;
}
