/**
 * Reglas oficiales de scoring SECPLAN 2026.
 * IMPORTANTE: Lone Wolf SUSTITUYE el puntaje de exacto, no se suma.
 */

export interface ScoringRule {
  id: string;
  label: string;
  description: string;
  points: number;
}

export const SCORING_RULES: ScoringRule[] = [
  {
    id: "exact",
    label: "Resultado exacto",
    description: "Aciertas marcador y ganador.",
    points: 3,
  },
  {
    id: "trend",
    label: "Tendencia correcta",
    description: "Aciertas ganador o empate (pero no marcador).",
    points: 1,
  },
  {
    id: "lone-wolf",
    label: "The Lone Wolf",
    description: "Eres el único que acierta el marcador exacto. Sustituye los 3 pts del exacto por 5.",
    points: 5,
  },
  {
    id: "group-first",
    label: "1° de grupo",
    description: "Acertaste quién sale 1° de un grupo.",
    points: 1,
  },
  {
    id: "group-second",
    label: "2° de grupo",
    description: "Acertaste quién sale 2° de un grupo.",
    points: 3,
  },
];
