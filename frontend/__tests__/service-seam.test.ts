import { chatService, matchService, movieService } from '@/services';

// Smoke tests for the service composition root — M1 must resolve the mock
// implementations and they must behave like the prototype.
describe('service seam (M1 mocks)', () => {
  it('movie search matches by title substring', async () => {
    const results = await movieService.search('past');
    expect(results.some((m) => m.title === 'Past Lives')).toBe(true);
  });

  it('movie search returns nothing for a blank query', async () => {
    expect(await movieService.search('   ')).toEqual([]);
  });

  it('leaderboard returns ranked entries with people', async () => {
    const board = await movieService.leaderboard();
    expect(board.length).toBeGreaterThan(0);
    expect(board[0].people.length).toBeGreaterThan(0);
  });

  it('match service exposes findMatch / cancel', () => {
    expect(typeof matchService.findMatch).toBe('function');
    expect(typeof matchService.cancel).toBe('function');
  });

  it('chat connection seeds two opener messages from the partner', async () => {
    const conn = chatService.open({
      id: 'p0',
      name: 'Mira',
      city: 'Berlin',
      bio: '',
      hue: 12,
      movie: 'Past Lives',
    });
    const history = await conn.history();
    expect(history).toHaveLength(2);
    expect(history.every((m) => m.who === 'them')).toBe(true);
    expect(history[0].text).toContain('Past Lives');
    conn.close();
  });
});
