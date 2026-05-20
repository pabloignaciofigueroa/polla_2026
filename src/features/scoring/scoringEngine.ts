/**
 * Motor de scoring SECPLAN 2026.
 *
 * Reglas:
 *  - Resultado EXACTO: 3 puntos.
 *  - The Lone Wolf: 5 puntos (SUSTITUYE los 3, no se suma).
 *  - Tendencia correcta (sin marcador): 1 punto.
 *  - 1° de grupo correcto: 1 punto.
 *  - 2° de grupo correcto: 3 puntos.
 *
 * Función pura: solo recibe inputs y devuelve un breakdown. Cero side-effects.
 */

import { isLoneWolfFor } from "./loneWolf";
import type {
  GroupOfficialResult,
  GroupPrediction,
  MatchOfficialResult,
  MatchPrediction,
  ParticipantBreakdown,
  ScoringHit,
} from "./scoringTypes";

export const POINTS = {
  exact: 3,
  loneWolf: 5,
  trend: 1,
  groupFirst: 1,
  groupSecond: 3,
} as const;

type Outcome = "home" | "draw" | "away";

function getOutcome(home: number, away: number): Outcome {
  if (home > away) return "home";
  if (home < away) return "away";
  return "draw";
}

export interface ScoreContext {
  participantId: string;
  matchPredictions: MatchPrediction[];      // de ESTE participante
  groupPredictions: GroupPrediction[];      // de ESTE participante
  allMatchPredictions: MatchPrediction[];   // de todos (para Lone Wolf)
  officialResults: MatchOfficialResult[];
  officialGroupResults: GroupOfficialResult[];
}

export function scoreParticipant(ctx: ScoreContext): ParticipantBreakdown {
  const hits: ScoringHit[] = [];

  for (const prediction of ctx.matchPredictions) {
    const official = ctx.officialResults.find((r) => r.matchId === prediction.matchId);
    if (!official) {
      // Partido aún no jugado, sin puntos pero registramos miss
      continue;
    }

    const exact =
      prediction.homeScore === official.homeScore &&
      prediction.awayScore === official.awayScore;

    if (exact) {
      const loneWolf = isLoneWolfFor({
        participantId: ctx.participantId,
        matchId: prediction.matchId,
        predictions: ctx.allMatchPredictions,
        official,
      });

      if (loneWolf) {
        hits.push({
          matchId: prediction.matchId,
          kind: "lone-wolf",
          points: POINTS.loneWolf,
          rationale: `Lobo solitario en ${prediction.matchId}: marcador ${prediction.homeScore}-${prediction.awayScore} único.`,
        });
      } else {
        hits.push({
          matchId: prediction.matchId,
          kind: "exact",
          points: POINTS.exact,
          rationale: `Exacto: ${prediction.homeScore}-${prediction.awayScore}.`,
        });
      }
      continue;
    }

    const predOutcome = getOutcome(prediction.homeScore, prediction.awayScore);
    const realOutcome = getOutcome(official.homeScore, official.awayScore);

    if (predOutcome === realOutcome) {
      hits.push({
        matchId: prediction.matchId,
        kind: "trend",
        points: POINTS.trend,
        rationale: `Tendencia ${realOutcome === "draw" ? "empate" : realOutcome} correcta.`,
      });
    } else {
      hits.push({
        matchId: prediction.matchId,
        kind: "miss",
        points: 0,
        rationale: `Predijo ${prediction.homeScore}-${prediction.awayScore}, real ${official.homeScore}-${official.awayScore}.`,
      });
    }
  }

  // Grupos
  for (const gp of ctx.groupPredictions) {
    const real = ctx.officialGroupResults.find((g) => g.groupCode === gp.groupCode);
    if (!real) continue;
    if (gp.firstPlaceTeamId === real.firstPlaceTeamId) {
      hits.push({
        groupCode: gp.groupCode,
        kind: "group-first",
        points: POINTS.groupFirst,
        rationale: `1° del grupo ${gp.groupCode} correcto: ${gp.firstPlaceTeamId}.`,
      });
    }
    if (gp.secondPlaceTeamId === real.secondPlaceTeamId) {
      hits.push({
        groupCode: gp.groupCode,
        kind: "group-second",
        points: POINTS.groupSecond,
        rationale: `2° del grupo ${gp.groupCode} correcto: ${gp.secondPlaceTeamId}.`,
      });
    }
  }

  const total = hits.reduce((sum, h) => sum + h.points, 0);

  return {
    participantId: ctx.participantId,
    total,
    hits,
  };
}

export function scoreAllParticipants(
  participantIds: string[],
  allMatchPredictions: MatchPrediction[],
  allGroupPredictions: GroupPrediction[],
  officialResults: MatchOfficialResult[],
  officialGroupResults: GroupOfficialResult[],
): ParticipantBreakdown[] {
  return participantIds.map((pid) =>
    scoreParticipant({
      participantId: pid,
      matchPredictions: allMatchPredictions.filter((p) => p.participantId === pid),
      groupPredictions: allGroupPredictions.filter((g) => g.participantId === pid),
      allMatchPredictions,
      officialResults,
      officialGroupResults,
    }),
  );
}
