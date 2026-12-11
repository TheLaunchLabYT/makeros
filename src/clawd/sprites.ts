/**
 * Original pixel-art crab ("Clawd"). Pure data: string grids drawn as SVG rects.
 * Palette lives here on purpose (Clawd's own identity); nothing else imports it.
 */
export const W = 16
export const H = 12

export const PALETTE: Record<string, string> = {
  B: '#D77655', // body (matched to the reference Clawd)
  D: '#A8523B', // shading
  E: '#111111', // eyes
  T: '#9A9A9A', // tool
  P: '#6C9BD2', // prop blue
  p: '#A9C7E8', // prop light
  Y: '#D9A441', // prop yellow
  G: '#6BAF7B', // prop green
  K: '#5B5855', // prop dark
  L: '#E8E4DF', // prop paper
}

export interface Layer { rows: string[]; x: number; y: number }

export type Pose = 'stand' | 'crouch' | 'stretch' | 'lean-l' | 'lean-r' | 'turn-l' | 'turn-r' | 'sit' | 'flop' | 'tuck'

export interface PoseGeo {
  top: number; h: number; x: number; w: number
  legH: number
  /** 'walk' = 4 legs, 'splay' = horizontal stubs, 'tuck' = short bent */
  legs: 'walk' | 'splay' | 'tuck' | 'three-r' | 'three-l'
  eyeL: number; eyeR: number; eyeY: number
  armDy: number
  /** degrees of z-lean (about the feet) */
  tilt: number
  /** degrees of 3D turn around the vertical axis (CSS) */
  ry: number
  /** extra shade strip on this side for 3/4 views: -1 left, 1 right, 0 none */
  side: -1 | 0 | 1
  /** offset applied to held props */
  propDy: number
}

const G = (o: Partial<PoseGeo>): PoseGeo => ({
  top: 3, h: 6, x: 4, w: 8, legH: 2, legs: 'walk', eyeL: 5, eyeR: 10, eyeY: 4, armDy: 0, tilt: 0, ry: 0, side: 0, propDy: 0, ...o,
})
export const POSES: Record<Pose, PoseGeo> = {
  stand: G({}),
  crouch: G({ top: 4, h: 5, legH: 1, eyeY: 5, armDy: 1, propDy: 1 }),
  stretch: G({ top: 2, h: 7, eyeY: 3, armDy: -1, propDy: -1 }),
  'lean-l': G({ tilt: -11, ry: -12 }),
  'lean-r': G({ tilt: 11, ry: 12 }),
  'turn-r': G({ ry: 38, side: -1, eyeL: 7.5, eyeR: 10.5, legs: 'three-r' }),
  'turn-l': G({ ry: -38, side: 1, eyeL: 4.5, eyeR: 7.5, legs: 'three-l' }),
  sit: G({ top: 5, h: 4, legH: 1, legs: 'splay', eyeY: 6, armDy: 1, propDy: 2 }),
  flop: G({ top: 7, h: 3, x: 3, w: 10, legH: 1, legs: 'splay', eyeY: 8, armDy: 3, propDy: 4 }),
  tuck: G({ top: 2, h: 6, legH: 1, legs: 'tuck', eyeY: 3, armDy: -1, propDy: -1 }),
}

export type Eyes = 'open' | 'wide' | 'blink' | 'closed' | 'happy' | 'dizzy'
export type Arms = 'rest' | 'raise' | 'wave' | 'flap' | 'type'
export type Motion = 'none' | 'bob' | 'hop' | 'pace' | 'shake' | 'wobble' | 'breathe' | 'beat' | 'lean'

/** Arm heights (y of the 2x2 arm blocks: left, right) for a pose at an animation frame. */
export function armYs(arms: Arms, frame: number): [number, number] {
  const f = frame % 2
  switch (arms) {
    case 'raise': return [3, 3]
    case 'wave': return [5, f ? 3 : 4]
    case 'flap': return [f ? 3 : 4, f ? 4 : 3]
    case 'type': return [f ? 5 : 4, f ? 4 : 5]
    default: return [5, 5]
  }
}

/** Leg x positions (1x2 blocks) per walking frame. */
export const LEG_XS = [[4, 6, 9, 11], [4, 7, 8, 11]]

/** Props are pixel grids on the 16x12 canvas; the crab body sits at x=4..11, y=3..10. */
export function propsFor(state: string, f: number): Layer[] {
  switch (state) {
    case 'thinking': {
      const dots = f % 4
      return [
        { x: 11, y: 0, rows: ['.LLL.', 'LLLLL', '.LLL.'] },
        { x: 10, y: 2, rows: ['L'] },
        ...Array.from({ length: Math.min(dots, 3) }, (_, i) => ({ x: 12 + i, y: 1, rows: ['E'] })),
      ]
    }
    case 'working':
      return [{ x: 12, y: 0, rows: f % 2 ? ['..TT', '..T.', '.T..', 'T...'] : ['TT..', '.T..', '..T.', '...T'] }]
    case 'celebrating': {
      const o = f % 2
      return [
        { x: o, y: o, rows: ['.Y.', 'YYY', '.Y.'] },
        { x: 13 - o, y: 2 - o, rows: ['.Y.', 'YYY', '.Y.'] },
        ...(f % 4 < 2 ? [{ x: 7, y: 0, rows: ['Y'] }] : []),
      ]
    }
    case 'sleeping': {
      const st = f % 8
      const out: Layer[] = []
      if (st >= 2) out.push({ x: 12, y: 2, rows: ['LL', '.L'] })
      if (st >= 4) out.push({ x: 13, y: 0, rows: ['LLL', '.L.'] })
      return out
    }
    case 'reading':
      return [
        { x: 4, y: 7, rows: ['PPPPPPPP', f % 8 < 4 ? 'PLLPLLLP' : 'PLKPLLLP', f % 8 < 4 ? 'PLKPLKLP' : 'PLKPLLKP', 'PPPPPPPP'] },
        ...(f % 8 === 7 ? [{ x: 7, y: 6, rows: ['LL'] }] : []),
      ]
    case 'inspecting': {
      const sweep = [0, 1, 2, 1][f % 4]
      return [
        { x: 4, y: 7, rows: ['.YY.', 'YYYY', 'KKKK'] },
        { x: 8 + sweep, y: 7, rows: ['.pp.', 'p..p', '.pp.'] },
        { x: 11 + sweep, y: 10, rows: ['K'] },
      ]
    }
    case 'music':
      return [
        { x: 4, y: 2, rows: ['KKKKKKKK'] },
        { x: 3, y: 3, rows: ['PK', 'PK'] },
        { x: 11, y: 3, rows: ['KP', 'KP'] },
        { x: 0, y: 4 - (f % 4), rows: ['.LL', '.L.', 'LL.'] },
        { x: 14, y: 1 + (f % 4), rows: ['LL', 'L.', 'L.'] },
      ]
    case 'holding-spool':
      return [{ x: 5, y: 7, rows: f % 4 < 2 ? ['.GGGGG', 'GKGLGK', 'GKGLGK', '.GGGGG'] : ['.GGGGG', 'GKLGGK', 'GKLGGK', '.GGGGG'] }]
    default:
      return []
  }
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
