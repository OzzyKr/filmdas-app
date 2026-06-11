import type { ChatMessage, ChatService } from '../types';

// Keyword-matched canned reply — ported from pickReply in
// frontend/design-prototype/screens.jsx.
function pickReply(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('?')) return 'honestly i’m still chewing on it.';
  if (t.includes('love') || t.includes('amazing')) return 'right?? same.';
  if (t.includes('hate') || t.includes('bad'))
    return 'oh interesting, tell me why.';
  return 'ha, okay — go on.';
}

export const mockChatService: ChatService = {
  open(partner) {
    let listeners: ((m: ChatMessage) => void)[] = [];
    let counter = 0;
    const nextId = () => `msg-${counter++}`;

    return {
      async history() {
        return [
          {
            id: nextId(),
            who: 'them',
            text: `hey — saw you also watched ${partner.movie}`,
          },
          {
            id: nextId(),
            who: 'them',
            text: 'what did you think of the ending?',
          },
        ];
      },

      // The sent message is rendered optimistically by the screen; the
      // service only schedules the partner's canned reply.
      async send(text) {
        const reply = pickReply(text);
        setTimeout(() => {
          listeners.forEach((cb) =>
            cb({ id: nextId(), who: 'them', text: reply }),
          );
        }, 1200);
      },

      onMessage(cb) {
        listeners.push(cb);
        return () => {
          listeners = listeners.filter((l) => l !== cb);
        };
      },

      close() {
        listeners = [];
      },
    };
  },
};
