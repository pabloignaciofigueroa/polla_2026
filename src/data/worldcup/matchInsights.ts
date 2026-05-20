import type { MatchEntry } from "./matches";
import { getTeam } from "./teams";

export interface MatchInsight {
  summary: string;
  tone: "Partido parejo" | "Favorito leve" | "Duelo ofensivo" | "Partido clave";
  recommendedMode: "manual" | "estadistico" | "random";
  notes: string[];
}

export function getMatchInsight(match: MatchEntry): MatchInsight {
  const home = getTeam(match.homeTeamId);
  const away = getTeam(match.awayTeamId);
  const rankGap =
    home?.fifaRank && away?.fifaRank ? Math.abs(home.fifaRank - away.fifaRank) : null;

  const tone: MatchInsight["tone"] =
    match.matchNumber === 1
      ? "Partido clave"
      : rankGap === null || rankGap <= 8
        ? "Partido parejo"
        : rankGap <= 22
          ? "Favorito leve"
          : "Duelo ofensivo";

  return {
    summary:
      match.matchNumber === 1
        ? "Partido inaugural de alta exposicion. Conviene no sobrerreaccionar: pesa el contexto y la tension del debut."
        : tone === "Partido parejo"
          ? "Cruce equilibrado. Un empate o margen corto tiene sentido como punto de partida."
          : tone === "Favorito leve"
            ? "Hay una ventaja relativa para uno de los equipos, pero el fixture todavia deja espacio para sorpresa."
            : "Partido con potencial de goles si el primer tanto abre rapido el tramite.",
    tone,
    recommendedMode: tone === "Partido parejo" ? "manual" : "estadistico",
    notes: [
      "Alineaciones y DT quedan por confirmar antes del torneo.",
      "Usa estos datos como apoyo, no como resultado definitivo.",
    ],
  };
}
