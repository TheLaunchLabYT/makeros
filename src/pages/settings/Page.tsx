import { Placeholder } from '@/router/Placeholder'

/** PLACEHOLDER from T1. Owner: T6 Settings+Clawd. Replace this file with the real page. */
export default function Page() {
  return <Placeholder title="Settings" owner="T6 Settings+Clawd" clawd="idle" routes={['/settings', '/settings/:section']} />
}
