import { useState } from 'react'
import { Captions, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react'
import { IconButton, SimulatedTag, Slider, cn } from '@/ui'
import { fmtTime } from './format'
import { makeArt } from './art'
import { useFakePlayback } from './hooks'

export interface FakePlayerProps {
  title: string
  subtitle?: string
  duration: number
  hue: number
  variant?: number
  onEnded?: () => void
  className?: string
  /** extra controls on the right of the control bar */
  extra?: React.ReactNode
}

/** A fake video player: generated artwork stands in for video. No media is played. */
export function FakePlayer({ title, subtitle, duration, hue, variant = 0, className, extra }: FakePlayerProps) {
  const pb = useFakePlayback(duration)
  const [volume, setVolume] = useState(0.7)
  const [captions, setCaptions] = useState(false)
  const pct = duration ? (pb.position / duration) * 100 : 0
  return (
    <div className={cn('relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-black', className)}>
      <img src={makeArt(hue, variant, 'wide')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <button
        aria-label={pb.playing ? 'Pause' : 'Play'}
        onClick={pb.toggle}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className={cn('flex h-16 w-16 items-center justify-center rounded-full bg-bg/70 text-text transition-opacity duration-state', pb.playing ? 'opacity-0 hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-0' : 'opacity-100')}>
          {pb.playing ? <Pause size={28} /> : <Play size={28} />}
        </span>
      </button>
      <div className="absolute left-3 top-3 flex items-center gap-2">
        <SimulatedTag className="bg-bg/70" />
        <span className="rounded-full bg-bg/70 px-2 py-0.5 text-2xs text-text-2">No video is played</span>
      </div>
      {captions && (
        <div className="pointer-events-none absolute inset-x-0 bottom-20 text-center">
          <span className="rounded-sm bg-bg/80 px-2 py-1 text-sm">{subtitle ?? title}</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-bg/80 px-3 pb-1 pt-1">
        <Slider label="Seek" value={Math.round(pct * 10) / 10} min={0} max={100} step={0.1} onChange={(v) => pb.seek((v / 100) * duration)} className="!h-5" />
        <div className="flex items-center gap-1">
          <IconButton size="sm" label={pb.playing ? 'Pause' : 'Play'} icon={pb.playing ? <Pause size={18} /> : <Play size={18} />} onClick={pb.toggle} />
          <IconButton size="sm" label="Back 10 seconds" icon={<RotateCcw size={16} />} onClick={() => pb.seek(pb.position - 10)} />
          <IconButton size="sm" label="Forward 10 seconds" icon={<RotateCw size={16} />} onClick={() => pb.seek(pb.position + 10)} />
          <span className="ml-1 text-xs tabular-nums text-text-2">{fmtTime(pb.position)} / {fmtTime(duration)}</span>
          <div className="flex-1" />
          <IconButton size="sm" label={volume === 0 ? 'Unmute' : 'Mute'} icon={volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />} onClick={() => setVolume(volume === 0 ? 0.7 : 0)} />
          <div className="hidden w-24 sm:block"><Slider label="Volume" value={Math.round(volume * 100)} onChange={(v) => setVolume(v / 100)} className="!h-5" /></div>
          <IconButton size="sm" label="Captions" icon={<Captions size={16} />} active={captions} onClick={() => setCaptions((c) => !c)} />
          {extra}
        </div>
      </div>
    </div>
  )
}
