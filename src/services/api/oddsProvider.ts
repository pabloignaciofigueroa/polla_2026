import { MOCK_ODDS, type MatchOdds } from "@data/odds/mockOdds";

export async function fetchOdds(): Promise<MatchOdds[]> {
  return MOCK_ODDS;
}
