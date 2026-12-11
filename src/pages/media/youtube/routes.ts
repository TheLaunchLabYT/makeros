import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. */
export const routes: RouteDef[] = [
  { path: '/youtube', Component: lazy(() => import('./Page')) },
  { path: '/youtube/watch/:id', Component: lazy(() => import('./Watch')) },
  { path: '/youtube/search', Component: lazy(() => import('./Search')) },
  { path: '/youtube/history', Component: lazy(() => import('./History')) },
]
