import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/youtube', Component: Page },
  { path: '/youtube/watch/:id', Component: Page },
  { path: '/youtube/search', Component: Page },
  { path: '/youtube/history', Component: Page },
]
