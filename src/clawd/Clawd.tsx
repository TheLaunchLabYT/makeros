import { memo } from 'react'
import { armYs, H, LEG_XS, PALETTE, POSES, propsFor, W, type Arms, type Eyes, type Layer, type Motion, type Pose } from './sprites'
import type { ClawdState } from '@/store/clawd'

const SHADE = '#B8583F' // thickness edge
const LIGHT = '#E8896B' // top highlight
const SIDE = '#C4694C' // 3/4 side face

function rects(layer: Layer, keyPrefix: string, dy: number) {
  const out: JSX.Element[] = []
  const held = layer.y >= 6
  layer.rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const fill = PALETTE[row[x]]
      if (fill) out.push(<rect key={`${keyPrefix}-${x}-${y}`} x={layer.x + x} y={layer.y + y + (held ? dy : 0)} width={1} height={1} fill={fill} />)
    }
  })
  return out
}

function EyesLayer({ eyes, xL, xR, y, dx, dy, frame }: { eyes: Eyes; xL: number; xR: number; y: number; dx: number; dy: number; frame: number }) {
  const E = PALETTE.E
  const stroke = { stroke: E, strokeWidth: 0.45, fill: 'none', strokeLinecap: 'square' as const }
  const xs = [xL, xR]
  switch (eyes) {
    case 'wide':
      return <g>{xs.map((x) => <rect key={x} x={x - 0.25 + dx} y={y - 0.25 + dy} width={1.5} height={1.5} fill={E} />)}</g>
    case 'blink':
      return <g>{xs.map((x) => <rect key={x} x={x + dx} y={y + 0.35} width={1} height={0.3} fill={E} />)}</g>
    case 'closed':
      return <path d={`M${xL} ${y + 0.5} h1 M${xR} ${y + 0.5} h1`} {...stroke} />
    case 'happy':
      return <path d={`M${xL + 0.1} ${y + 0.1} L${xL + 0.9} ${y + 0.5} L${xL + 0.1} ${y + 0.9} M${xR + 0.9} ${y + 0.1} L${xR + 0.1} ${y + 0.5} L${xR + 0.9} ${y + 0.9}`} {...stroke} />
    case 'dizzy':
      return (
        <g {...stroke} strokeWidth={0.3}>
          {xs.map((x, i) => {
            const cx = x + 0.5, cy = y + 0.5
            return <path key={i} transform={`rotate(${frame * 90} ${cx} ${cy})`} d={`M${cx} ${cy} h0.3 v0.3 h-0.6 v-0.6 h0.9 v0.9 h-1.2 v-1.2`} />
          })}
        </g>
      )
    default:
      return <g>{xs.map((x) => <rect key={x} x={x + dx} y={y + dy} width={1} height={1} fill={E} />)}</g>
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
  pose: Pose
  /** true when legs should scuttle */
  walking: boolean
}

/** Draws one animation frame. Behaviour (what to show when) lives in useClawdBrain. */
export const Clawd = memo(function Clawd({ state, size, eyes, eyeDx = 0, eyeDy = 0, arms, motion, frame, pose, walking, }: ClawdViewProps) {
  const B = PALETTE.B
  const g = POSES[pose]
  const [ly0, ry0] = armYs(arms, frame)
  const ly = ly0 + g.armDy, ry = ry0 + g.armDy
  const lx = g.x - 2, rx = g.x + g.w
  const legXs = LEG_XS[walking ? frame % 2 : 0]
  const height = Math.round((size * H) / W)
  const flat = pose === 'flop' || pose === 'sit'

  // limbs drawn twice: thickness edge (offset) then the lit face
  const limbs = (fill: string, ox: number, oy: number) => (
    <g fill={fill} transform={`translate(${ox} ${oy})`}>
      {g.side === 0 || g.side === 1 ? <rect x={lx} y={ly} width={2} height={2} /> : <rect x={lx + 1} y={ly} width={1} height={2} />}
      {g.side === 0 || g.side === -1 ? <rect x={rx} y={ry} width={2} height={2} /> : <rect x={rx} y={ry} width={1} height={2} />}
      <rect x={g.x} y={g.top} width={g.w} height={g.h} />
    </g>
  )
  const legBase = g.top + g.h
  let legRects: [number, number, number, number][] = []
  if (g.legs === 'walk') legRects = legXs.map((x) => [x, legBase, 1, g.legH])
  else if (g.legs === 'tuck') legRects = [[4, legBase, 2, 1], [6, legBase, 1, 1], [9, legBase, 1, 1], [10, legBase, 2, 1]]
  else if (g.legs === 'splay') legRects = [[g.x - 1, legBase - 1, 2, 1], [g.x + 1, legBase, 1, 1], [g.x + g.w - 2, legBase, 1, 1], [g.x + g.w - 1, legBase - 1, 2, 1]]
  else if (g.legs === 'three-r') legRects = (walking && frame % 2 ? [5, 7, 10] : [5, 8, 10]).map((x) => [x, legBase, 1, g.legH])
  else legRects = (walking && frame % 2 ? [5, 8, 10] : [5, 7, 10]).map((x) => [x, legBase, 1, g.legH])

  return (
    <div
      className="clawd-3d relative"
      style={{ width: size, height: height + 4, transform: `perspective(${size * 5}px) rotateY(${g.ry}deg)` }}
    >
      <span className="clawd-shadow" style={{ width: size * 0.62, height: Math.max(3, size * 0.07) }} />
      <svg
        width={size} height={height} viewBox={`0 0 ${W} ${H}`}
        shapeRendering="crispEdges" aria-hidden focusable="false"
        className={`clawd-sprite clawd-m-${motion}`}
      >
        <g>
          {legRects.map(([x, y, w, h], i) => <rect key={`d${i}`} x={x + 0.4} y={y + 0.3} width={w} height={h} fill={SHADE} />)}
          {legRects.map(([x, y, w, h], i) => <rect key={`l${i}`} x={x} y={y} width={w} height={h} fill={B} />)}
        </g>
        <g transform={`rotate(${g.tilt} 8 ${legBase})`}>
          {limbs(SHADE, 0.45, 0.45)}
          {limbs(B, 0, 0)}
          {/* light from the top-left: highlight on top edge, shaded strip on the far/under side */}
          <rect x={g.x} y={g.top} width={g.w} height={0.45} fill={LIGHT} />
          <rect x={g.x} y={g.top + g.h - 0.45} width={g.w} height={0.45} fill={SHADE} opacity={0.55} />
          {g.side !== 0 && <rect x={g.side === -1 ? g.x : g.x + g.w - 1.2} y={g.top} width={1.2} height={g.h} fill={SIDE} />}
          {!flat && <rect x={g.x} y={g.top} width={0.5} height={g.h} fill={SIDE} opacity={0.35} />}
          <g shapeRendering="geometricPrecision">
            <EyesLayer eyes={eyes} xL={g.eyeL} xR={g.eyeR} y={g.eyeY} dx={eyeDx} dy={eyeDy} frame={frame} />
          </g>
        </g>
        {propsFor(state, frame).flatMap((l, i) => rects(l, `p${i}`, g.propDy))}
      </svg>
    </div>
  )
})
