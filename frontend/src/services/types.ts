// Domain types + service interfaces. M1 ships mock implementations behind
// these interfaces; the real (TMDB / WebSocket) impls drop in via services/index.ts.

export type Movie = {
  id: string;
  title: string;
  year: number;
  director: string;
  // Forward-compat with the real TMDB source; always undefined in M1.
  tmdbId?: number;
};

export type Person = {
  id: string;
  name: string;
  city: string;
  bio: string;
  hue: number;
};

export type LeaderboardEntry = {
  movie: Movie;
  onlineCount: number;
  people: Person[];
};

// The stranger you matched with, plus the film you matched on.
export type MatchPartner = Person & {
  movie: string;
};

export type ChatMessage = {
  id: string;
  who: 'me' | 'them';
  text: string;
};

export type MatchPhase = 'searching' | 'found';

export interface MovieService {
  search(query: string): Promise<Movie[]>;
  leaderboard(): Promise<LeaderboardEntry[]>;
}

export interface MatchService {
  // Resolves once a partner is found. onPhase reports the transition to
  // 'found' and carries the partner so the UI can preview them before nav.
  findMatch(
    movieTitles: string[],
    onPhase?: (phase: MatchPhase, partner?: MatchPartner) => void,
  ): Promise<MatchPartner>;
  cancel(): void;
}

export interface ChatConnection {
  history(): Promise<ChatMessage[]>;
  send(text: string): Promise<void>;
  // Subscribe to incoming messages; returns an unsubscribe function.
  onMessage(cb: (message: ChatMessage) => void): () => void;
  close(): void;
}

export interface ChatService {
  open(partner: MatchPartner): ChatConnection;
}
