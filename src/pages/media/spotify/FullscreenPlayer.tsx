import { useMemo } from 'react'
import { ChevronDown, Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward, Volume1, Volume2, VolumeX } from 'lucide-react'
import { useMedia } from '@/store/media'
import { IconButton, SimulatedTag, Slider, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { fmtTime } from '../shared/format'
import { nextTrack, prevTrack, useQueue } from '../playback'
import { Lyrics } from './Lyrics'
import { lyricsFor } from './mock/lyrics'

/**
 * Fullscreen now-playing overlay. Rendered by the shell while useMedia().mode === 'fullscreen'.
 * Art + info on the left, synced lyrics on the right. Esc exits (handled by the shell).
 */
export default function FullscreenPlayer() {
  const { track, playing, position, volume, toggle, seek, setVolume, setMode } = useMedia()
  const { shuffle, repeat, setShuffle, cycleRepeat } = useQueue()
  const lines = useMemo(() => (track ? lyricsFor(track.id, track.duration) : []), [track])
  const duration = track?.duration ?? 0
  const VolIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2

  return (
    <div className="relative flex h-full flex-col bg-bg" role="dialog" aria-label="Now playing">
      <div className="flex shrink-0 items-center justify-between px-4 py-3 md:px-6">
        <IconButton label="Exit fullscreen player" icon={<ChevronDown size={22} />} onClick={() => setMode('compact')} />
        <div className="flex items-center gap-2 text-xs text-text-2">
          <span>Playing from {track?.album ?? 'your queue'}</span>
          <SimulatedTag />
        </div>
        <div className="w-10" />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 px-6 md:flex-row md:gap-10 md:px-12">
        <div className="flex shrink-0 items-center gap-4 md:w-[min(42%,440px)] md:flex-col md:items-start md:justify-center">
          <div className="aspect-square w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-3 md:w-full md:max-w-[min(44vh,420px)]">
            {track?.cover && <img src={track.cover} alt={`${track.album ?? track.title} cover`} className="h-full w-full object-cover" />}
          </div>
          <div className="min-w-0 md:w-full">
            <h2 className="truncate font-serif text-xl md:text-3xl">{track?.title ?? 'Nothing playing'}</h2>
            <p className="mt-1 truncate text-sm text-text-2 md:text-base">{track?.artist}{track?.album ? ` · ${track.album}` : ''}</p>
          </div>
        </div>
        <div className="relative min-h-0 flex-1">
          <Lyrics lines={lines} position={position} onSeek={seek} className="h-full" />
          <div className="pointer-events-none absolute bottom-0 right-0"><ClawdSlot state="music" anchor="corner" size={56} /></div>
        </div>
      </div>

      <div className="shrink-0 px-6 pb-5 pt-2 md:px-12">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <span className="w-10 text-right text-xs tabular-nums text-text-2">{fmtTime(position)}</span>
          <Slider label="Timeline" value={Math.floor(position)} min={0} max={Math.max(1, Math.floor(duration))} onChange={seek} />
          <span className="w-10 text-xs tabular-nums text-text-2">{fmtTime(duration)}</span>
        </div>
        <div className="mx-auto mt-1 flex max-w-3xl items-center justify-between gap-2">
          <div className="hidden w-40 sm:block" />
          <div className="flex items-center gap-2">
            <IconButton label={shuffle ? 'Shuffle on' : 'Shuffle off'} icon={<Shuffle size={18} />} active={shuffle} onClick={() => setShuffle(!shuffle)} />
            <IconButton label="Previous track" icon={<SkipBack size={20} />} onClick={prevTrack} />
            <button
              aria-label={playing ? 'Pause' : 'Play'}
              onClick={toggle}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-text text-bg transition-transform duration-hover hover:scale-105"
            >
              {playing ? <Pause size={22} /> : <Play size={22} className="translate-x-px" />}
            </button>
            <IconButton label="Next track" icon={<SkipForward size={20} />} onClick={() => nextTrack()} />
            <IconButton label={`Repeat ${repeat}`} icon={repeat === 'one' ? <Repeat1 size={18} /> : <Repeat size={18} />} active={repeat !== 'off'} onClick={cycleRepeat} className={cn(repeat !== 'off' && 'text-accent')} />
          </div>
          <div className="flex w-40 items-center gap-1">
            <IconButton size="sm" label={volume === 0 ? 'Unmute' : 'Mute'} icon={<VolIcon size={18} />} onClick={() => setVolume(volume === 0 ? 0.7 : 0)} />
            <Slider label="Volume" value={Math.round(volume * 100)} onChange={(v) => setVolume(v / 100)} />
          </div>
        </div>
      </div>
    </div>
  )
}
