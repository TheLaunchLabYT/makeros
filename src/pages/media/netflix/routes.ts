import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. */
export const routes: RouteDef[] = [
  { path: '/netflix', Component: lazy(() => import('./Page')) },
  { path: '/netflix/title/:id', Component: lazy(() => import('./TitlePage')) },
  { path: '/netflix/watch/:id', Component: lazy(() => import('./WatchPage')) },
]
