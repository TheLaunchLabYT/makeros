import { Maximize2, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useMedia } from '@/store/media'
import { nextTrack, prevTrack } from '@/pages/media/playback'
import { IconButton, ProgressBar } from '@/ui'

/**
 * Global mini-player slot. Reads useMedia (T5 owns the playback simulation).
 * Hidden when nothing is loaded. Fullscreen mode is rendered by Shell (see Shell.tsx).
 */
export function MiniPlayer() {
  const { track, playing, position, toggle, setMode, mode } = useMedia()
  if (!track || mode !== 'compact') return null
  return (
    <div className="flex shrink-0 items-center gap-3 border-t border-border bg-sidebar px-3 py-2" role="region" aria-label="Now playing">
      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-sm bg-surface-3">{track.cover && <img src={track.cover} alt="" className="h-full w-full object-cover" />}</div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{track.title}</div>
        <div className="truncate text-xs text-text-2">{track.artist}</div>
        <ProgressBar className="mt-1" value={track.duration ? (position / track.duration) * 100 : 0} label="Track progress" />
      </div>
      <IconButton label="Previous track" icon={<SkipBack size={18} />} onClick={() => prevTrack()} />
      <IconButton label={playing ? 'Pause' : 'Play'} icon={playing ? <Pause size={18} /> : <Play size={18} />} onClick={toggle} />
      <IconButton label="Next track" icon={<SkipForward size={18} />} onClick={() => nextTrack()} />
      <IconButton label="Open fullscreen player" icon={<Maximize2 size={18} />} onClick={() => setMode('fullscreen')} />
    </div>
  )
}
