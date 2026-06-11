import { QueryClient } from '@tanstack/react-query';

// Server-state cache for movie/leaderboard data. Auth mutations bypass this
// (handled imperatively by AuthProvider) so there are no silent retries.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
});
