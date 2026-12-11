import { useParams } from 'react-router-dom'
import { Shuffle } from 'lucide-react'
import { EmptyState, IconButton } from '@/ui'
import { useMedia } from '@/store/media'
import { makeArt } from '../shared/art'
import { fmtTime } from '../shared/format'
import { playTracks, useQueue } from '../playback'
import { Frame } from './Frame'
import { PlayFab, TrackRow, useIsPlayingFrom } from './parts'
import { albumById, playlistById, tracksOf } from './mock/data'

/** Album and playlist detail share one layout. */
export default function Collection({ kind }: { kind: 'album' | 'playlist' }) {
  const { id = '' } = useParams()
  const album = kind === 'album' ? albumById(id) : undefined
  const playlist = kind === 'playlist' ? playlistById(id) : undefined
  const src = album ?? playlist
  const list = src ? tracksOf(src.trackIds) : []
  const { playing } = useIsPlayingFrom(src?.trackIds ?? [])
  const toggle = useMedia((s) => s.toggle)
  const { shuffle, setShuffle } = useQueue()
  if (!src) return <Frame><EmptyState title="Not found" description="That collection isn't in the mock library." /></Frame>
  const total = list.reduce((a, t) => a + t.duration, 0)
  const start = (i = 0) => (useMedia.getState().track && list.some((t) => t.id === useMedia.getState().track!.id) && i === 0 ? toggle() : playTracks(list, i))
  return (
    <Frame>
      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end">
        <img src={makeArt(src.hue, src.variant)} alt="" className="h-40 w-40 shrink-0 rounded-lg object-cover md:h-52 md:w-52" />
        <div className="min-w-0">
          <div className="text-2xs uppercase tracking-wider text-text-2">{kind}</div>
          <h1 className="font-serif text-3xl md:text-5xl">{src.title}</h1>
          <p className="mt-2 text-sm text-text-2">
            {album ? `${album.artist} · ${album.year}` : `${playlist!.owner} · ${playlist!.description}`} · {list.length} songs, {fmtTime(total)}
          </p>
        </div>
      </div>
      <div className="mb-4 flex items-center gap-3">
        <PlayFab size={52} playing={playing} label={playing ? 'Pause' : 'Play'} onClick={() => start()} />
        <IconButton label={shuffle ? 'Shuffle on' : 'Shuffle off'} icon={<Shuffle size={20} />} active={shuffle} onClick={() => setShuffle(!shuffle)} />
      </div>
      <div className="mb-1 hidden border-b border-border px-3 pb-2 text-2xs uppercase tracking-wider text-text-2 md:flex">
        <span className="w-24 shrink-0">#</span><span className="flex-1">Title</span><span className="w-1/4">Album</span><span className="hidden w-14 text-right lg:block">Plays</span><span className="w-10 text-right">Time</span>
      </div>
      {list.map((t, i) => <TrackRow key={t.id} t={t} index={i} list={list} />)}
    </Frame>
  )
}
