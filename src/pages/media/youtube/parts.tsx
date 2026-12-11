import { Link } from 'react-router-dom'
import { Avatar, cn } from '@/ui'
import { makeArt } from '../shared/art'
import { fmtCount, fmtTime } from '../shared/format'
import type { Video } from './mock/data'

/** YouTube identity colour (allowed inside this folder only). */
export const YT_RED = '#ff3b30'

export function Thumb({ v, className }: { v: Video; className?: string }) {
  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-lg bg-surface-3', className)}>
      <img src={makeArt(v.hue, v.variant, 'wide')} alt="" loading="lazy" className="h-full w-full object-cover" />
      <span className="absolute bottom-1.5 right-1.5 rounded-sm bg-bg/85 px-1.5 py-0.5 text-2xs tabular-nums">{fmtTime(v.duration)}</span>
    </div>
  )
}

export function VideoCard({ v }: { v: Video }) {
  return (
    <Link to={`/youtube/watch/${v.id}`} className="group block rounded-lg focus-visible:outline-none">
      <Thumb v={v} className="transition-transform duration-state group-hover:scale-[1.01]" />
      <div className="mt-2 flex gap-3">
        <Avatar name={v.channel} size={36} />
        <div className="min-w-0">
          <h2 className="line-clamp-2 text-sm font-medium leading-snug">{v.title}</h2>
          <p className="mt-0.5 text-xs text-text-2">{v.channel}</p>
          <p className="text-xs text-text-2">{fmtCount(v.views)} views · {v.ago}</p>
        </div>
      </div>
    </Link>
  )
}

export function VideoRow({ v, compact }: { v: Video; compact?: boolean }) {
  return (
    <Link to={`/youtube/watch/${v.id}`} className="flex gap-3 rounded-lg p-1 hover:bg-surface-2">
      <Thumb v={v} className={compact ? 'w-40 shrink-0' : 'w-48 shrink-0 md:w-64'} />
      <div className="min-w-0">
        <h2 className="line-clamp-2 text-sm font-medium leading-snug">{v.title}</h2>
        <p className="mt-1 text-xs text-text-2">{v.channel} · {fmtCount(v.views)} views · {v.ago}</p>
        {!compact && <p className="mt-2 line-clamp-2 hidden text-xs text-text-2 md:block">{v.description}</p>}
      </div>
    </Link>
  )
}
