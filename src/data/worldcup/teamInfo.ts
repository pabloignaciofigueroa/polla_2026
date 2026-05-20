import { TEAMS } from "./teams";

export interface TeamInfo {
  coach: string;
  keyPlayers: string[];
  probableLineup: string[];
  style: string;
  status: "confirmada" | "referencial" | "por confirmar";
}

const STYLE_BY_CONFEDERATION: Record<string, string> = {
  UEFA: "Equipo competitivo, con estructura tactica y buena gestion de ritmos.",
  CONMEBOL: "Equipo intenso, con oficio competitivo y duelos fuertes en mediocampo.",
  CONCACAF: "Equipo directo, fisico y con energia para partidos de alta exposicion.",
  AFC: "Equipo disciplinado, ordenado y peligroso cuando encuentra transiciones.",
  CAF: "Equipo fisico, veloz y con capacidad para romper partidos abiertos.",
  OFC: "Equipo compacto, combativo y enfocado en sostener el partido.",
};

export const TEAM_INFO: Record<string, TeamInfo> = Object.fromEntries(
  TEAMS.map((team) => [
    team.id,
    {
      coach: "Por confirmar",
      keyPlayers: ["Por confirmar"],
      probableLineup: ["Por confirmar"],
      style: STYLE_BY_CONFEDERATION[team.confederation],
      status: "referencial",
    },
  ]),
);

export function getTeamInfo(teamId: string): TeamInfo {
  return TEAM_INFO[teamId] ?? {
    coach: "Por confirmar",
    keyPlayers: ["Por confirmar"],
    probableLineup: ["Por confirmar"],
    style: "Informacion referencial pendiente de confirmacion.",
    status: "por confirmar",
  };
}
