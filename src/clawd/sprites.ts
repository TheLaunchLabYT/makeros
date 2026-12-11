/**
 * Original pixel-art crab ("Clawd"). Pure data: string grids drawn as SVG rects.
 * Palette lives here on purpose (Clawd's own identity); nothing else imports it.
 */
export const W = 20
export const H = 15

export const PALETTE: Record<string, string> = {
  B: '#E0674F', // shell
  H: '#F2A08A', // highlight
  D: '#A8432F', // shadow / legs
  E: '#171717', // eye
  S: '#FFFFFF', // eye shine
  M: '#6B2A1D', // mouth
  P: '#6C9BD2', // prop blue
  p: '#A9C7E8', // prop light
  Y: '#D9A441', // prop yellow
  G: '#6BAF7B', // prop green
  K: '#383838', // prop dark
  L: '#E8E4DF', // prop paper
}

export interface Layer { rows: string[]; x: number; y: number }

const BODY = [
  '..CC..........CC..',
  '.CCCC........CCCC.',
  '.CC.C........C.CC.',
  '..CC.BBBBBBBB.CC..',
  '....BBHBBBBBBB....',
  '....BBESBBESBB....',
  '....BBBBBBBBBB....',
  '....BBBMMMMBBB....',
  '.....BBBBBBBB.....',
]
const pad = (r: string) => r.padEnd(18, '.').replace(/C/g, 'B')
/** Body occupies 18x9; legs are separate so they can alternate. */
export const BODY_ROWS = BODY.map(pad)
export const LEGS_A = ['..D.D.D..D.D.D...', '.D..D......D..D..'].map((r) => r.padEnd(18, '.'))
export const LEGS_B = ['...D.D.D.D.D.D....', '..D..D......D..D.'].map((r) => r.padEnd(18, '.'))

/** Eyes closed variant (sleeping / blink). */
export const BODY_CLOSED = BODY_ROWS.map((r, i) => (i === 5 ? '....BBDDBBDDBB....' : r))
/** Claws lowered (resting / holding). */
export const BODY_ARMS_DOWN = [
  '..................',
  '..................',
  '..................',
  '.CC...BBBBBBBB....',
  'CCCC.BBHBBBBBBB.CC',
  'CCCCBBESBBESBBBCCC',
  '.CC.BBBBBBBBBB.CC.',
  '....BBBMMMMBBB....',
  '.....BBBBBBBB.....',
].map(pad)

/** Props, drawn on the 20x15 canvas on top of the crab (crab body sits at x=1,y=3). */
export const PROPS: Record<string, Layer[]> = {
  spool: [{ x: 6, y: 9, rows: [
    '.GGGGGGGG.',
    'GKGGGGGGKG',
    'GKGGLLGGKG',
    'GKGGGGGGKG',
    '.GGGGGGGG.',
  ] }],
  book: [{ x: 5, y: 8, rows: [
    'PPPPPPPPPPPP',
    'PLLLLPLLLLLP',
    'PLKKLPLKKKLP',
    'PLLLLPLLLLLP',
    'PPPPPPPPPPPP',
  ] }],
  headphones: [{ x: 4, y: 1, rows: [
    '...KKKKKKKKKK...',
    '..KK........KK..',
    '.KK..........KK.',
    '.PP..........PP.',
    '.PP..........PP.',
  ] }],
  print: [{ x: 7, y: 9, rows: [
    '..YY..',
    '.YYYY.',
    'YYYYYY',
    'KKKKKK',
  ] }, { x: 14, y: 5, rows: ['.pp.', 'p..p', '.pp.', '...p'] }],
  think: [{ x: 14, y: 0, rows: ['..LLL', '.LLLLL', '.LLLLL', '..LLL'] }, { x: 12, y: 3, rows: ['LL'] }, { x: 11, y: 4, rows: ['L'] }],
  spark: [{ x: 1, y: 0, rows: ['.Y.', 'YYY', '.Y.'] }, { x: 16, y: 1, rows: ['.Y.', 'YYY', '.Y.'] }],
  zzz: [{ x: 14, y: 0, rows: ['LLL', '..L', '.L.', 'LLL'] }],
  tool: [{ x: 15, y: 8, rows: ['.KK', '.KK', 'KK.', 'K..'] }],
}

export const STATE_PROP: Record<string, string | null> = {
  idle: null, thinking: 'think', working: 'tool', celebrating: 'spark', sleeping: 'zzz',
  reading: 'book', inspecting: 'print', music: 'headphones', 'holding-spool': 'spool',
}

export const LINES: Record<string, string[]> = {
  idle: ['Hi Adam. Just keeping watch.', 'Snip snip. All quiet.', 'Need anything? I am right here.'],
  thinking: ['Hmm, let me think about that...', 'Pinching at the problem.'],
  working: ['Working on it.', 'Clack clack.'],
  celebrating: ['Done! Nice one.', 'Snip snip hooray!'],
  sleeping: ['zzz...', 'Five more minutes.'],
  reading: ['Good book. Do not mind me.', 'Just a quick chapter.'],
  inspecting: ['Layer lines look tidy.', 'Hm, a little stringing here.'],
  music: ['Good track.', 'Vibing at a safe volume.'],
  'holding-spool': ['Fresh spool, ready to load.', 'I will hold this one.'],
}
