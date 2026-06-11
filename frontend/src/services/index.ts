// Composition root for the swappable service layer. Flipping a service to its
// real implementation is a one-line change here (or via EXPO_PUBLIC_USE_MOCKS).
import { mockChatService } from './chat/chatService.mock';
import { realChatService } from './chat/chatService.real';
import { mockMatchService } from './match/matchService.mock';
import { realMatchService } from './match/matchService.real';
import { mockMovieService } from './movie/movieService.mock';
import { realMovieService } from './movie/movieService.real';
import type { ChatService, MatchService, MovieService } from './types';

// M1: the backend has no movie/match/chat endpoints — mocks are the default.
const USE_MOCKS = process.env.EXPO_PUBLIC_USE_MOCKS !== 'false';

export const movieService: MovieService = USE_MOCKS
  ? mockMovieService
  : realMovieService;

export const matchService: MatchService = USE_MOCKS
  ? mockMatchService
  : realMatchService;

export const chatService: ChatService = USE_MOCKS
  ? mockChatService
  : realChatService;
