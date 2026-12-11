import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { useMedia, type Track } from '@/store/media'
import { cn } from '@/ui'
import { makeArt } from '../shared/art'
import { fmtTime, fmtCount } from '../shared/format'
import { playTracks } from '../playback'
import type { Album, Playlist, SpotifyTrack } from './mock/data'
import { tracksOf } from './mock/data'

/** Spotify identity colour (allowed inside this folder only). */
export const SPOTIFY_GREEN = '#1ed760'

export function PlayFab({ playing, onClick, label, size = 44 }: { playing?: boolean; onClick: () => void; label: string; size?: number }) {
  return (
    <button
      aria-label={label}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      style={{ backgroundColor: SPOTIFY_GREEN, width: size, height: size }}
      className="flex items-center justify-center rounded-full text-[#171717] transition-transform duration-hover hover:scale-105"
    >
      {playing ? <Pause size={size * 0.45} /> : <Play size={size * 0.45} className="translate-x-px" />}
    </button>
  )
}

/** Hook: is any track of `ids` the current one, and is playback running. */
export function useIsPlayingFrom(ids: string[]) {
  const { track, playing } = useMedia()
  return { current: !!track && ids.includes(track.id), playing: playing && !!track && ids.includes(track.id) }
}

export function CoverCard({ title, subtitle, hue, variant, onOpen, onPlay, ids, round }: {
  title: string; subtitle: string; hue: number; variant: number; onOpen: () => void; onPlay: () => void; ids: string[]; round?: boolean
}) {
  const { playing } = useIsPlayingFrom(ids)
  const toggle = useMedia((s) => s.toggle)
  return (
    <div className="group relative w-40 shrink-0 cursor-pointer rounded-lg p-2 transition-colors duration-hover hover:bg-surface-2 md:w-44" onClick={onOpen} role="link" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpen() }} aria-label={`${title}, ${subtitle}`}>
      <div className="relative">
        <img src={makeArt(hue, variant)} alt="" loading="lazy" className={cn('aspect-square w-full object-cover', round ? 'rounded-full' : 'rounded-md')} />
        <div className="absolute bottom-2 right-2 opacity-0 transition-opacity duration-hover group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
          <PlayFab size={40} playing={playing} label={playing ? `Pause ${title}` : `Play ${title}`} onClick={() => (ids.length && isCurrentFrom(ids) ? toggle() : onPlay())} />
        </div>
      </div>
      <div className="mt-2 truncate text-sm font-medium">{title}</div>
      <div className="truncate text-xs text-text-2">{subtitle}</div>
    </div>
  )
}
function isCurrentFrom(ids: string[]) {
  const t = useMedia.getState().track
  return !!t && ids.includes(t.id)
}

export function Shelf({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="mb-8">
      <div className="mb-2 flex items-end justify-between">
        <h2 className="font-serif text-xl">{title}</h2>
        {action}
      </div>
      <div className="no-scrollbar -mx-2 flex gap-1 overflow-x-auto overscroll-contain pb-1">{children}</div>
    </section>
  )
}

export function TrackRow({ t, index, list, showAlbum = true, onPlay }: { t: SpotifyTrack | Track; index: number; list: Track[]; showAlbum?: boolean; onPlay?: () => void }) {
  const { track, playing, toggle } = useMedia()
  const isCurrent = track?.id === t.id
  const nav = useNavigate()
  const st = t as SpotifyTrack
  return (
    <div
      className={cn('group flex h-14 items-center gap-3 rounded-md px-3 transition-colors duration-hover hover:bg-surface-2', isCurrent && 'bg-surface-3 hover:bg-surface-3')}
      onDoubleClick={() => playTracks(list, index)}
    >
      <button
        aria-label={isCurrent && playing ? `Pause ${t.title}` : `Play ${t.title}`}
        onClick={() => (isCurrent ? toggle() : onPlay ? onPlay() : playTracks(list, index))}
        className="flex h-10 w-10 shrink-0 items-center justify-center text-sm tabular-nums text-text-2 hover:text-text"
      >
        {isCurrent && playing ? <Pause size={16} style={{ color: SPOTIFY_GREEN }} /> : <>
          <span className={cn('group-hover:hidden [@media(hover:none)]:hidden', isCurrent && 'hidden')}>{index + 1}</span>
          <Play size={16} className={cn('hidden group-hover:block [@media(hover:none)]:block', isCurrent && '!block')} style={isCurrent ? { color: SPOTIFY_GREEN } : undefined} />
        </>}
      </button>
      <img src={t.cover} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-sm object-cover" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium" style={isCurrent ? { color: SPOTIFY_GREEN } : undefined}>{t.title}</div>
        <button className="truncate text-left text-xs text-text-2 hover:text-text hover:underline" onClick={() => nav('/spotify/search?q=' + encodeURIComponent(t.artist))}>{t.artist}</button>
      </div>
      {showAlbum && st.albumId && (
        <button className="hidden w-1/4 truncate text-left text-xs text-text-2 hover:text-text hover:underline md:block" onClick={() => nav('/spotify/album/' + st.albumId)}>{t.album}</button>
      )}
      {st.plays && <span className="hidden w-14 text-right text-xs tabular-nums text-text-2 lg:block">{fmtCount(st.plays)}</span>}
      <span className="w-10 text-right text-xs tabular-nums text-text-2">{fmtTime(t.duration)}</span>
    </div>
  )
}

export function albumCard(a: Album, nav: (p: string) => void) {
  const ids = a.trackIds
  return <CoverCard key={a.id} title={a.title} subtitle={`${a.year} · ${a.artist}`} hue={a.hue} variant={a.variant} ids={ids}
    onOpen={() => nav('/spotify/album/' + a.id)} onPlay={() => playTracks(tracksOf(ids))} />
}
export function playlistCard(p: Playlist, nav: (path: string) => void) {
  return <CoverCard key={p.id} title={p.title} subtitle={p.description} hue={p.hue} variant={p.variant} ids={p.trackIds}
    onOpen={() => nav('/spotify/playlist/' + p.id)} onPlay={() => playTracks(tracksOf(p.trackIds))} />
}
