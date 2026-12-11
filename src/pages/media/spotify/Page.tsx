import { Placeholder } from '@/router/Placeholder'

/** PLACEHOLDER from T1. Owner: T5 Media+Cloud. Replace this file with the real page. */
export default function Page() {
  return <Placeholder title="Spotify" owner="T5 Media+Cloud" clawd="music" routes={['/spotify', '/spotify/album/:id', '/spotify/playlist/:id', '/spotify/search', '/spotify/library']} />
}
