/**
 * Anti-copia gate: lógica central que decide cuándo el usuario puede ver
 * predicciones, tendencias o ranking de otros participantes.
 *
 * Regla: el usuario SOLO puede ver contenido ajeno DESPUÉS de haber
 * confirmado sus propias predicciones (confirmedAt + isLocked).
 */

export interface ParticipantState {
  id: string;
  confirmedAt?: string;
  isLocked: boolean;
}

export function isConfirmed(p: ParticipantState | undefined | null): boolean {
  if (!p) return false;
  return Boolean(p.confirmedAt) && p.isLocked === true;
}

export function canViewOtherPredictions(p: ParticipantState | undefined | null): boolean {
  return isConfirmed(p);
}

export function canViewCommunityTrends(p: ParticipantState | undefined | null): boolean {
  return isConfirmed(p);
}

export function canViewFullRanking(p: ParticipantState | undefined | null): boolean {
  return isConfirmed(p);
}
