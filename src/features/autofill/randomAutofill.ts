/**
 * Auto-relleno random "creíble".
 * Distribución pobreana (mu=1.15) → favorece marcadores bajos, permite sorpresas.
 * Cero dependencias.
 */

import type { MatchEntry } from "@data/worldcup/matches";

export interface SuggestedScore {
  matchId: string;
  homeScore: number;
  awayScore: number;
  confidence: number;
  mode: "random";
  rationale: string;
}

function poissonSample(lambda: number, rng: () => number = Math.random): number {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= rng();
  } while (p > L);
  return k - 1;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export interface RandomOptions {
  /** Función random (para tests deterministas) */
  rng?: () => number;
  /** Media de goles por equipo (default 1.15) */
  lambda?: number;
  /** Probabilidad de "sorpresa" (marcador alto). Default 0.06 */
  surpriseProbability?: number;
}

export function randomScoreForMatch(
  match: MatchEntry,
  opts: RandomOptions = {},
): SuggestedScore {
  const rng = opts.rng ?? Math.random;
  const lambda = opts.lambda ?? 1.15;
  const surprise = opts.surpriseProbability ?? 0.06;

  const isSurprise = rng() < surprise;
  const adjLambda = isSurprise ? lambda * 2.4 : lambda;

  const homeAdvantage = 0.12;
  const home = clamp(poissonSample(adjLambda * (1 + homeAdvantage), rng), 0, 7);
  const away = clamp(poissonSample(adjLambda, rng), 0, 7);

  return {
    matchId: match.id,
    homeScore: home,
    awayScore: away,
    confidence: 0.2,
    mode: "random",
    rationale: isSurprise
      ? "¡Sorpresa! marcador alto generado al azar."
      : "Marcador random con distribución pobreana baja.",
  };
}

export function randomFillBatch(
  matches: MatchEntry[],
  opts: RandomOptions = {},
): SuggestedScore[] {
  return matches.map((m) => randomScoreForMatch(m, opts));
}
