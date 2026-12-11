import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T2 Home+Quill. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/quill', Component: Page },
]
