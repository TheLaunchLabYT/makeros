import { routes as home } from '@/pages/home/routes'
import { routes as quill } from '@/pages/quill/routes'
import { routes as library } from '@/pages/maker/library/routes'
import { routes as printer } from '@/pages/maker/printer/routes'
import { routes as development } from '@/pages/dev/development/routes'
import { routes as assistant } from '@/pages/dev/assistant/routes'
import { routes as spotify } from '@/pages/media/spotify/routes'
import { routes as youtube } from '@/pages/media/youtube/routes'
import { routes as netflix } from '@/pages/media/netflix/routes'
import { routes as drive } from '@/pages/media/drive/routes'
import { routes as settings } from '@/pages/settings/routes'
import type { RouteDef } from './types'

/** Every page folder contributes its own routes.ts. T1 only wires them together. */
export const appRoutes: RouteDef[] = [
  ...home, ...development, ...assistant, ...library, ...printer,
  ...spotify, ...youtube, ...netflix, ...quill, ...drive, ...settings,
]
