import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. */
export const routes: RouteDef[] = [
  { path: '/drive', Component: lazy(() => import('./Page')) },
  { path: '/drive/folder/:id', Component: lazy(() => import('./FolderPage')) },
  { path: '/drive/recent', Component: lazy(() => import('./RecentPage')) },
  { path: '/drive/shared', Component: lazy(() => import('./SharedPage')) },
]
