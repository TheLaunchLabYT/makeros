import type { LyricLine } from '../Lyrics'

/** Original mock lyrics (not real songs). Times are spread across the track length. */
const sets: string[][] = [
  [
    'Streetlights hum a quiet tune',
    'while the city folds its hands',
    'I carry all my little maps',
    'through a thousand borrowed lands',
    '',
    'Hold the line, hold the light',
    'we are only here tonight',
    'every window is a star',
    'if you look at it just right',
    '',
    'Morning comes in soft and slow',
    'paints the rooftops, lets us go',
    'keep the echo, keep the glow',
    'we will find the way home',
  ],
  [
    'I left a note inside the rain',
    'it said the weather knows my name',
    'the river answered, bright and wide',
    'come and wash the dust inside',
    '',
    'Ohh, let it fall, let it fall',
    'we were never small at all',
    'every drop a little drum',
    'telling us that we have come',
    '',
    'Paper boats and paper skies',
    'nothing here is meant to die',
    'we will sail until we fly',
    'and the rain will sing along',
  ],
  [
    'Wires cross the empty street',
    'carry signals to my feet',
    'in the static I can hear',
    'someone calling, someone near',
    '',
    'Tune me in, tune me out',
    'every doubt a little doubt',
    'turn the dial, find the key',
    'frequency of you and me',
    '',
    'Midnight glows in amber light',
    'the whole world is left on, right',
    'hold the signal, hold it tight',
    'we are coming through',
  ],
  [
    'The garden grows in borrowed time',
    'roots are writing every rhyme',
    'slow and golden, green and deep',
    'wake the things that used to sleep',
    '',
    'Bloom again, bloom again',
    'after all the quiet rain',
    'petals open one by one',
    'greeting the returning sun',
    '',
    'Hands in earth and eyes up high',
    'seasons turn and so do I',
    'plant a wish and let it climb',
    'it will bloom in time',
  ],
]

export function lyricsFor(trackId: string, duration: number): LyricLine[] {
  let h = 0
  for (const c of trackId) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const set = sets[h % sets.length]
  const real = set.filter((l) => l)
  const intro = Math.min(14, duration * 0.07)
  const outro = Math.min(16, duration * 0.08)
  const span = duration - intro - outro
  // blank lines act as short instrumental gaps (weight 1.6)
  const weights = set.map((l) => (l ? 1 : 1.6))
  const total = weights.reduce((a, b) => a + b, 0)
  const lines: LyricLine[] = []
  let t = intro
  set.forEach((text, i) => {
    if (text) lines.push({ t: Math.round(t * 10) / 10, text })
    t += (weights[i] / total) * span
  })
  return real.length ? lines : []
}
