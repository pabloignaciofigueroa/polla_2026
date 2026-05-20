/**
 * Mundial FIFA 2026 — 48 selecciones reales según fixture oficial Polla SECPLAN.
 * Fuente: polla_secplan_fixture_fase_grupos_mundial_2026.json
 */

export type Confederation = "UEFA" | "CONMEBOL" | "CONCACAF" | "AFC" | "CAF" | "OFC";

export interface Team {
  /** Código interno 3 letras */
  id: string;
  code: string;
  /** Nombre en español para UI */
  name: string;
  /** Abreviado UI */
  shortName: string;
  /** Nombre tal como aparece en el JSON oficial — para matching de partidos */
  jsonName: string;
  flagEmoji: string;
  confederation: Confederation;
  fifaRank?: number;
  isHost?: boolean;
}

export const TEAMS: Team[] = [
  // Anfitriones CONCACAF
  { id: "MEX", code: "MEX", name: "México", shortName: "MEX", jsonName: "Mexico", flagEmoji: "🇲🇽", confederation: "CONCACAF", isHost: true, fifaRank: 14 },
  { id: "USA", code: "USA", name: "Estados Unidos", shortName: "USA", jsonName: "USA", flagEmoji: "🇺🇸", confederation: "CONCACAF", isHost: true, fifaRank: 16 },
  { id: "CAN", code: "CAN", name: "Canadá", shortName: "CAN", jsonName: "Canada", flagEmoji: "🇨🇦", confederation: "CONCACAF", isHost: true, fifaRank: 41 },

  // CONCACAF
  { id: "PAN", code: "PAN", name: "Panamá", shortName: "PAN", jsonName: "Panama", flagEmoji: "🇵🇦", confederation: "CONCACAF", fifaRank: 36 },
  { id: "HAI", code: "HAI", name: "Haití", shortName: "HAI", jsonName: "Haiti", flagEmoji: "🇭🇹", confederation: "CONCACAF", fifaRank: 80 },
  { id: "CUW", code: "CUW", name: "Curazao", shortName: "CUW", jsonName: "Curaçao", flagEmoji: "🇨🇼", confederation: "CONCACAF", fifaRank: 82 },

  // CONMEBOL
  { id: "ARG", code: "ARG", name: "Argentina", shortName: "ARG", jsonName: "Argentina", flagEmoji: "🇦🇷", confederation: "CONMEBOL", fifaRank: 3 },
  { id: "BRA", code: "BRA", name: "Brasil", shortName: "BRA", jsonName: "Brazil", flagEmoji: "🇧🇷", confederation: "CONMEBOL", fifaRank: 5 },
  { id: "URU", code: "URU", name: "Uruguay", shortName: "URU", jsonName: "Uruguay", flagEmoji: "🇺🇾", confederation: "CONMEBOL", fifaRank: 13 },
  { id: "COL", code: "COL", name: "Colombia", shortName: "COL", jsonName: "Colombia", flagEmoji: "🇨🇴", confederation: "CONMEBOL", fifaRank: 12 },
  { id: "ECU", code: "ECU", name: "Ecuador", shortName: "ECU", jsonName: "Ecuador", flagEmoji: "🇪🇨", confederation: "CONMEBOL", fifaRank: 23 },
  { id: "PAR", code: "PAR", name: "Paraguay", shortName: "PAR", jsonName: "Paraguay", flagEmoji: "🇵🇾", confederation: "CONMEBOL", fifaRank: 38 },

  // UEFA
  { id: "ESP", code: "ESP", name: "España", shortName: "ESP", jsonName: "Spain", flagEmoji: "🇪🇸", confederation: "UEFA", fifaRank: 1 },
  { id: "FRA", code: "FRA", name: "Francia", shortName: "FRA", jsonName: "France", flagEmoji: "🇫🇷", confederation: "UEFA", fifaRank: 2 },
  { id: "ENG", code: "ENG", name: "Inglaterra", shortName: "ING", jsonName: "England", flagEmoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", confederation: "UEFA", fifaRank: 4 },
  { id: "POR", code: "POR", name: "Portugal", shortName: "POR", jsonName: "Portugal", flagEmoji: "🇵🇹", confederation: "UEFA", fifaRank: 6 },
  { id: "NED", code: "NED", name: "Países Bajos", shortName: "HOL", jsonName: "Netherlands", flagEmoji: "🇳🇱", confederation: "UEFA", fifaRank: 7 },
  { id: "BEL", code: "BEL", name: "Bélgica", shortName: "BEL", jsonName: "Belgium", flagEmoji: "🇧🇪", confederation: "UEFA", fifaRank: 8 },
  { id: "GER", code: "GER", name: "Alemania", shortName: "ALE", jsonName: "Germany", flagEmoji: "🇩🇪", confederation: "UEFA", fifaRank: 9 },
  { id: "CRO", code: "CRO", name: "Croacia", shortName: "CRO", jsonName: "Croatia", flagEmoji: "🇭🇷", confederation: "UEFA", fifaRank: 11 },
  { id: "SUI", code: "SUI", name: "Suiza", shortName: "SUI", jsonName: "Switzerland", flagEmoji: "🇨🇭", confederation: "UEFA", fifaRank: 19 },
  { id: "AUT", code: "AUT", name: "Austria", shortName: "AUT", jsonName: "Austria", flagEmoji: "🇦🇹", confederation: "UEFA", fifaRank: 22 },
  { id: "TUR", code: "TUR", name: "Türkiye", shortName: "TUR", jsonName: "Türkiye", flagEmoji: "🇹🇷", confederation: "UEFA", fifaRank: 26 },
  { id: "NOR", code: "NOR", name: "Noruega", shortName: "NOR", jsonName: "Norway", flagEmoji: "🇳🇴", confederation: "UEFA", fifaRank: 28 },
  { id: "SWE", code: "SWE", name: "Suecia", shortName: "SUE", jsonName: "Sweden", flagEmoji: "🇸🇪", confederation: "UEFA", fifaRank: 30 },
  { id: "SCO", code: "SCO", name: "Escocia", shortName: "ESC", jsonName: "Scotland", flagEmoji: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", confederation: "UEFA", fifaRank: 39 },
  { id: "CZE", code: "CZE", name: "Chequia", shortName: "CHE", jsonName: "Czechia", flagEmoji: "🇨🇿", confederation: "UEFA", fifaRank: 43 },
  { id: "BIH", code: "BIH", name: "Bosnia y Herzegovina", shortName: "BIH", jsonName: "Bosnia and Herzegovina", flagEmoji: "🇧🇦", confederation: "UEFA", fifaRank: 75 },

  // AFC
  { id: "JPN", code: "JPN", name: "Japón", shortName: "JAP", jsonName: "Japan", flagEmoji: "🇯🇵", confederation: "AFC", fifaRank: 17 },
  { id: "IRN", code: "IRN", name: "Irán", shortName: "IRN", jsonName: "IR Iran", flagEmoji: "🇮🇷", confederation: "AFC", fifaRank: 18 },
  { id: "KOR", code: "KOR", name: "Corea del Sur", shortName: "COR", jsonName: "Korea Republic", flagEmoji: "🇰🇷", confederation: "AFC", fifaRank: 24 },
  { id: "AUS", code: "AUS", name: "Australia", shortName: "AUS", jsonName: "Australia", flagEmoji: "🇦🇺", confederation: "AFC", fifaRank: 25 },
  { id: "QAT", code: "QAT", name: "Catar", shortName: "QAT", jsonName: "Qatar", flagEmoji: "🇶🇦", confederation: "AFC", fifaRank: 35 },
  { id: "IRQ", code: "IRQ", name: "Irak", shortName: "IRQ", jsonName: "Iraq", flagEmoji: "🇮🇶", confederation: "AFC", fifaRank: 55 },
  { id: "KSA", code: "KSA", name: "Arabia Saudita", shortName: "KSA", jsonName: "Saudi Arabia", flagEmoji: "🇸🇦", confederation: "AFC", fifaRank: 58 },
  { id: "UZB", code: "UZB", name: "Uzbekistán", shortName: "UZB", jsonName: "Uzbekistan", flagEmoji: "🇺🇿", confederation: "AFC", fifaRank: 62 },
  { id: "JOR", code: "JOR", name: "Jordania", shortName: "JOR", jsonName: "Jordan", flagEmoji: "🇯🇴", confederation: "AFC", fifaRank: 70 },

  // CAF
  { id: "MAR", code: "MAR", name: "Marruecos", shortName: "MAR", jsonName: "Morocco", flagEmoji: "🇲🇦", confederation: "CAF", fifaRank: 15 },
  { id: "SEN", code: "SEN", name: "Senegal", shortName: "SEN", jsonName: "Senegal", flagEmoji: "🇸🇳", confederation: "CAF", fifaRank: 20 },
  { id: "EGY", code: "EGY", name: "Egipto", shortName: "EGI", jsonName: "Egypt", flagEmoji: "🇪🇬", confederation: "CAF", fifaRank: 32 },
  { id: "ALG", code: "ALG", name: "Argelia", shortName: "ARG", jsonName: "Algeria", flagEmoji: "🇩🇿", confederation: "CAF", fifaRank: 37 },
  { id: "CIV", code: "CIV", name: "Costa de Marfil", shortName: "CIV", jsonName: "Côte d'Ivoire", flagEmoji: "🇨🇮", confederation: "CAF", fifaRank: 42 },
  { id: "TUN", code: "TUN", name: "Túnez", shortName: "TUN", jsonName: "Tunisia", flagEmoji: "🇹🇳", confederation: "CAF", fifaRank: 45 },
  { id: "RSA", code: "RSA", name: "Sudáfrica", shortName: "RSA", jsonName: "South Africa", flagEmoji: "🇿🇦", confederation: "CAF", fifaRank: 56 },
  { id: "GHA", code: "GHA", name: "Ghana", shortName: "GHA", jsonName: "Ghana", flagEmoji: "🇬🇭", confederation: "CAF", fifaRank: 65 },
  { id: "CPV", code: "CPV", name: "Cabo Verde", shortName: "CPV", jsonName: "Cabo Verde", flagEmoji: "🇨🇻", confederation: "CAF", fifaRank: 70 },
  { id: "COD", code: "COD", name: "RD del Congo", shortName: "COD", jsonName: "Congo DR", flagEmoji: "🇨🇩", confederation: "CAF", fifaRank: 60 },

  // OFC
  { id: "NZL", code: "NZL", name: "Nueva Zelanda", shortName: "NZL", jsonName: "New Zealand", flagEmoji: "🇳🇿", confederation: "OFC", fifaRank: 90 },
];

const BY_ID: Record<string, Team> = Object.fromEntries(TEAMS.map((t) => [t.id, t]));
const BY_JSON: Record<string, Team> = Object.fromEntries(TEAMS.map((t) => [t.jsonName, t]));

export function getTeam(id: string): Team | undefined {
  return BY_ID[id];
}

export function getTeamOrThrow(id: string): Team {
  const t = getTeam(id);
  if (!t) throw new Error(`Team not found: ${id}`);
  return t;
}

export function getTeamByJsonName(name: string): Team | undefined {
  return BY_JSON[name];
}
