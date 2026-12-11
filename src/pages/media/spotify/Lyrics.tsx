import { useEffect, useMemo, useRef } from 'react'
import { cn } from '@/ui'

export interface LyricWord { t: number; text: string }
export interface LyricLine { t: number; text: string; words?: LyricWord[] }

export interface LyricsProps {
  lines: LyricLine[]
  /** current playback position in seconds */
  position: number
  onSeek?: (t: number) => void
  className?: string
}

/** index of the last line whose start time is <= position (-1 before the first line) */
export function activeLineIndex(lines: LyricLine[], position: number): number {
  let lo = 0, hi = lines.length - 1, ans = -1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (lines[mid].t <= position) { ans = mid; lo = mid + 1 } else hi = mid - 1
  }
  return ans
}

/**
 * Synced lyrics. Line-level highlight now; if a line carries `words`, they are highlighted
 * word by word (later drop-in for syllable-level data). Click a line to seek.
 */
export function Lyrics({ lines, position, onSeek, className }: LyricsProps) {
  const active = useMemo(() => activeLineIndex(lines, position), [lines, position])
  const box = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const box_ = box.current
    const el = refs.current[Math.max(active, 0)]
    if (!box_ || !el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    box_.scrollTo({ top: el.offsetTop - box_.clientHeight / 2 + el.clientHeight / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [active, lines])

  if (!lines.length) return <p className={cn('text-text-2', className)}>No lyrics for this track.</p>
  return (
    <div ref={box} className={cn('no-scrollbar relative overflow-y-auto overscroll-contain', className)} aria-label="Lyrics">
      <div className="py-[30%]">
        {lines.map((l, i) => {
          const d = i - active
          return (
            <button
              key={i}
              ref={(el) => { refs.current[i] = el }}
              onClick={() => onSeek?.(l.t)}
              aria-current={d === 0 ? 'true' : undefined}
              className={cn(
                'block w-full py-2 text-left font-serif leading-snug transition-[opacity,color] duration-state',
                'text-2xl md:text-3xl lg:text-4xl',
                d === 0 ? 'text-text opacity-100' : d === -1 ? 'text-text opacity-60' : d === 1 ? 'text-text opacity-50' : 'text-text-2 opacity-40',
              )}
            >
              {l.words && d === 0
                ? l.words.map((w, wi) => (
                    <span key={wi} className={position >= w.t ? 'text-text' : 'text-text-2'}>{w.text}{' '}</span>
                  ))
                : l.text}
            </button>
          )
        })}
      </div>
    </div>
  )
}
