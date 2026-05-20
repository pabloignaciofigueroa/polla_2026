import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface CharacterStoreState {
  selectedCharacterId: string | null;
  setSelected: (id: string | null) => void;
}

export const useCharacterStore = create<CharacterStoreState>()(
  persist(
    (set) => ({
      selectedCharacterId: null,
      setSelected: (id) => set({ selectedCharacterId: id }),
    }),
    {
      name: "secplan2026::character",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
