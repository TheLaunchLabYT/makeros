import { useId } from 'react'
import type { PreviewKind } from '../mock/models'
import { cn } from '@/ui'

/**
 * Lightweight isometric placeholder previews (pure SVG, no WebGL).
 * Shapes are drawn from the model's filament colour with black/white overlays for shading.
 */
const COS = Math.cos(Math.PI / 6)
const SIN = 0.5
const proj = (x: number, y: number, z: number): [number, number] => [(x - y) * COS, (x + y) * SIN - z]
const pts = (a: [number, number][]) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

function Cuboid({ x, y, z = 0, w, d, h, color }: { x: number; y: number; z?: number; w: number; d: number; h: number; color: string }) {
  const p = (dx: number, dy: number, dz: number) => proj(x + dx, y + dy, z + dz)
  return (
    <g>
      <polygon points={pts([p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)])} fill={color} />
      <polygon points={pts([p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)])} className="fill-black/30" />
      <polygon points={pts([p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)])} fill={color} />
      <polygon points={pts([p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)])} className="fill-black/45" />
      <polygon points={pts([p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)])} fill={color} />
      <polygon points={pts([p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)])} className="fill-white/10" />
    </g>
  )
}

function Cyl({ x, y, z = 0, r, h, color, hole }: { x: number; y: number; z?: number; r: number; h: number; color: string; hole?: number }) {
  const [cx, cy] = proj(x, y, z + h)
  const rx = r * 1.2247, ry = r * 0.7071
  const body = `M ${cx - rx} ${cy} v ${h} a ${rx} ${ry} 0 0 0 ${2 * rx} 0 v ${-h} Z`
  return (
    <g>
      <path d={body} fill={color} />
      <path d={body} className="fill-black/35" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} className="fill-white/10" />
      {hole ? <ellipse cx={cx} cy={cy} rx={hole * 1.2247} ry={hole * 0.7071} className="fill-black/55" /> : null}
    </g>
  )
}

function Cone({ x, y, z = 0, r, h, color }: { x: number; y: number; z?: number; r: number; h: number; color: string }) {
  const [bx, by] = proj(x, y, z)
  const rx = r * 1.2247, ry = r * 0.7071
  const body = `M ${bx - rx} ${by} L ${bx} ${by - h} L ${bx + rx} ${by} a ${rx} ${ry} 0 0 1 ${-2 * rx} 0 Z`
  return (
    <g>
      <path d={body} fill={color} />
      <path d={`M ${bx} ${by - h} L ${bx + rx} ${by} a ${rx} ${ry} 0 0 1 ${-rx} ${ry} Z`} className="fill-black/35" />
    </g>
  )
}

function Scene({ kind, color }: { kind: PreviewKind; color: string }) {
  switch (kind) {
    case 'box':
      return (
        <g>
          <Cuboid x={-34} y={-14} w={68} d={28} h={14} color={color} />
          <Cuboid x={-30} y={-10} z={14} w={14} d={20} h={22} color={color} />
          <Cuboid x={-8} y={-10} z={14} w={14} d={20} h={30} color={color} />
          <Cuboid x={14} y={-10} z={14} w={14} d={20} h={18} color={color} />
        </g>
      )
    case 'vase':
      return (
        <g>
          <Cyl x={0} y={0} r={20} h={10} color={color} />
          <Cyl x={0} y={0} z={10} r={25} h={16} color={color} />
          <Cyl x={0} y={0} z={26} r={20} h={16} color={color} hole={14} />
        </g>
      )
    case 'gear': {
      const teeth = Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2
        return { x: Math.cos(a) * 30, y: Math.sin(a) * 30, k: i }
      }).sort((a, b) => (a.x + a.y) - (b.x + b.y))
      return (
        <g>
          {teeth.map((t) => <Cyl key={t.k} x={t.x} y={t.y} r={6} h={12} color={color} />)}
          <Cyl x={0} y={0} r={27} h={12} color={color} hole={9} />
        </g>
      )
    }
    case 'cone':
      return (
        <g>
          <Cone x={-26} y={8} r={14} h={46} color={color} />
          <Cone x={22} y={12} r={12} h={34} color={color} />
          <Cone x={0} y={-12} r={18} h={62} color={color} />
        </g>
      )
    case 'ring':
      return (
        <g>
          <Cyl x={0} y={0} r={34} h={10} color={color} hole={20} />
          <Cyl x={0} y={0} z={10} r={34} h={4} color={color} hole={20} />
        </g>
      )
    case 'boat':
      return (
        <g>
          <Cuboid x={-34} y={-12} w={68} d={24} h={12} color={color} />
          <Cuboid x={-14} y={-8} z={12} w={26} d={16} h={14} color={color} />
          <Cyl x={-2} y={0} z={26} r={5} h={12} color={color} />
        </g>
      )
    case 'stand':
      return (
        <g>
          <Cuboid x={-30} y={-22} w={60} d={44} h={6} color={color} />
          <Cuboid x={-30} y={6} z={6} w={60} d={6} h={38} color={color} />
          <Cuboid x={-30} y={-14} z={6} w={60} d={6} h={10} color={color} />
        </g>
      )
  }
}

export interface ModelPreviewProps { kind: PreviewKind; color: string; className?: string; label?: string }

export function ModelPreview({ kind, color, className, label }: ModelPreviewProps) {
  const id = useId()
  return (
    <svg
      viewBox="-80 -80 160 130" role="img" aria-label={label ?? `${kind} preview`} preserveAspectRatio="xMidYMid meet"
      className={cn('block h-full w-full', className)}
    >
      <title id={id}>{label ?? `${kind} preview`}</title>
      <ellipse cx="0" cy="26" rx="62" ry="20" className="fill-black/25" />
      <g transform="translate(0 10)"><Scene kind={kind} color={color} /></g>
    </svg>
  )
}
