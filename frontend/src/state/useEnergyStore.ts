import { create } from 'zustand';

// Optimistic energy. Seeded from user.energy when the authed area mounts;
// spend() decrements locally on a match (no backend energy endpoint in M1).
type EnergyState = {
  energy: number;
  max: number;
  seed: (energy: number) => void;
  spend: () => void;
  reset: () => void;
};

export const useEnergyStore = create<EnergyState>((set) => ({
  energy: 10,
  max: 10,
  seed: (energy) => set({ energy }),
  spend: () => set((s) => ({ energy: Math.max(0, s.energy - 1) })),
  reset: () => set((s) => ({ energy: s.max })),
}));
