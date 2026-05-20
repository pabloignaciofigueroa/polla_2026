/**
 * Bloqueo de predicciones tras confirmación.
 */

import type { UserPredictionState } from "@stores/predictionStore";

export function lockPredictions(state: UserPredictionState): UserPredictionState {
  return {
    ...state,
    confirmedAt: new Date().toISOString(),
    isLocked: true,
  };
}

export function unlockPredictions(state: UserPredictionState): UserPredictionState {
  return {
    ...state,
    confirmedAt: undefined,
    isLocked: false,
  };
}

export function isLocked(state: UserPredictionState): boolean {
  return state.isLocked === true && Boolean(state.confirmedAt);
}
