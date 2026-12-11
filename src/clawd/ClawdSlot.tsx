import type { ClawdState } from '@/store/clawd'

export type { ClawdState }
export type ClawdAnchor = 'corner' | 'inline'
export interface ClawdSlotProps {
  state?: ClawdState
  anchor?: ClawdAnchor
  /** px */
  size?: number
}

/**
 * PLACEHOLDER (T1). T6 replaces the implementation and keeps these props.
 * Pages only ever render <ClawdSlot state="..."/>; they never import sprites.
 */
export function ClawdSlot({ state = 'idle', anchor = 'inline', size = 48 }: ClawdSlotProps) {
  return <span data-clawd-state={state} data-clawd-anchor={anchor} aria-hidden style={{ display: 'none', width: size, height: size }} />
}
export default ClawdSlot
