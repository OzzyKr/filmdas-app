// Mock catalogue ported from frontend/design-prototype/data.js. Consumed only by the
// mock service implementations; swapped for real data (TMDB) in M2.
import type { LeaderboardEntry, Movie, Person } from '@/services/types';

const RAW_MOVIES: Omit<Movie, 'id'>[] = [
  { title: 'Anatomy of a Fall', year: 2023, director: 'Justine Triet' },
  { title: 'The Zone of Interest', year: 2023, director: 'Jonathan Glazer' },
  { title: 'Past Lives', year: 2023, director: 'Celine Song' },
  { title: 'Oppenheimer', year: 2023, director: 'Christopher Nolan' },
  {
    title: 'Killers of the Flower Moon',
    year: 2023,
    director: 'Martin Scorsese',
  },
  { title: 'Poor Things', year: 2023, director: 'Yorgos Lanthimos' },
  { title: 'The Brutalist', year: 2024, director: 'Brady Corbet' },
  { title: 'Dune: Part Two', year: 2024, director: 'Denis Villeneuve' },
  { title: 'Challengers', year: 2024, director: 'Luca Guadagnino' },
  { title: 'Perfect Days', year: 2023, director: 'Wim Wenders' },
  { title: 'All of Us Strangers', year: 2023, director: 'Andrew Haigh' },
  { title: 'Aftersun', year: 2022, director: 'Charlotte Wells' },
  { title: 'Drive My Car', year: 2021, director: 'Ryusuke Hamaguchi' },
  { title: 'Burning', year: 2018, director: 'Lee Chang-dong' },
  { title: 'Parasite', year: 2019, director: 'Bong Joon-ho' },
  { title: 'Mulholland Drive', year: 2001, director: 'David Lynch' },
  { title: 'In the Mood for Love', year: 2000, director: 'Wong Kar-wai' },
  { title: 'There Will Be Blood', year: 2007, director: 'P. T. Anderson' },
  { title: 'Phantom Thread', year: 2017, director: 'P. T. Anderson' },
  { title: 'Synecdoche, New York', year: 2008, director: 'Charlie Kaufman' },
  { title: 'Moonlight', year: 2016, director: 'Barry Jenkins' },
  { title: 'Tár', year: 2022, director: 'Todd Field' },
  {
    title: 'The Worst Person in the World',
    year: 2021,
    director: 'Joachim Trier',
  },
  { title: 'Whiplash', year: 2014, director: 'Damien Chazelle' },
  { title: 'La La Land', year: 2016, director: 'Damien Chazelle' },
  { title: 'Lost in Translation', year: 2003, director: 'Sofia Coppola' },
  { title: 'The Tree of Life', year: 2011, director: 'Terrence Malick' },
  { title: 'Shoplifters', year: 2018, director: 'Hirokazu Kore-eda' },
  { title: 'Memoria', year: 2021, director: 'Apichatpong Weerasethakul' },
  { title: 'Uncut Gems', year: 2019, director: 'Safdie Brothers' },
];

export const MOVIES: Movie[] = RAW_MOVIES.map((m, i) => ({
  id: `m${i}`,
  ...m,
}));

const RAW_PEOPLE: Omit<Person, 'id'>[] = [
  {
    name: 'Mira',
    city: 'Berlin',
    bio: 'mubi loyalist, late-night talker',
    hue: 12,
  },
  { name: 'Asa', city: 'Kyoto', bio: 'silent films & rain sounds', hue: 340 },
  {
    name: 'Júlio',
    city: 'Lisbon',
    bio: 'pedro costa over everything',
    hue: 28,
  },
  { name: 'Nora', city: 'Oslo', bio: 'i’ll defend the ending', hue: 350 },
  { name: 'Idris', city: 'Cairo', bio: '35mm in my heart', hue: 18 },
  { name: 'Wei', city: 'Taipei', bio: 'wong kar-wai is a feeling', hue: 0 },
  { name: 'Hana', city: 'Seoul', bio: 'i cry on cue', hue: 5 },
  { name: 'Lior', city: 'Tel Aviv', bio: 'four hour movies welcome', hue: 22 },
  { name: 'Cami', city: 'Buenos Aires', bio: 'documentary brain', hue: 345 },
  { name: 'Tomás', city: 'Madrid', bio: 'cassavetes was right', hue: 8 },
  {
    name: 'Sasha',
    city: 'Prague',
    bio: 'first-time director enthusiast',
    hue: 355,
  },
  { name: 'Yuki', city: 'Osaka', bio: '‘perfect days’ changed me', hue: 14 },
  { name: 'Beatrix', city: 'Vienna', bio: 'haneke apologist', hue: 332 },
  { name: 'Owen', city: 'Glasgow', bio: 'lynch & late-night', hue: 10 },
  {
    name: 'Inès',
    city: 'Marseille',
    bio: 'french new wave / paris texas',
    hue: 348,
  },
  { name: 'Reza', city: 'Tehran', bio: 'farhadi defender', hue: 26 },
  { name: 'Pia', city: 'Helsinki', bio: 'kaurismäki, always', hue: 20 },
  {
    name: 'Diego',
    city: 'Mexico City',
    bio: 'reygadas, no apologies',
    hue: 16,
  },
];

export const PEOPLE: Person[] = RAW_PEOPLE.map((p, i) => ({
  id: `p${i}`,
  ...p,
}));

const RAW_LEADERBOARD: { title: string; count: number; peeps: number[] }[] = [
  { title: 'Anatomy of a Fall', count: 142, peeps: [0, 3, 6, 8, 12] },
  { title: 'The Brutalist', count: 98, peeps: [1, 4, 7, 10, 15] },
  { title: 'Perfect Days', count: 87, peeps: [11, 5, 17, 2, 13] },
  { title: 'Past Lives', count: 73, peeps: [6, 9, 14, 16] },
  { title: 'Dune: Part Two', count: 61, peeps: [4, 13, 8, 0] },
  { title: 'Poor Things', count: 54, peeps: [3, 12, 15, 2] },
  { title: 'Aftersun', count: 46, peeps: [16, 9, 11, 5] },
  { title: 'Challengers', count: 41, peeps: [7, 1, 14, 10] },
  { title: 'The Zone of Interest', count: 38, peeps: [4, 12, 17, 3] },
  { title: 'Drive My Car', count: 29, peeps: [1, 11, 5, 13] },
];

export const LEADERBOARD: LeaderboardEntry[] = RAW_LEADERBOARD.map((row) => {
  const movie = MOVIES.find((m) => m.title === row.title);
  if (!movie) throw new Error(`Leaderboard movie not found: ${row.title}`);
  return {
    movie,
    onlineCount: row.count,
    people: row.peeps.map((idx) => PEOPLE[idx]),
  };
});
