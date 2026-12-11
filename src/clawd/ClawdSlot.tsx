import { useCallback, useEffect, useRef, useState } from 'react'
import type { ClawdState } from '@/store/clawd'
import { useClawd } from '@/store/clawd'
import { usePrefs } from '@/store/prefs'
import { Clawd } from './Clawd'
import { LINES } from './sprites'
import { useClawdBrain } from './useClawdBrain'
import './clawd.css'

export type { ClawdState }
export type ClawdAnchor = 'corner' | 'inline'
export interface ClawdSlotProps {
  state?: ClawdState
  anchor?: ClawdAnchor
  /** px (width of the sprite) */
  size?: number
}

const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Clawd, the pixel crab. Pages render <ClawdSlot state="..."/> only.
 * - Hidden entirely when Settings > Clawd is off.
 * - Click/tap/Enter opens a small speech bubble (auto-closes).
 * - `corner` is fixed bottom-right (optionally wanders along the bottom edge); `inline` flows in layout.
 */
export function ClawdSlot({ state = 'idle', anchor = 'inline', size = 48 }: ClawdSlotProps) {
  const enabled = usePrefs((s) => s.clawdEnabled)
  const wander = usePrefs((s) => s.clawdWander)
  const chatty = usePrefs((s) => s.clawdSpeech)
  const storeBubble = useClawd((s) => s.bubble)
  const [local, setLocal] = useState<string | null>(null)
  const t = useRef<ReturnType<typeof setTimeout>>()
  const idx = useRef(0)
  const [left, setLeft] = useState(92) // % along the bottom edge, corner only

  const rm = usePrefs((s) => s.settings.reduceMotion)
  const { look, react } = useClawdBrain(state, rm || reducedMotion())

  const onClick = useCallback(() => {
    react()
    if (!chatty) return
    const lines = LINES[state] ?? LINES.idle
    idx.current = (idx.current + 1) % lines.length
    setLocal(lines[idx.current])
    if (t.current) clearTimeout(t.current)
    t.current = setTimeout(() => setLocal(null), 4000)
  }, [state, chatty, react])
  useEffect(() => () => { if (t.current) clearTimeout(t.current) }, [])

  // optional wander: drift between a few spots along the bottom edge, rarely
  useEffect(() => {
    if (anchor !== 'corner' || !wander || !enabled || reducedMotion()) return
    const id = setInterval(() => setLeft(70 + Math.round(Math.random() * 25)), 20000)
    return () => clearInterval(id)
  }, [anchor, wander, enabled])

  if (!enabled) return null
  const bubble = local ?? (anchor === 'corner' && chatty ? storeBubble : null)

  const body = (
    <button
      type="button" onClick={onClick}
      aria-label={`Clawd the crab, ${state}. Activate for a message.`}
      className="relative block rounded-md p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <Clawd state={state} size={size} {...look} />
    </button>
  )
  const bubbleEl = bubble && (
    <div role="status" className="clawd-bubble absolute bottom-full right-0 mb-1 w-max max-w-[200px] rounded-md border border-border bg-surface-2 px-3 py-2 text-xs text-text shadow-pop">
      {bubble}
    </div>
  )

  if (anchor === 'corner') {
    return (
      <div
        data-clawd-state={state} data-clawd-anchor="corner"
        className={`fixed bottom-[88px] z-30 hidden sm:block ${wander ? 'clawd-wander' : ''}`}
        style={wander ? { left: `${left}%`, transform: 'translateX(-100%)' } : { right: 16 }}
      >
        {bubbleEl}{body}
      </div>
    )
  }
  return (
    <span data-clawd-state={state} data-clawd-anchor="inline" className="relative inline-block align-middle">
      {bubbleEl}{body}
    </span>
  )
}
export default ClawdSlot
