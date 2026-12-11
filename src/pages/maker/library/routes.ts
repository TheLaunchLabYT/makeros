import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Library = lazy(() => import('./Page'))
const ModelDetail = lazy(() => import('./ModelDetail'))

/** Imported by src/router/routes.tsx. Owner: T3 Maker. */
export const routes: RouteDef[] = [
  { path: '/library', Component: Library },
  { path: '/library/model/:id', Component: ModelDetail },
]
