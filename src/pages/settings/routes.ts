import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T6 Settings+Clawd. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/settings', Component: Page },
  { path: '/settings/:section', Component: Page },
]
