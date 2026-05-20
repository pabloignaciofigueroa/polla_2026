export interface CharacterStat {
  characterId: string;
  speed: number;
  power: number;
  luck: number;
  vision: number;
}

export const CHARACTER_STATS: CharacterStat[] = [
  { characterId: "c1", speed: 78, power: 88, luck: 65, vision: 92 },
  { characterId: "c2", speed: 70, power: 75, luck: 88, vision: 82 },
  { characterId: "c3", speed: 92, power: 70, luck: 75, vision: 88 },
  { characterId: "c4", speed: 65, power: 82, luck: 95, vision: 86 },
  { characterId: "c5", speed: 88, power: 90, luck: 60, vision: 78 },
  { characterId: "c6", speed: 80, power: 78, luck: 82, vision: 90 },
  { characterId: "c7", speed: 84, power: 76, luck: 70, vision: 80 },
  { characterId: "c8", speed: 74, power: 84, luck: 78, vision: 89 },
  { characterId: "c9", speed: 69, power: 72, luck: 86, vision: 94 },
  { characterId: "c10", speed: 77, power: 80, luck: 73, vision: 87 },
  { characterId: "c11", speed: 72, power: 77, luck: 91, vision: 85 },
  { characterId: "c12", speed: 86, power: 92, luck: 68, vision: 81 },
  { characterId: "c13", speed: 90, power: 74, luck: 93, vision: 79 },
  { characterId: "c14", speed: 67, power: 94, luck: 72, vision: 76 },
];

export function getCharacterStat(characterId: string): CharacterStat | undefined {
  return CHARACTER_STATS.find((c) => c.characterId === characterId);
}
