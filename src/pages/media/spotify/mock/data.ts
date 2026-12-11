import type { Track } from '@/store/media'
import { makeArt } from '../../shared/art'

export interface SpotifyTrack extends Track { albumId: string; artistId: string; hue: number; variant: number; plays: number }
export interface Album { id: string; title: string; artist: string; artistId: string; year: number; hue: number; variant: number; trackIds: string[] }
export interface Playlist { id: string; title: string; description: string; hue: number; variant: number; trackIds: string[]; owner: string }
export interface Artist { id: string; name: string; hue: number; listeners: string }

export const artists: Artist[] = [
  { id: 'r1', name: 'Neon Harbor', hue: 18, listeners: '2.4M' },
  { id: 'r2', name: 'The Velvet Lamps', hue: 265, listeners: '1.1M' },
  { id: 'r3', name: 'Mira Okonkwo', hue: 150, listeners: '860K' },
  { id: 'r4', name: 'Low Tide Club', hue: 200, listeners: '3.2M' },
  { id: 'r5', name: 'Ferncastle', hue: 95, listeners: '540K' },
  { id: 'r6', name: 'Quiet Satellites', hue: 330, listeners: '1.7M' },
]

type AlbumDef = { id: string; title: string; artistId: string; year: number; variant: number; tracks: [string, number][] }
const defs: AlbumDef[] = [
  { id: 'al1', title: 'Soft Static', artistId: 'r1', year: 2024, variant: 0, tracks: [['Paper Lanterns', 212], ['Soft Static', 198], ['Harbor Lights', 243], ['Slow Signal', 187], ['After the Tide', 261]] },
  { id: 'al2', title: 'Night Garden', artistId: 'r2', year: 2023, variant: 2, tracks: [['Moonlit Roots', 229], ['Velvet Hours', 204], ['The Gate Is Open', 251], ['Fireflies in March', 176], ['Sleepwalk', 238]] },
  { id: 'al3', title: 'Open Windows', artistId: 'r3', year: 2025, variant: 1, tracks: [['Morning Routine', 195], ['Open Windows', 217], ['Lemon Light', 183], ['Borrowed Sweater', 226], ['Sunday Drive', 209]] },
  { id: 'al4', title: 'Salt & Static', artistId: 'r4', year: 2022, variant: 3, tracks: [['Salt Air', 201], ['Radio Tide', 233], ['Low Tide', 258], ['Shoreline', 190], ['Driftwood', 244]] },
  { id: 'al5', title: 'Moss & Memory', artistId: 'r5', year: 2024, variant: 2, tracks: [['Mossy Stairs', 214], ['Old Orchard', 236], ['Fern Hollow', 199], ['Kettle Song', 172], ['Evergreen', 267]] },
  { id: 'al6', title: 'Orbit Lines', artistId: 'r6', year: 2025, variant: 3, tracks: [['Orbit Lines', 221], ['Satellite Kiss', 206], ['Glass Horizon', 248], ['Signal Fade', 189], ['Parallel Sky', 232]] },
  { id: 'al7', title: 'Afterglow Club', artistId: 'r1', year: 2021, variant: 1, tracks: [['Afterglow', 207], ['Neon Rain', 225], ['Cassette Heart', 194], ['Static Love', 241], ['Closing Time', 215]] },
  { id: 'al8', title: 'Small Hours', artistId: 'r3', year: 2023, variant: 0, tracks: [['Small Hours', 219], ['Kitchen Table', 192], ['Streetlamp Waltz', 246], ['Dear Tomorrow', 203], ['Quiet House', 228]] },
]

export const albums: Album[] = []
export const tracks: SpotifyTrack[] = []
defs.forEach((d, ai) => {
  const artist = artists.find((a) => a.id === d.artistId)!
  const hue = (artist.hue + ai * 17) % 360
  const ids: string[] = []
  d.tracks.forEach(([title, duration], i) => {
    const id = `${d.id}t${i + 1}`
    ids.push(id)
    tracks.push({
      id, title, artist: artist.name, album: d.title, duration, albumId: d.id, artistId: d.artistId,
      hue, variant: d.variant, plays: 120000 + ((ai * 7 + i * 13) % 17) * 83000,
      cover: makeArt(hue, d.variant),
    })
  })
  albums.push({ id: d.id, title: d.title, artist: artist.name, artistId: d.artistId, year: d.year, hue, variant: d.variant, trackIds: ids })
})

const pick = (...ids: string[]) => ids
export const playlists: Playlist[] = [
  { id: 'pl1', title: 'Late Night Build', description: 'Low-key focus for soldering and slicing.', hue: 20, variant: 0, owner: 'MakerOS', trackIds: pick('al1t1', 'al4t3', 'al6t1', 'al2t2', 'al5t5', 'al8t1', 'al3t4', 'al6t5') },
  { id: 'pl2', title: 'Daily Mix 1', description: 'Neon Harbor, Low Tide Club and more.', hue: 200, variant: 3, owner: 'Made for you', trackIds: pick('al1t2', 'al4t1', 'al7t2', 'al1t4', 'al4t2', 'al7t1', 'al6t3') },
  { id: 'pl3', title: 'Morning Light', description: 'Soft starts and open windows.', hue: 48, variant: 1, owner: 'MakerOS', trackIds: pick('al3t1', 'al3t2', 'al5t4', 'al8t4', 'al3t3', 'al5t1') },
  { id: 'pl4', title: 'Printer Hum', description: 'Ambient textures for long prints.', hue: 160, variant: 2, owner: 'Made for you', trackIds: pick('al2t4', 'al6t4', 'al8t5', 'al5t3', 'al2t5', 'al4t5') },
  { id: 'pl5', title: 'Discover Weekly', description: 'New finds, refreshed every Monday.', hue: 300, variant: 3, owner: 'Made for you', trackIds: pick('al6t2', 'al2t1', 'al5t2', 'al7t4', 'al3t5', 'al8t3', 'al7t3') },
  { id: 'pl6', title: 'Liked Songs', description: '16 liked songs', hue: 280, variant: 1, owner: 'You', trackIds: pick('al1t1', 'al2t3', 'al3t2', 'al4t3', 'al5t5', 'al6t1', 'al7t2', 'al8t1') },
]

export const trackById = (id: string) => tracks.find((t) => t.id === id)
export const albumById = (id: string) => albums.find((a) => a.id === id)
export const playlistById = (id: string) => playlists.find((p) => p.id === id)
export const tracksOf = (ids: string[]) => ids.map(trackById).filter(Boolean) as SpotifyTrack[]

export const genres = [
  { id: 'g1', name: 'Chill', hue: 200 }, { id: 'g2', name: 'Focus', hue: 150 }, { id: 'g3', name: 'Indie', hue: 20 },
  { id: 'g4', name: 'Electronic', hue: 265 }, { id: 'g5', name: 'Acoustic', hue: 48 }, { id: 'g6', name: 'Ambient', hue: 330 },
]
