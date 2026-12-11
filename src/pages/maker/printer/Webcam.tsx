import { Badge, cn } from '@/ui'
import { ModelPreview } from '../components/ModelPreview'
import { usePrinter } from './store'

/** Placeholder chamber camera: a lightweight SVG scene, no video. Print rises with progress. */
export function Webcam() {
  const { job, progress, status, light } = usePrinter()
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const shown = status === 'idle' || !job ? 0 : progress
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-bg">
      {/* chamber */}
      <div className={cn('absolute inset-0 transition-opacity duration-state', light ? 'opacity-100' : 'opacity-40')}>
        <div className="absolute inset-x-0 top-0 h-1/3 bg-sidebar" />
        <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <polygon points="20,66 80,40 140,66 80,92" className="fill-surface-3" />
          <polygon points="20,66 80,92 80,96 20,70" className="fill-black/40" />
          <polygon points="140,66 80,92 80,96 140,70" className="fill-black/60" />
          <rect x="18" y="14" width="2" height="54" className="fill-surface-2" />
          <rect x="140" y="14" width="2" height="54" className="fill-surface-2" />
          <rect x="18" y="14" width="124" height="3" className="fill-surface-2" />
          <rect x="68" y="18" width="24" height="9" rx="2" className="fill-surface-2" />
        </svg>
        {job && (
          <div className="absolute left-1/2 top-[34%] h-[52%] w-[40%] -translate-x-1/2" style={{ clipPath: `inset(${100 - Math.max(shown, 6)}% 0 0 0)` }}>
            <ModelPreview kind={job.kind} color={job.color} label={`${job.name} on the plate`} />
          </div>
        )}
      </div>
      <div className="absolute left-3 top-3 flex items-center gap-2">
        <Badge tone={status === 'printing' ? 'danger' : 'neutral'}>
          <span className={cn('mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current', status === 'printing' && 'animate-pulse')} />Live
        </Badge>
        <Badge>Simulated camera</Badge>
      </div>
      <div className="absolute bottom-3 left-3 text-xs tabular-nums text-text-2">Chamber cam · {time}</div>
      {!job && <div className="absolute inset-0 grid place-items-center text-sm text-text-2">Build plate empty</div>}
    </div>
  )
}
