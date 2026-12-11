export interface Episode { id: string; n: number; title: string; duration: number; summary: string }
export interface Title {
  id: string; title: string; kind: 'Series' | 'Film'; year: number; rating: string; match: number
  genres: string[]; hue: number; variant: number; runtime: string; synopsis: string; cast: string[]; seasons?: number; episodes?: Episode[]; duration: number
}

const eps = (n: number, base: string): Episode[] => Array.from({ length: n }, (_, i) => ({
  id: `e${i + 1}`, n: i + 1, title: `${base} ${i + 1}`, duration: 1500 + ((i * 137) % 900),
  summary: ['A quiet start leads to an unexpected discovery.', 'Old plans are tested when the weather turns.', 'Two friends compare notes and find a gap.', 'The workshop lights flicker on one last time.', 'Everything is on the line at midnight.', 'Loose ends tie together under a clear sky.'][i % 6],
}))

const mk = (i: number, title: string, kind: Title['kind'], year: number, genres: string[], runtime: string, synopsis: string, cast: string[], extra: Partial<Title> = {}): Title => ({
  id: `n${i}`, title, kind, year, rating: ['TV-14', 'PG-13', 'TV-MA', 'PG'][i % 4], match: 80 + ((i * 7) % 19), genres, hue: (i * 53 + 10) % 360, variant: i,
  runtime, synopsis, cast, duration: kind === 'Film' ? 5400 + i * 120 : 1800, ...extra,
})

export const titles: Title[] = [
  mk(1, 'The Quiet Foundry', 'Series', 2025, ['Drama', 'Mystery'], '2 Seasons', 'In a fading mill town, a retired machinist reopens the old foundry and starts finding messages hidden in the castings.', ['Iris Lowell', 'Tomas Reyes', 'Dana Whitfield'], { seasons: 2, episodes: eps(6, 'Pour') }),
  mk(2, 'Orbit Kitchen', 'Series', 2024, ['Comedy', 'Sci-Fi'], '3 Seasons', 'A chef on a deep-space station learns that gravity is optional but dinner service is not.', ['Priya Nair', 'Ben Calloway'], { seasons: 3, episodes: eps(5, 'Course') }),
  mk(3, 'Paper Satellites', 'Film', 2025, ['Drama', 'Family'], '1h 38m', 'Two siblings build a satellite from recycled parts to send a message across the valley.', ['Noa Fenwick', 'Leo Marsh']),
  mk(4, 'Low Battery', 'Film', 2023, ['Thriller'], '1h 52m', 'A courier races across a blacked-out city with a phone at 2 percent and one number to call.', ['Jonah Pike', 'Sasha Ortiz']),
  mk(5, 'Garden of Small Machines', 'Series', 2024, ['Animation', 'Family'], '1 Season', 'Tiny robots tend an enormous garden and argue about whether the tomatoes are ready.', ['Voices of Mae Lin', 'Carl Dumont'], { seasons: 1, episodes: eps(6, 'Sprout') }),
  mk(6, 'Signal Fade', 'Film', 2022, ['Sci-Fi', 'Drama'], '2h 04m', 'When the last radio station goes quiet, an engineer follows one faint frequency north.', ['Elena Voss', 'Arjun Mehta']),
  mk(7, 'Night Shift Bakery', 'Series', 2023, ['Comedy', 'Drama'], '4 Seasons', 'The overnight crew at a neighbourhood bakery keeps the city fed and each other sane.', ['Rosa Alvarez', 'Hugh Tan'], { seasons: 4, episodes: eps(5, 'Batch') }),
  mk(8, 'The Last Workshop', 'Film', 2025, ['Documentary'], '1h 21m', 'A portrait of makers who keep fixing, printing and building in a throwaway world.', ['Featuring many makers']),
  mk(9, 'Harbor Lights', 'Series', 2022, ['Drama', 'Romance'], '2 Seasons', 'Two ferry operators, one foggy winter, and a lighthouse nobody admits is still staffed.', ['Mina Cho', 'Elias Grant'], { seasons: 2, episodes: eps(6, 'Tide') }),
  mk(10, 'Static Love', 'Film', 2024, ['Romance', 'Comedy'], '1h 44m', 'Two radio hosts fall for each other on air and have to pretend they have never met.', ['Cara Bloom', 'Theo Park']),
  mk(11, 'Midnight Print Club', 'Series', 2025, ['Comedy', 'Docuseries'], '1 Season', 'Hobbyists compete to print the best thing overnight. Nothing goes to plan.', ['Hosted by Gus Ferrante'], { seasons: 1, episodes: eps(5, 'Layer') }),
  mk(12, 'Fern Hollow', 'Film', 2023, ['Fantasy', 'Family'], '1h 33m', 'A lost hiker discovers a valley where every plant has an opinion.', ['Ivy Strand', 'Wes Hartley']),
]

export const rows: { id: string; title: string; ids: string[] }[] = [
  { id: 'trending', title: 'Trending now', ids: ['n1', 'n3', 'n2', 'n9', 'n6', 'n11', 'n4'] },
  { id: 'cont', title: 'Continue watching', ids: ['n7', 'n5', 'n1'] },
  { id: 'scifi', title: 'Sci-Fi & Fantasy', ids: ['n6', 'n2', 'n12', 'n4', 'n3'] },
  { id: 'cozy', title: 'Cozy picks', ids: ['n7', 'n5', 'n10', 'n12', 'n9', 'n8'] },
]
export const titleById = (id: string) => titles.find((t) => t.id === id)
export const featured = titles[0]
