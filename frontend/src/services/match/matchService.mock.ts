import { PEOPLE } from '@/mock/mockData';

import type { MatchService } from '../types';

// Reproduces the prototype Matching timing: a "found" phase at ~1.9s and the
// resolved partner at ~3.3s. cancel() stops the timers (screen unmount).
let timers: ReturnType<typeof setTimeout>[] = [];

function clearTimers(): void {
  timers.forEach(clearTimeout);
  timers = [];
}

export const mockMatchService: MatchService = {
  findMatch(movieTitles, onPhase) {
    clearTimers();
    return new Promise((resolve) => {
      const movie =
        movieTitles[Math.floor(Math.random() * movieTitles.length)] ?? 'a film';
      const person = PEOPLE[Math.floor(Math.random() * PEOPLE.length)];
      const partner = { ...person, movie };

      timers.push(setTimeout(() => onPhase?.('found', partner), 1900));
      timers.push(setTimeout(() => resolve(partner), 3300));
    });
  },

  cancel() {
    clearTimers();
  },
};
