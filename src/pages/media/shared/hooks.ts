import { useEffect, useState } from 'react'

/** matchMedia hook, e.g. useMediaQuery('(min-width: 1024px)'). */
export function useMediaQuery(query: string): boolean {
  const get = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false)
  const [m, setM] = useState(get)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return m
}

/** Local simulated playback clock for fake video players. */
export function useFakePlayback(duration: number, autoplay = true) {
  const [playing, setPlaying] = useState(autoplay)
  const [position, setPosition] = useState(0)
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      const dt = (now - last) / 1000
      last = now
      setPosition((p) => {
        const n = p + dt
        if (n >= duration) { setPlaying(false); return duration }
        return n
      })
    }, 250)
    return () => clearInterval(id)
  }, [playing, duration])
  return {
    playing, position,
    toggle: () => setPlaying((p) => (position >= duration ? (setPosition(0), true) : !p)),
    seek: (s: number) => setPosition(Math.max(0, Math.min(duration, s))),
    setPlaying,
  }
}
