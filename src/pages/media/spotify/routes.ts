import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/spotify', Component: Page },
  { path: '/spotify/album/:id', Component: Page },
  { path: '/spotify/playlist/:id', Component: Page },
  { path: '/spotify/search', Component: Page },
  { path: '/spotify/library', Component: Page },
]
