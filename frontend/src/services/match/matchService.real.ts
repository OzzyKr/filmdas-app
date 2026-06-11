import type { MatchService } from '../types';

// M2: real matchmaking over a WebSocket connection. Not implemented in M1.
export const realMatchService: MatchService = {
  findMatch(): Promise<never> {
    throw new Error('matchService.real: WebSocket matchmaking lands in M2.');
  },
  cancel() {
    // No-op until the real implementation exists.
  },
};
