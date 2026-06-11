import { create } from 'zustand';

import type { Movie } from '@/services/types';

// The movies the user has added for their next match.
type ChipsState = {
  chips: Movie[];
  add: (movie: Movie) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useChipsStore = create<ChipsState>((set) => ({
  chips: [],
  add: (movie) =>
    set((s) =>
      s.chips.some((c) => c.id === movie.id)
        ? s
        : { chips: [...s.chips, movie] },
    ),
  remove: (id) => set((s) => ({ chips: s.chips.filter((c) => c.id !== id) })),
  clear: () => set({ chips: [] }),
}));
