/**
 * Cuotas decimales mock por partido (1X2).
 * Generadas de manera determinista a partir del fifaRank de cada equipo.
 *
 * Cuanto menor el rank → mejor el equipo → cuota más baja.
 * El margen de casa se suma artificialmente para que la probabilidad supere 1.
 */

import { MATCHES } from "../worldcup/matches";
import { getTeam } from "../worldcup/teams";

export interface MatchOdds {
  matchId: string;
  homeWin: number;
  draw: number;
  awayWin: number;
  over25: number;
  under25: number;
}

function rankBaseline(rank: number | undefined): number {
  // Convierte rank FIFA en un score 0..100 (mayor = mejor)
  if (rank === undefined) return 25;
  return Math.max(0, 100 - rank);
}

function decimalFromProbability(p: number): number {
  if (p <= 0) return 999;
  // margen casa ~6%
  return Math.round((1 / p) * 0.94 * 100) / 100;
}

export const MOCK_ODDS: MatchOdds[] = MATCHES.map((m) => {
  const home = getTeam(m.homeTeamId);
  const away = getTeam(m.awayTeamId);
  const hScore = rankBaseline(home?.fifaRank) + 6; // ventaja localía leve
  const aScore = rankBaseline(away?.fifaRank);
  const total = hScore + aScore;

  let homeWinP = hScore / total;
  let awayWinP = aScore / total;
  // Empate: 25% base, sube cuando son parejos
  const closeness = 1 - Math.abs(homeWinP - awayWinP);
  const drawP = 0.18 + closeness * 0.18;

  // renormalizar
  const sum = homeWinP + awayWinP + drawP;
  homeWinP = homeWinP / sum;
  awayWinP = awayWinP / sum;
  const finalDraw = drawP / sum;

  // Over/under 2.5 — favorece over si equipos rankean alto
  const offense = (hScore + aScore) / 200;
  const over25P = Math.min(0.75, 0.35 + offense * 0.45);
  const under25P = 1 - over25P;

  return {
    matchId: m.id,
    homeWin: decimalFromProbability(homeWinP),
    draw: decimalFromProbability(finalDraw),
    awayWin: decimalFromProbability(awayWinP),
    over25: decimalFromProbability(over25P),
    under25: decimalFromProbability(under25P),
  };
});

export function getOdds(matchId: string): MatchOdds | undefined {
  return MOCK_ODDS.find((o) => o.matchId === matchId);
}
