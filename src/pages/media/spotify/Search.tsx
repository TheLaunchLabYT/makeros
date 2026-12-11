import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { Input } from '@/ui'
import { makeArt } from '../shared/art'
import { Frame } from './Frame'
import { Shelf, TrackRow, albumCard } from './parts'
import { albums, artists, genres, tracks } from './mock/data'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const nav = useNavigate()
  const needle = q.trim().toLowerCase()
  const res = useMemo(() => {
    if (!needle) return null
    return {
      tracks: tracks.filter((t) => (t.title + ' ' + t.artist + ' ' + t.album).toLowerCase().includes(needle)),
      albums: albums.filter((a) => (a.title + ' ' + a.artist).toLowerCase().includes(needle)),
      artists: artists.filter((a) => a.name.toLowerCase().includes(needle)),
    }
  }, [needle])
  const list = res?.tracks ?? []
  return (
    <Frame>
      <h1 className="sr-only">Search</h1>
      <Input autoFocus icon={<SearchIcon size={16} />} value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
        placeholder="What do you want to play?" aria-label="Search Spotify" className="mb-6 max-w-xl" />
      {!res && (
        <>
          <h2 className="mb-3 font-serif text-xl">Browse all</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {genres.map((g, i) => (
              <button key={g.id} onClick={() => setParams({ q: g.name })} className="relative h-24 overflow-hidden rounded-lg p-3 text-left font-serif text-xl"
                style={{ backgroundColor: `hsl(${g.hue} 32% 28%)` }}>
                {g.name}
                <img src={makeArt(g.hue, i)} alt="" className="absolute -bottom-3 -right-3 h-16 w-16 rotate-12 rounded-md object-cover" />
              </button>
            ))}
          </div>
        </>
      )}
      {res && !res.tracks.length && !res.albums.length && !res.artists.length && (
        <p className="text-text-2">No results for “{q}”. Try “Neon”, “tide” or “garden”.</p>
      )}
      {res && res.artists.length > 0 && (
        <Shelf title="Artists">
          {res.artists.map((a) => (
            <button key={a.id} onClick={() => setParams({ q: a.name })} className="w-40 shrink-0 rounded-lg p-2 text-left hover:bg-surface-2">
              <img src={makeArt(a.hue, 0)} alt="" className="aspect-square w-full rounded-full object-cover" />
              <div className="mt-2 truncate text-sm font-medium">{a.name}</div>
              <div className="text-xs text-text-2">Artist · {a.listeners} listeners</div>
            </button>
          ))}
        </Shelf>
      )}
      {res && res.albums.length > 0 && <Shelf title="Albums">{res.albums.map((a) => albumCard(a, nav))}</Shelf>}
      {res && res.tracks.length > 0 && (
        <section><h2 className="mb-2 font-serif text-xl">Songs</h2>
          {list.map((t, i) => <TrackRow key={t.id} t={t} index={i} list={list} />)}
        </section>
      )}
    </Frame>
  )
}
