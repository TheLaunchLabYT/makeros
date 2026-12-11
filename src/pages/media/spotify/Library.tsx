import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Tabs } from '@/ui'
import { makeArt } from '../shared/art'
import { Frame } from './Frame'
import { albumCard, playlistCard } from './parts'
import { albums, artists, playlists } from './mock/data'

export default function Library() {
  const [tab, setTab] = useState('playlists')
  const nav = useNavigate()
  return (
    <Frame>
      <h1 className="mb-4 font-serif text-3xl">Your Library</h1>
      <Tabs className="mb-4" value={tab} onChange={setTab} items={[{ value: 'playlists', label: 'Playlists' }, { value: 'albums', label: 'Albums' }, { value: 'artists', label: 'Artists' }]} />
      <div className="-mx-2 flex flex-wrap gap-1">
        {tab === 'playlists' && playlists.map((p) => playlistCard(p, nav))}
        {tab === 'albums' && albums.map((a) => albumCard(a, nav))}
        {tab === 'artists' && artists.map((a) => (
          <button key={a.id} onClick={() => nav('/spotify/search?q=' + encodeURIComponent(a.name))} className="w-40 shrink-0 rounded-lg p-2 text-left hover:bg-surface-2 md:w-44">
            <img src={makeArt(a.hue, 1)} alt="" className="aspect-square w-full rounded-full object-cover" />
            <div className="mt-2 truncate text-sm font-medium">{a.name}</div>
            <div className="text-xs text-text-2">Artist</div>
          </button>
        ))}
      </div>
    </Frame>
  )
}
