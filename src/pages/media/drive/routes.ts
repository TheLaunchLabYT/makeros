import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T5 Media+Cloud. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/drive', Component: Page },
  { path: '/drive/folder/:id', Component: Page },
  { path: '/drive/recent', Component: Page },
  { path: '/drive/shared', Component: Page },
]
