import { memo } from 'react'
import { BODY_ARMS_DOWN, BODY_CLOSED, BODY_ROWS, H, LEGS_A, LEGS_B, PALETTE, PROPS, STATE_PROP, W, type Layer } from './sprites'
import type { ClawdState } from '@/store/clawd'

function rects(layer: Layer, keyPrefix: string) {
  const out: JSX.Element[] = []
  layer.rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x]
      const fill = PALETTE[c]
      if (fill) out.push(<rect key={`${keyPrefix}-${x}-${y}`} x={layer.x + x} y={layer.y + y} width={1} height={1} fill={fill} />)
    }
  })
  return out
}

/** Draws the sprite for a state. CSS classes (clawd.css) drive the animation. */
export const Clawd = memo(function Clawd({ state, size }: { state: ClawdState; size: number }) {
  const closed = state === 'sleeping'
  const down = state === 'holding-spool' || state === 'reading' || state === 'inspecting'
  const body = closed ? BODY_CLOSED : down ? BODY_ARMS_DOWN : BODY_ROWS
  const prop = STATE_PROP[state]
  return (
    <svg
      width={size} height={Math.round((size * H) / W)} viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges" aria-hidden focusable="false"
      className={`clawd-sprite clawd-${state}`}
    >
      <g className="clawd-body">
        {rects({ rows: body, x: 1, y: 3 }, 'b')}
        <g className="clawd-legs-a">{rects({ rows: LEGS_A, x: 1, y: 12 }, 'la')}</g>
        <g className="clawd-legs-b">{rects({ rows: LEGS_B, x: 1, y: 12 }, 'lb')}</g>
      </g>
      {prop && <g className="clawd-prop">{PROPS[prop].flatMap((l, i) => rects(l, `p${i}`))}</g>}
    </svg>
  )
})
