/**
 * Mapa declarativo: para cada ruta/feature decide si requiere confirmación.
 * Importado por las views para mostrar gate o contenido.
 */

export type GateKey =
  | "ranking-table"
  | "ranking-other-predictions"
  | "stats-community-trends"
  | "match-community-trend"
  | "admin-access";

export interface VisibilityRule {
  key: GateKey;
  requiresConfirmed: boolean;
  blockedMessage: string;
  ctaLabel: string;
  ctaHref: string;
}

export const VISIBILITY_RULES: Record<GateKey, VisibilityRule> = {
  "ranking-table": {
    key: "ranking-table",
    requiresConfirmed: true,
    blockedMessage:
      "Confirma tus predicciones para ver el ranking completo. La idea es que apuestes a ciegas, mundialero.",
    ctaLabel: "Ir a predicciones",
    ctaHref: "/predicciones",
  },
  "ranking-other-predictions": {
    key: "ranking-other-predictions",
    requiresConfirmed: true,
    blockedMessage:
      "Las predicciones de los otros se desbloquean cuando confirmes las tuyas.",
    ctaLabel: "Confirmar primero",
    ctaHref: "/predicciones",
  },
  "stats-community-trends": {
    key: "stats-community-trends",
    requiresConfirmed: true,
    blockedMessage: "Las tendencias comunitarias aparecen tras tu confirmación.",
    ctaLabel: "Ir a predicciones",
    ctaHref: "/predicciones",
  },
  "match-community-trend": {
    key: "match-community-trend",
    requiresConfirmed: true,
    blockedMessage: "Predice primero y desbloquea la tendencia del partido.",
    ctaLabel: "Predecir",
    ctaHref: "/predicciones",
  },
  "admin-access": {
    key: "admin-access",
    requiresConfirmed: false,
    blockedMessage: "",
    ctaLabel: "",
    ctaHref: "",
  },
};
