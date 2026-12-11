import { Placeholder } from '@/router/Placeholder'

/** PLACEHOLDER from T1. Owner: T5 Media+Cloud. Replace this file with the real page. */
export default function Page() {
  return <Placeholder title="Netflix" owner="T5 Media+Cloud" clawd="idle" routes={['/netflix', '/netflix/title/:id', '/netflix/watch/:id']} />
}
