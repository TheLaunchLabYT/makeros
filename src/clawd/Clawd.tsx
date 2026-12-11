import { memo } from 'react'
import { armYs, H, LEG_XS, PALETTE, propsFor, W, type Arms, type Eyes, type Layer, type Motion } from './sprites'
import type { ClawdState } from '@/store/clawd'

function rects(layer: Layer, keyPrefix: string) {
  const out: JSX.Element[] = []
  layer.rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const fill = PALETTE[row[x]]
      if (fill) out.push(<rect key={`${keyPrefix}-${x}-${y}`} x={layer.x + x} y={layer.y + y} width={1} height={1} fill={fill} />)
    }
  })
  return out
}

const EYE_L = 5
const EYE_R = 10
const EYE_Y = 4

function EyesLayer({ eyes, dx, dy, frame }: { eyes: Eyes; dx: number; dy: number; frame: number }) {
  const E = PALETTE.E
  const stroke = { stroke: E, strokeWidth: 0.45, fill: 'none', strokeLinecap: 'square' as const }
  switch (eyes) {
    case 'wide':
      return <g>{[EYE_L, EYE_R].map((x) => <rect key={x} x={x - 0.25 + dx} y={EYE_Y - 0.25 + dy} width={1.5} height={1.5} fill={E} />)}</g>
    case 'blink':
      return <g>{[EYE_L, EYE_R].map((x) => <rect key={x} x={x + dx} y={EYE_Y + 0.35} width={1} height={0.3} fill={E} />)}</g>
    case 'closed':
      return <path d={`M${EYE_L} 4.5 H${EYE_L + 1} M${EYE_R} 4.5 H${EYE_R + 1}`} {...stroke} />
    case 'happy':
      return <path d="M5.1 4.1 L5.9 4.5 L5.1 4.9 M10.9 4.1 L10.1 4.5 L10.9 4.9" {...stroke} />
    case 'dizzy':
      return (
        <g {...stroke} strokeWidth={0.3}>
          {[EYE_L + 0.5, EYE_R + 0.5].map((cx, i) => (
            <path key={i} transform={`rotate(${frame * 90} ${cx} 4.5)`} d={`M${cx} 4.5 h0.3 v0.3 h-0.6 v-0.6 h0.9 v0.9 h-1.2 v-1.2`} />
          ))}
        </g>
      )
    default:
      return <g>{[EYE_L, EYE_R].map((x) => <rect key={x} x={x + dx} y={EYE_Y + dy} width={1} height={1} fill={E} />)}</g>
  }
}

export interface ClawdViewProps {
  state: ClawdState
  size: number
  eyes: Eyes
  eyeDx?: number
  eyeDy?: number
  arms: Arms
  motion: Motion
  frame: number
}

/** Draws one animation frame. Behaviour (what to show when) lives in useClawdBrain. */
export const Clawd = memo(function Clawd({ state, size, eyes, eyeDx = 0, eyeDy = 0, arms, motion, frame }: ClawdViewProps) {
  const B = PALETTE.B
  const [ly, ry] = armYs(arms, frame)
  const legs = LEG_XS[frame % 2]
  return (
    <svg
      width={size} height={Math.round((size * H) / W)} viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges" aria-hidden focusable="false"
      className={`clawd-sprite clawd-m-${motion}`}
    >
      <rect x={2} y={ly} width={2} height={2} fill={B} />
      <rect x={12} y={ry} width={2} height={2} fill={B} />
      <rect x={4} y={3} width={8} height={6} fill={B} />
      {legs.map((x) => <rect key={x} x={x} y={9} width={1} height={2} fill={B} />)}
      <g shapeRendering="geometricPrecision"><EyesLayer eyes={eyes} dx={eyeDx} dy={eyeDy} frame={frame} /></g>
      {propsFor(state, frame).flatMap((l, i) => rects(l, `p${i}`))}
    </svg>
  )
})
