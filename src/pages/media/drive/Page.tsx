import { Placeholder } from '@/router/Placeholder'

/** PLACEHOLDER from T1. Owner: T5 Media+Cloud. Replace this file with the real page. */
export default function Page() {
  return <Placeholder title="Google Drive" owner="T5 Media+Cloud" clawd="reading" routes={['/drive', '/drive/folder/:id', '/drive/recent', '/drive/shared']} />
}
