/**
 * Re-export del store Zustand para mantener la convención del documento.
 * La implementación vive en src/stores/predictionStore.ts.
 */
export {
  usePredictionStore,
  type UserPredictionState,
  type MatchPredictionEntry,
  type GroupPredictionEntry,
} from "@stores/predictionStore";
