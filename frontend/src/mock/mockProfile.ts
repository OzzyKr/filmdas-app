// Mocked Profile content — taste tags and discussion history. No backend
// entities exist for these yet; the real name/energy/join-date come from
// GET /auth/me. Ported from the Profile screen in frontend/design-prototype/screens.jsx.

export const TASTE_TAGS = [
  'slow cinema',
  'character studies',
  'wong kar-wai',
  'long takes',
  '4-hour movies',
  'rainy films',
];

export type Discussion = {
  partnerName: string;
  city: string;
  movie: string;
  when: string;
  hue: number;
};

export const DISCUSSION_HISTORY: Discussion[] = [
  {
    partnerName: 'Hana',
    city: 'Seoul',
    movie: 'Past Lives',
    when: '2d',
    hue: 5,
  },
  {
    partnerName: 'Owen',
    city: 'Glasgow',
    movie: 'Mulholland Drive',
    when: '4d',
    hue: 10,
  },
  {
    partnerName: 'Reza',
    city: 'Tehran',
    movie: 'Drive My Car',
    when: '1w',
    hue: 26,
  },
  {
    partnerName: 'Yuki',
    city: 'Osaka',
    movie: 'Perfect Days',
    when: '1w',
    hue: 14,
  },
  {
    partnerName: 'Cami',
    city: 'Buenos Aires',
    movie: 'The Brutalist',
    when: '2w',
    hue: 345,
  },
];
