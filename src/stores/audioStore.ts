import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AudioStoreState {
  muted: boolean;
  volume: number;
  toggleMute: () => void;
  setMuted: (m: boolean) => void;
  setVolume: (v: number) => void;
}

export const useAudioStore = create<AudioStoreState>()(
  persist(
    (set) => ({
      muted: true, // default mute por preferencia del usuario
      volume: 0.7,
      toggleMute: () => set((s) => ({ muted: !s.muted })),
      setMuted: (m) => set({ muted: m }),
      setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
    }),
    {
      name: "secplan2026::audio",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
