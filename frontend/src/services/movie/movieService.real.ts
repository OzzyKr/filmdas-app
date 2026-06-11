import type { MovieService } from '../types';

// M2: real movie data from TMDB via a backend proxy endpoint
// (the key never ships in the app bundle). Not implemented in M1.
function notImplemented(): never {
  throw new Error('movieService.real: TMDB integration lands in M2.');
}

export const realMovieService: MovieService = {
  search: notImplemented,
  leaderboard: notImplemented,
};
