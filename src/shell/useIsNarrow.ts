import { useEffect, useState } from 'react'

/** True below 900px: sidebar becomes a swipe/hamburger drawer. */
export function useIsNarrow(breakpoint = 900) {
  const q = `(max-width: ${breakpoint - 1}px)`
  const [narrow, setNarrow] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setNarrow(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [q])
  return narrow
}
