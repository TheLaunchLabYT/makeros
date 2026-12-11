import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T3 Maker. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/library', Component: Page },
  { path: '/library/model/:id', Component: Page },
]
