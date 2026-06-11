import { LEADERBOARD, MOVIES } from '@/mock/mockData';

import type { MovieService } from '../types';

function delay<T>(value: T, ms = 200): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Mirrors the prototype's autocomplete filter. Callers (Home) cap and exclude
// already-added movies; this returns every title-substring match.
export const mockMovieService: MovieService = {
  async search(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return delay(MOVIES.filter((m) => m.title.toLowerCase().includes(q)));
  },

  async leaderboard() {
    return delay(LEADERBOARD);
  },
};
