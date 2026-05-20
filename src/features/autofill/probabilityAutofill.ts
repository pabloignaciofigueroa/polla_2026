/**
 * Auto-relleno estadístico basado en probabilidades de cuotas mock.
 *
 * Algoritmo:
 *  1. Convierte cuotas 1X2 a probabilidad normalizada.
 *  2. Elige una tendencia (home/draw/away) muestreando por su probabilidad.
 *  3. Asigna goles según una distribución pobreana ajustada por over25.
 *  4. Asegura que el marcador respete la tendencia elegida.
 */

import type { MatchEntry } from "@data/worldcup/matches";
import { getOdds } from "@data/odds/mockOdds";
import { tripletFromOdds } from "./oddsToProbability";

export interface ProbabilityScore {
  matchId: string;
  homeScore: number;
  awayScore: number;
  confidence: number;
  mode: "probability";
  rationale: string;
}

interface Options {
  rng?: () => number;
}

function poissonSample(lambda: number, rng: () => number): number {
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

function pickOutcome(home: number, draw: number, _away: number, rng: () => number): "home" | "draw" | "away" {
  const r = rng();
  if (r < home) return "home";
  if (r < home + draw) return "draw";
  return "away";
}

export function probabilityScoreForMatch(
  match: MatchEntry,
  opts: Options = {},
): ProbabilityScore {
  const rng = opts.rng ?? Math.random;
  const odds = getOdds(match.id);

  if (!odds) {
    return {
      matchId: match.id,
      homeScore: 1,
      awayScore: 1,
      confidence: 0,
      mode: "probability",
      rationale: "Sin cuotas disponibles, marcador neutro.",
    };
  }

  const probs = tripletFromOdds(odds.homeWin, odds.draw, odds.awayWin);
  const outcome = pickOutcome(probs.home, probs.draw, probs.away, rng);

  // Promedio esperado de goles ajustado por over25
  const overProb = 1 / Math.max(odds.over25, 1.01);
  const totalLambda = 1.6 + overProb * 1.4; // entre ~1.6 y ~3.0
  const homeShare =
    outcome === "home"
      ? 0.62
      : outcome === "away"
        ? 0.38
        : 0.5;

  let homeG = clamp(Math.round(poissonSample(totalLambda * homeShare, rng)), 0, 6);
  let awayG = clamp(Math.round(poissonSample(totalLambda * (1 - homeShare), rng)), 0, 6);

  // Enforce outcome (sin romper realidad: ajuste mínimo)
  if (outcome === "home" && homeG <= awayG) homeG = awayG + 1;
  if (outcome === "away" && awayG <= homeG) awayG = homeG + 1;
  if (outcome === "draw") {
    const avg = Math.round((homeG + awayG) / 2);
    homeG = clamp(avg, 0, 5);
    awayG = homeG;
  }

  const winnerProb =
    outcome === "home" ? probs.home : outcome === "away" ? probs.away : probs.draw;

  return {
    matchId: match.id,
    homeScore: homeG,
    awayScore: awayG,
    confidence: Math.round(winnerProb * 100) / 100,
    mode: "probability",
    rationale:
      outcome === "draw"
        ? `Empate predicho — probabilidad ${(winnerProb * 100).toFixed(0)}%.`
        : `${outcome === "home" ? "Local" : "Visitante"} favorito — probabilidad ${(winnerProb * 100).toFixed(0)}%.`,
  };
}

export function probabilityFillBatch(matches: MatchEntry[], opts: Options = {}): ProbabilityScore[] {
  return matches.map((m) => probabilityScoreForMatch(m, opts));
}
