import { useMedia } from '@/store/media'
import { Button } from '@/ui'

/**
 * PLACEHOLDER from T1. Owner: T5. Rendered by the shell as a full-screen overlay while
 * `useMedia().mode === 'fullscreen'`. Replace with the real art + lyrics view.
 * Esc already sets mode back to 'compact' (handled in the shell).
 */
export default function FullscreenPlayer() {
  const { track, setMode } = useMedia()
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-bg">
      <h2 className="font-serif text-3xl">{track?.title ?? 'Nothing playing'}</h2>
      <p className="text-text-2">Fullscreen player placeholder (T5)</p>
      <Button onClick={() => setMode('compact')}>Exit</Button>
    </div>
  )
}
