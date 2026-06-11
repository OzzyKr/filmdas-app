import type { ChatService } from '../types';

// M2: real live chat over a WebSocket connection. Not implemented in M1.
export const realChatService: ChatService = {
  open(): never {
    throw new Error('chatService.real: WebSocket chat lands in M2.');
  },
};
