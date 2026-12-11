import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Home = lazy(() => import('./Page'))
const Search = lazy(() => import('./Search'))
const Library = lazy(() => import('./Library'))
const Album = lazy(() => import('./AlbumPage'))
const Playlist = lazy(() => import('./PlaylistPage'))

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. */
export const routes: RouteDef[] = [
  { path: '/spotify', Component: Home },
  { path: '/spotify/album/:id', Component: Album },
  { path: '/spotify/playlist/:id', Component: Playlist },
  { path: '/spotify/search', Component: Search },
  { path: '/spotify/library', Component: Library },
]
