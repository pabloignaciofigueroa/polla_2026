/**
 * Módulo de datos de equipos — Mundial 2026.
 *
 * Fuente: src/data/equipos_mundial_2026_info.json (48 selecciones)
 * Assets: public/assets/equipos/optimized/{id}.webp + {id}@2x.webp + {id}.png (fallback)
 *
 * Consumido por: EquiposView, TeamGrid, TeamCard, TeamDetailPanel.
 * Helpers `findTeamByName` y `getTeamById` quedan listos para integraciones
 * futuras (briefing en Predicciones, fight card en Partido Fecha).
 */

import raw from "./equipos_mundial_2026_info.json";
import { GROUPS, type GroupCode } from "./worldcup/groups";
import { TEAMS as WORLD_CUP_TEAMS } from "./worldcup/teams";

export type Confederacion = "UEFA" | "CONMEBOL" | "CAF" | "AFC" | "CONCACAF" | "OFC";

export interface TeamEspecial {
  tipo: string;
  fortaleza: string;
  riesgo: string;
  jugadores_clave_mencionados: string[];
  tags: string[];
  tono_visual: string;
  uso_recomendado: string[];
}

export interface Team {
  id: string;
  seleccion: string;
  confederacion: Confederacion;
  categoria_fuente: string;
  formaciones: string[];
  titulo: string;
  informacion_secundaria: string;
  informacion_terciaria: string;
  especial: TeamEspecial;
  /** Asset principal en WebP (~30–60KB). */
  image: string;
  /** Asset @2x para retina/panel. */
  imageRetina: string;
  /** Fallback PNG para navegadores sin WebP. */
  fallbackImage: string;
  /** Glow derivado del tono visual del equipo (CSS color). */
  toneGlow: string;
  /** True cuando `uso_recomendado` lista "favorito" o variantes. */
  esFavorito: boolean;
  /** Grupo mundialista A-L segun fixture oficial. */
  groupCode: GroupCode;
}

interface RawTeam {
  id: string;
  seleccion: string;
  confederacion: string;
  categoria_fuente: string;
  formaciones: string[];
  titulo: string;
  informacion_secundaria: string;
  informacion_terciaria: string;
  especial: TeamEspecial;
}

const ASSET_BASE = "/assets/equipos/optimized";

/**
 * Mapeo `tono_visual` → CSS glow. Las palabras clave del tono visual se buscan
 * en el string del JSON (case-insensitive). El primer match gana.
 */
const TONE_COLOR_MAP: ReadonlyArray<readonly [string, string]> = [
  ["rojo", "rgba(255, 80, 80, 0.55)"],
  ["caliente", "rgba(255, 130, 60, 0.55)"],
  ["intenso", "rgba(255, 122, 26, 0.55)"],
  ["fuego", "rgba(255, 80, 60, 0.6)"],
  ["letal", "rgba(255, 90, 90, 0.6)"],
  ["azul", "rgba(80, 140, 255, 0.55)"],
  ["frío", "rgba(140, 180, 255, 0.5)"],
  ["seguro", "rgba(140, 180, 255, 0.5)"],
  ["nórdico", "rgba(180, 220, 255, 0.5)"],
  ["naranja", "rgba(255, 160, 60, 0.55)"],
  ["caribeño", "rgba(255, 200, 60, 0.55)"],
  ["dorado", "rgba(255, 209, 102, 0.6)"],
  ["campeón", "rgba(255, 215, 100, 0.6)"],
  ["premium", "rgba(220, 200, 160, 0.55)"],
  ["icónico", "rgba(255, 170, 80, 0.55)"],
  ["elegante", "rgba(200, 200, 255, 0.5)"],
  ["técnico", "rgba(160, 200, 255, 0.5)"],
  ["preciso", "rgba(180, 220, 255, 0.5)"],
  ["verde", "rgba(80, 220, 130, 0.55)"],
  ["celeste", "rgba(120, 200, 240, 0.55)"],
  ["violeta", "rgba(180, 130, 255, 0.5)"],
  ["maduro", "rgba(180, 200, 200, 0.45)"],
  ["sobrio", "rgba(180, 180, 200, 0.45)"],
  ["ordenado", "rgba(160, 200, 220, 0.5)"],
  ["rudo", "rgba(180, 100, 80, 0.55)"],
  ["duro", "rgba(150, 90, 80, 0.55)"],
  ["explosivo", "rgba(255, 140, 80, 0.6)"],
  ["caótico", "rgba(255, 200, 80, 0.55)"],
  ["brillante", "rgba(255, 230, 120, 0.6)"],
  ["moderno", "rgba(140, 220, 255, 0.55)"],
  ["veloz", "rgba(100, 230, 220, 0.55)"],
  ["eléctrico", "rgba(0, 229, 255, 0.55)"],
  ["atlético", "rgba(140, 220, 180, 0.5)"],
  ["resistente", "rgba(180, 180, 200, 0.5)"],
  ["defensivo", "rgba(160, 160, 200, 0.45)"],
  ["compacto", "rgba(160, 180, 200, 0.45)"],
];

const FALLBACK_TONE = "rgba(255, 209, 102, 0.5)";

const WORLD_CUP_TEAM_ALIAS_BY_SELECTION: Record<string, string> = {
  [normalize("Turquía")]: "TUR",
  [normalize("República Checa")]: "CZE",
  [normalize("Costa de Marfil")]: "CIV",
  [normalize("RD del Congo")]: "COD",
  [normalize("Congo RD")]: "COD",
  [normalize("Catar")]: "QAT",
  [normalize("Qatar")]: "QAT",
  [normalize("Países Bajos")]: "NED",
};

function pickTone(tonoVisual: string): string {
  const lower = tonoVisual.toLowerCase();
  for (const [keyword, color] of TONE_COLOR_MAP) {
    if (lower.includes(keyword)) return color;
  }
  return FALLBACK_TONE;
}

function detectFavorito(usoRecomendado: string[]): boolean {
  return usoRecomendado.some((tag) =>
    /favorito/i.test(tag) || /favorito_/i.test(tag) || /candidato/i.test(tag),
  );
}

function decorate(raw: RawTeam): Team {
  const id = raw.id;
  return {
    ...raw,
    confederacion: raw.confederacion as Confederacion,
    image: `${ASSET_BASE}/${id}.webp`,
    imageRetina: `${ASSET_BASE}/${id}@2x.webp`,
    fallbackImage: `${ASSET_BASE}/${id}.png`,
    toneGlow: pickTone(raw.especial.tono_visual),
    esFavorito: detectFavorito(raw.especial.uso_recomendado),
    groupCode: getGroupCodeForSelection(raw.seleccion),
  };
}

const dataset = raw as unknown as { equipos: RawTeam[] };

export const teams: readonly Team[] = Object.freeze(
  dataset.equipos.map(decorate),
);

export const TOTAL_EQUIPOS = teams.length;

export function getTeamById(id: string): Team | undefined {
  return teams.find((t) => t.id === id);
}

export function getTeamsByConfederacion(c: Confederacion): Team[] {
  return teams.filter((t) => t.confederacion === c);
}

export function getTeamsByCategoria(categoria: string): Team[] {
  return teams.filter((t) => t.categoria_fuente === categoria);
}

/** Búsqueda fuzzy por nombre — útil para cruzar con fixtures de partidos. */
export function findTeamByName(name: string): Team | undefined {
  const normalized = normalize(name);
  return teams.find(
    (t) => normalize(t.seleccion) === normalized || t.id === normalized,
  );
}

function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getGroupCodeForSelection(selection: string): GroupCode {
  const aliasId = WORLD_CUP_TEAM_ALIAS_BY_SELECTION[normalize(selection)];
  const worldCupTeam = aliasId
    ? WORLD_CUP_TEAMS.find((team) => team.id === aliasId)
    : WORLD_CUP_TEAMS.find(
    (team) => normalize(team.name) === normalize(selection),
  );
  const group = worldCupTeam
    ? GROUPS.find((g) => g.teamIds.includes(worldCupTeam.id))
    : undefined;

  if (!group) {
    throw new Error(`Group not found for equipos dataset selection: ${selection}`);
  }

  return group.code;
}

/** Lista única de confederaciones presentes (para chips de filtro). */
export const CONFEDERACIONES: readonly Confederacion[] = Object.freeze(
  Array.from(new Set(teams.map((t) => t.confederacion))) as Confederacion[],
);

/** Lista única de categorías (Anfitriones, Europa, Sudamérica, África, Asia, etc). */
export const CATEGORIAS: readonly string[] = Object.freeze(
  Array.from(new Set(teams.map((t) => t.categoria_fuente))),
);
