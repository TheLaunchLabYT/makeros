import { useNavigate } from 'react-router-dom'
import { Frame } from './Frame'
import { Shelf, TrackRow, albumCard, playlistCard, PlayFab, SPOTIFY_GREEN, useIsPlayingFrom } from './parts'
import { albums, playlists, tracks, tracksOf } from './mock/data'
import { makeArt } from '../shared/art'
import { playTracks } from '../playback'
import { useMedia } from '@/store/media'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

function QuickTile({ id }: { id: string }) {
  const nav = useNavigate()
  const p = playlists.find((x) => x.id === id)!
  const { playing } = useIsPlayingFrom(p.trackIds)
  const toggle = useMedia((s) => s.toggle)
  return (
    <div className="group flex h-14 cursor-pointer items-center gap-3 overflow-hidden rounded-md bg-surface-2 pr-2 transition-colors duration-hover hover:bg-surface-3"
      role="link" tabIndex={0} onClick={() => nav('/spotify/playlist/' + p.id)} onKeyDown={(e) => e.key === 'Enter' && nav('/spotify/playlist/' + p.id)}>
      <img src={makeArt(p.hue, p.variant)} alt="" className="h-14 w-14 shrink-0 object-cover" />
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.title}</span>
      <span className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
        <PlayFab size={32} playing={playing} label={playing ? `Pause ${p.title}` : `Play ${p.title}`} onClick={() => (playing ? toggle() : playTracks(tracksOf(p.trackIds)))} />
      </span>
    </div>
  )
}

export default function Page() {
  const nav = useNavigate()
  const recent = tracks.filter((_, i) => i % 5 === 1).slice(0, 6)
  return (
    <Frame>
      <h1 className="mb-4 font-serif text-3xl">{greeting()}</h1>
      <div className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {['pl6', 'pl1', 'pl3', 'pl4', 'pl2', 'pl5'].map((id) => <QuickTile key={id} id={id} />)}
      </div>
      <Shelf title="Made for you">{playlists.filter((p) => p.owner === 'Made for you' || p.owner === 'MakerOS').map((p) => playlistCard(p, nav))}</Shelf>
      <Shelf title="New releases">{albums.slice(0, 6).map((a) => albumCard(a, nav))}</Shelf>
      <section className="mb-8">
        <h2 className="mb-2 font-serif text-xl">Recently played</h2>
        {recent.map((t, i) => <TrackRow key={t.id} t={t} index={i} list={recent} />)}
      </section>
      <p className="text-xs text-text-2"><span style={{ color: SPOTIFY_GREEN }}>●</span> Simulated playback. Press play on anything to try the mini-player, then open it fullscreen for synced lyrics.</p>
    </Frame>
  )
}
