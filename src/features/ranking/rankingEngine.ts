/**
 * Constructor de ranking a partir de los breakdowns de scoring.
 */

import type { ParticipantBreakdown } from "@features/scoring/scoringTypes";
import type { Participant } from "@data/secplan/participants";
import type { RankingRow } from "./rankingTypes";

export function buildRanking(
  breakdowns: ParticipantBreakdown[],
  participants: Participant[],
): RankingRow[] {
  const rows = breakdowns.map<RankingRow>((b) => {
    const p = participants.find((x) => x.id === b.participantId);
    return {
      position: 0,
      participantId: b.participantId,
      name: p?.name ?? b.participantId,
      alias: p?.alias ?? "",
      totalPoints: b.total,
      exactCount: b.hits.filter((h) => h.kind === "exact").length,
      loneWolfCount: b.hits.filter((h) => h.kind === "lone-wolf").length,
      trendCount: b.hits.filter((h) => h.kind === "trend").length,
    };
  });

  rows.sort((a, b) => b.totalPoints - a.totalPoints);
  rows.forEach((r, i) => (r.position = i + 1));
  return rows;
}
