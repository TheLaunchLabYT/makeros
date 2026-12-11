import { create } from 'zustand'
import { useMedia, type Track } from '@/store/media'

/**
 * Playback simulation (T5 owns). No audio: a single interval advances `useMedia().position`
 * while `playing`, and moves through a queue when a track ends. It lives at module level so
 * playback keeps running when you navigate away from Spotify (it only runs once this module
 * is loaded, which happens before any track can be started).
 */
export type RepeatMode = 'off' | 'all' | 'one'

interface QueueState {
  queue: Track[]
  index: number
  shuffle: boolean
  repeat: RepeatMode
  history: number[]
  setShuffle: (v: boolean) => void
  cycleRepeat: () => void
}

export const useQueue = create<QueueState>((set, get) => ({
  queue: [],
  index: -1,
  shuffle: false,
  repeat: 'off',
  history: [],
  setShuffle: (shuffle) => set({ shuffle }),
  cycleRepeat: () => set({ repeat: ({ off: 'all', all: 'one', one: 'off' } as const)[get().repeat] }),
}))

/** Start playing `tracks` from `startIndex`. */
export function playTracks(tracks: Track[], startIndex = 0) {
  if (!tracks.length) return
  const i = Math.max(0, Math.min(startIndex, tracks.length - 1))
  useQueue.setState({ queue: tracks, index: i, history: [] })
  useMedia.getState().setTrack(tracks[i])
}

function go(index: number, pushHistory = true) {
  const q = useQueue.getState()
  const t = q.queue[index]
  if (!t) return
  useQueue.setState({ index, history: pushHistory ? [...q.history.slice(-30), q.index] : q.history })
  useMedia.getState().setTrack(t)
}

export function nextTrack(auto = false) {
  const { queue, index, shuffle, repeat } = useQueue.getState()
  if (!queue.length) return
  if (auto && repeat === 'one') { useMedia.getState().seek(0); useMedia.getState().play(); return }
  if (shuffle && queue.length > 1) {
    let n = index
    while (n === index) n = Math.floor(Math.random() * queue.length)
    return go(n)
  }
  if (index + 1 < queue.length) return go(index + 1)
  if (repeat === 'all' || !auto) return go(0)
  useMedia.getState().pause()
}

export function prevTrack() {
  const m = useMedia.getState()
  const { index, history, queue } = useQueue.getState()
  if (m.position > 3 || !queue.length) { m.seek(0); return }
  const back = history[history.length - 1]
  if (back !== undefined && queue[back]) {
    useQueue.setState({ history: history.slice(0, -1) })
    return go(back, false)
  }
  go(Math.max(0, index - 1), false)
}

let timer: ReturnType<typeof setInterval> | null = null
let last = 0
function sync() {
  const { playing } = useMedia.getState()
  if (playing && !timer) {
    last = performance.now()
    timer = setInterval(() => {
      const now = performance.now()
      const dt = Math.min((now - last) / 1000, 2)
      last = now
      const m = useMedia.getState()
      m.tick(dt)
      const after = useMedia.getState()
      if (after.track && after.position >= after.track.duration) nextTrack(true)
    }, 250)
  } else if (!playing && timer) {
    clearInterval(timer)
    timer = null
  }
}
useMedia.subscribe(sync)
sync()
