/**
 * Original pixel-art crab ("Clawd"). Pure data: string grids drawn as SVG rects.
 * Palette lives here on purpose (Clawd's own identity); nothing else imports it.
 */
export const W = 16
export const H = 12

export const PALETTE: Record<string, string> = {
  B: '#D77655', // body (matched to the reference Clawd)
  D: '#A8523B', // closed eyes / shading
  P: '#6C9BD2', // prop blue
  p: '#A9C7E8', // prop light
  Y: '#D9A441', // prop yellow
  G: '#6BAF7B', // prop green
  K: '#383838', // prop dark
  L: '#E8E4DF', // prop paper
}

export interface Layer { rows: string[]; x: number; y: number }

/** Clawd is a 12x8 block crab: two eye holes, side arms, four legs. Eyes are transparent holes. */
const HEAD = ['..BBBBBBBB..']
const EYES_OPEN = '..B.BBBB.B..'
const EYES_CLOSED = '..BDBBBBDB..'
const TORSO = '..BBBBBBBB..'
const ARMS = 'BBBBBBBBBBBB'
const NOARM = '..BBBBBBBB..'
const LEGS_A = '..B.B..B.B..'
const LEGS_B = '..B..BB..B..'

function body(opts: { closed?: boolean; armsUp?: boolean }): string[] {
  const eyes = opts.closed ? EYES_CLOSED : EYES_OPEN
  if (opts.armsUp) return [ARMS, eyes.replace(/^../, 'BB').replace(/..$/, 'BB'), TORSO, TORSO, TORSO, TORSO]
  return [HEAD[0], eyes, ARMS, ARMS, TORSO, TORSO]
}
export const BODY_ROWS = body({})
export const BODY_CLOSED = body({ closed: true })
export const BODY_ARMS_UP = body({ armsUp: true })
export const LEGS = { a: [LEGS_A, LEGS_A], b: [LEGS_B, LEGS_B] }
void NOARM

/** Props on the 16x12 canvas; the crab body sits at x=2,y=3. */
export const PROPS: Record<string, Layer[]> = {
  spool: [{ x: 5, y: 7, rows: ['.GGGGG', 'GKGLGK', 'GKGLGK', '.GGGGG'] }],
  book: [{ x: 4, y: 7, rows: ['PPPPPPPP', 'PLLPLLLP', 'PLKPLKLP', 'PPPPPPPP'] }],
  headphones: [
    { x: 4, y: 2, rows: ['KKKKKKKK'] },
    { x: 3, y: 3, rows: ['PK', 'PK'] },
    { x: 11, y: 3, rows: ['KP', 'KP'] },
  ],
  print: [{ x: 6, y: 7, rows: ['.YY.', 'YYYY', 'KKKK'] }, { x: 12, y: 8, rows: ['.pp', 'p.p', '.pp'] }],
  think: [{ x: 11, y: 0, rows: ['.LLL', 'LLLL', '.LL.'] }, { x: 10, y: 2, rows: ['L'] }],
  spark: [{ x: 0, y: 0, rows: ['.Y.', 'YYY', '.Y.'] }, { x: 13, y: 1, rows: ['.Y.', 'YYY', '.Y.'] }],
  zzz: [{ x: 12, y: 0, rows: ['LLL', '..L', '.L.', 'LLL'] }],
  tool: [{ x: 14, y: 4, rows: ['KK', '.K', '.K'] }],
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
