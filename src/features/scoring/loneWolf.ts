/**
 * Detector de "Lone Wolf": un participante es lobo solitario cuando es el
 * único que predijo el marcador EXACTO de un partido específico.
 *
 * Importante: si dos personas aciertan el mismo marcador, NINGUNA es lone wolf.
 */

import type { MatchOfficialResult, MatchPrediction } from "./scoringTypes";

interface Args {
  participantId: string;
  matchId: string;
  predictions: MatchPrediction[];
  official: MatchOfficialResult;
}

export function isLoneWolfFor(args: Args): boolean {
  const { participantId, matchId, predictions, official } = args;

  const exacts = predictions.filter(
    (p) =>
      p.matchId === matchId &&
      p.homeScore === official.homeScore &&
      p.awayScore === official.awayScore,
  );

  return exacts.length === 1 && exacts[0]!.participantId === participantId;
}
