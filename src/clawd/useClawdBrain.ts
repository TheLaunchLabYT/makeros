import { useCallback, useEffect, useRef, useState } from 'react'
import type { Arms, Eyes, Motion } from './sprites'
import type { ClawdState } from '@/store/clawd'

export interface Look { eyes: Eyes; eyeDx: number; eyeDy: number; arms: Arms; motion: Motion; frame: number }
interface Beat { eyes?: Eyes; arms?: Arms; motion?: Motion; dx?: number; dy?: number }

const TICK = 230
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]

/** Random little behaviours Clawd does on his own, per state. */
const BEATS: Record<string, Beat[]> = {
  idle: [
    { eyes: 'open', dx: -0.5 }, { eyes: 'open', dx: 0.5 }, { eyes: 'open', dy: -0.4 },
    { eyes: 'happy', arms: 'wave', motion: 'hop' }, { eyes: 'wide' }, { eyes: 'dizzy', motion: 'wobble' },
    { eyes: 'happy', arms: 'raise' }, { motion: 'pace' }, { arms: 'flap', eyes: 'happy', motion: 'hop' },
  ],
  thinking: [{ eyes: 'wide', arms: 'raise', motion: 'hop' }, { eyes: 'closed' }, { motion: 'pace' }],
  working: [{ eyes: 'wide' }, { eyes: 'happy' }],
  celebrating: [{ eyes: 'dizzy', motion: 'wobble' }],
  sleeping: [{ eyes: 'open', motion: 'shake' }, { arms: 'wave' }],
  reading: [{ eyes: 'wide' }, { eyes: 'happy' }, { arms: 'wave' }, { eyes: 'closed' }],
  inspecting: [{ eyes: 'happy', motion: 'hop' }, { eyes: 'dizzy', motion: 'wobble' }, { arms: 'raise', eyes: 'wide' }],
  music: [{ eyes: 'closed', motion: 'hop' }, { arms: 'raise', eyes: 'happy', motion: 'hop' }],
  'holding-spool': [{ eyes: 'happy', arms: 'raise', motion: 'hop' }, { eyes: 'wide' }, { eyes: 'closed' }],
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
      { eyes: 'happy', arms: 'wave', motion: 'hop' },
      { eyes: 'dizzy', motion: 'wobble' },
      { eyes: 'wide', arms: 'raise', motion: 'shake' },
      { eyes: 'happy', arms: 'flap', motion: 'hop' },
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
    motion: paused ? 'none' : (beat?.motion ?? base.motion),
    frame: paused ? 0 : frame,
  }
  return { look, react }
}
