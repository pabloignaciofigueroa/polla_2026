/**
 * Conversión de cuotas decimales a probabilidades normalizadas (sin margen de casa).
 *
 * probabilidad implícita = 1 / cuota
 * luego se renormaliza para que sumen 1 (eliminar el "overround" de la casa).
 */

export function normalizeImpliedProbabilities(decimalOdds: number[]): number[] {
  if (decimalOdds.length === 0) return [];
  const raw = decimalOdds.map((o) => (o > 0 ? 1 / o : 0));
  const total = raw.reduce((acc, p) => acc + p, 0);
  if (total <= 0) return decimalOdds.map(() => 0);
  return raw.map((p) => p / total);
}

export interface NormalizedTriplet {
  home: number;
  draw: number;
  away: number;
}

export function tripletFromOdds(homeOdd: number, drawOdd: number, awayOdd: number): NormalizedTriplet {
  const [home, draw, away] = normalizeImpliedProbabilities([homeOdd, drawOdd, awayOdd]);
  return { home: home!, draw: draw!, away: away! };
}
