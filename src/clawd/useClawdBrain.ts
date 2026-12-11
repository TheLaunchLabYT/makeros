import { useCallback, useEffect, useRef, useState } from 'react'
import type { Arms, Eyes, Motion, Pose } from './sprites'
import type { ClawdState } from '@/store/clawd'

export interface Look { pose: Pose; walking: boolean; eyes: Eyes; eyeDx: number; eyeDy: number; arms: Arms; motion: Motion; frame: number }
interface Beat { pose?: Pose; eyes?: Eyes; arms?: Arms; motion?: Motion; dx?: number; dy?: number }

const TICK = 230
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]

/** Random little behaviours Clawd does on his own, per state. */
const BEATS: Record<string, Beat[]> = {
  idle: [
    { eyes: 'open', dx: -0.5 }, { eyes: 'open', dx: 0.5 }, { pose: 'turn-r', eyes: 'open' }, { pose: 'turn-l', eyes: 'open' },
    { pose: 'lean-l', eyes: 'happy' }, { pose: 'lean-r', eyes: 'happy', arms: 'wave' }, { pose: 'stretch', eyes: 'wide', arms: 'raise' },
    { pose: 'crouch', eyes: 'wide' }, { pose: 'sit', eyes: 'closed' }, { eyes: 'happy', arms: 'wave', motion: 'hop' },
    { eyes: 'dizzy', motion: 'wobble' }, { pose: 'tuck', eyes: 'happy', arms: 'raise', motion: 'hop' }, { motion: 'pace', pose: 'turn-r' },
  ],
  thinking: [{ pose: 'stretch', eyes: 'wide', arms: 'raise' }, { pose: 'turn-r' }, { pose: 'turn-l' }, { eyes: 'closed', pose: 'sit' }],
  working: [{ eyes: 'wide', pose: 'stretch' }, { eyes: 'happy', pose: 'lean-r' }, { pose: 'turn-r' }],
  celebrating: [{ eyes: 'dizzy', motion: 'wobble', pose: 'lean-l' }, { pose: 'turn-r', eyes: 'happy' }],
  sleeping: [{ eyes: 'open', pose: 'sit', motion: 'shake' }, { arms: 'wave', pose: 'flop' }],
  reading: [{ eyes: 'wide', pose: 'stretch' }, { eyes: 'happy', pose: 'lean-r' }, { eyes: 'closed' }, { pose: 'turn-r' }],
  inspecting: [{ eyes: 'happy', pose: 'tuck', motion: 'hop' }, { eyes: 'dizzy', motion: 'wobble' }, { pose: 'stretch', eyes: 'wide' }, { pose: 'turn-l' }],
  music: [{ eyes: 'closed', pose: 'lean-r' }, { arms: 'raise', eyes: 'happy', pose: 'tuck', motion: 'hop' }],
  'holding-spool': [{ eyes: 'happy', arms: 'raise', pose: 'tuck', motion: 'hop' }, { eyes: 'wide', pose: 'turn-r' }, { eyes: 'closed', pose: 'lean-l' }],
}

/** Poses that continuously follow the frame counter (dancing, hunching, jumping jacks). */
function poseFor(state: ClawdState, frame: number): Pose {
  switch (state) {
    case 'working': return frame % 8 < 6 ? 'crouch' : 'stand'
    case 'celebrating': return ['tuck', 'stretch', 'tuck', 'stand'][frame % 4] as Pose
    case 'sleeping': return 'flop'
    case 'reading': return 'sit'
    case 'music': return (['lean-l', 'stand', 'lean-r', 'stand'] as Pose[])[Math.floor(frame / 2) % 4]
    case 'thinking': return frame % 24 < 12 ? 'lean-l' : 'turn-r'
    case 'inspecting': return frame % 20 < 12 ? 'turn-r' : 'crouch'
    default: return 'stand'
  }
}

const BASE: Record<ClawdState, { eyes: Eyes; arms: Arms; motion: Motion; dy?: number }> = {
  idle: { eyes: 'open', arms: 'rest', motion: 'bob' },
  thinking: { eyes: 'open', arms: 'rest', motion: 'lean' },
  working: { eyes: 'open', arms: 'type', motion: 'shake', dy: 0.35 },
  celebrating: { eyes: 'happy', arms: 'flap', motion: 'hop' },
  sleeping: { eyes: 'closed', arms: 'rest', motion: 'breathe' },
  reading: { eyes: 'open', arms: 'rest', motion: 'bob', dy: 0.3 },
  inspecting: { eyes: 'wide', arms: 'rest', motion: 'lean' },
  music: { eyes: 'happy', arms: 'flap', motion: 'beat' },
  'holding-spool': { eyes: 'open', arms: 'rest', motion: 'bob', dy: 0.3 },
}

/** Drives Clawd's expression, arms, motion and frame counter. Static when `paused`. */
export function useClawdBrain(state: ClawdState, paused: boolean) {
  const [frame, setFrame] = useState(0)
  const [beat, setBeat] = useState<Beat | null>(null)
  const [blink, setBlink] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)) }

  // frame ticker (pauses when the tab is hidden)
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => { if (!document.hidden) setFrame((f) => (f + 1) % 1024) }, TICK)
    return () => clearInterval(id)
  }, [paused])

  // random behaviours + blinking
  useEffect(() => {
    if (paused) { setBeat(null); setBlink(false); return }
    let alive = true
    const loopBeat = () => {
      if (!alive) return
      const b = pick(BEATS[state] ?? BEATS.idle)
      setBeat(b)
      later(() => { if (alive) setBeat(null) }, 1400 + Math.random() * 600)
      later(loopBeat, 2800 + Math.random() * 3200)
    }
    const loopBlink = () => {
      if (!alive) return
      if (state !== 'sleeping') { setBlink(true); later(() => alive && setBlink(false), 140) }
      later(loopBlink, 1800 + Math.random() * 2600)
    }
    later(loopBeat, 900 + Math.random() * 1500)
    later(loopBlink, 700 + Math.random() * 1200)
    const ts = timers.current
    return () => { alive = false; ts.forEach(clearTimeout); ts.length = 0; setBeat(null) }
  }, [state, paused])

  /** one-off reaction, e.g. when clicked */
  const react = useCallback(() => {
    const r = pick<Beat>([
      { eyes: 'happy', arms: 'wave', motion: 'hop', pose: 'tuck' },
      { eyes: 'dizzy', motion: 'wobble', pose: 'lean-l' },
      { eyes: 'wide', arms: 'raise', motion: 'shake', pose: 'stretch' },
      { eyes: 'happy', arms: 'flap', motion: 'hop', pose: 'turn-r' },
    ])
    setBeat(r)
    later(() => setBeat(null), 1500)
  }, [])

  const base = BASE[state] ?? BASE.idle
  let eyes = beat?.eyes ?? base.eyes
  let dx = beat?.dx ?? 0
  let dy = beat?.dy ?? base.dy ?? 0
  if (!beat) {
    const s = Math.floor(frame / 6)
    if (state === 'thinking') { dy = -0.4; dx = [0.5, 0, -0.5, 0][s % 4] }
    else if (state === 'reading') dx = [-0.5, 0.5, -0.5, 0.5][Math.floor(frame / 3) % 4] * 0.9
    else if (state === 'inspecting') dx = [-0.5, 0, 0.5, 0][Math.floor(frame / 2) % 4]
    else if (state === 'holding-spool') dx = [0, 0.3, 0, -0.3][Math.floor(frame / 2) % 4]
  }
  if (blink && (eyes === 'open' || eyes === 'wide')) eyes = 'blink'
  const look: Look = {
    eyes, eyeDx: dx, eyeDy: dy,
    arms: beat?.arms ?? base.arms,
    pose: paused ? (state === 'sleeping' ? 'flop' : state === 'reading' ? 'sit' : 'stand') : (beat?.pose ?? poseFor(state, frame)),
    walking: !paused && (beat?.motion === 'pace' || state === 'working' || state === 'music' || state === 'celebrating'),
    motion: paused ? 'none' : (beat?.motion ?? base.motion),
    frame: paused ? 0 : frame,
  }
  return { look, react }
}
