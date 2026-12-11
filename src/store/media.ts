import { create } from 'zustand'

/**
 * Shared now-playing state. T1 defines the interface + inert defaults.
 * T5 (Spotify) owns the playback simulation: it drives `position` with a timer and
 * calls the actions below. The shell mini-player only reads this store.
 */
export interface Track {
  id: string
  title: string
  artist: string
  album?: string
  /** duration in seconds */
  duration: number
  /** optional cover URL; if absent the UI shows a neutral tile */
  cover?: string
}
export type MediaMode = 'compact' | 'fullscreen'

export interface MediaState {
  track: Track | null
  playing: boolean
  /** seconds */
  position: number
  mode: MediaMode
  /** 0..1 */
  volume: number
  setTrack: (t: Track | null) => void
  play: () => void
  pause: () => void
  toggle: () => void
  seek: (seconds: number) => void
  setMode: (m: MediaMode) => void
  setVolume: (v: number) => void
  /** advance helper for T5's timer */
  tick: (dt: number) => void
}

export const useMedia = create<MediaState>((set, get) => ({
  track: null,
  playing: false,
  position: 0,
  mode: 'compact',
  volume: 0.7,
  setTrack: (track) => set({ track, position: 0, playing: !!track }),
  play: () => set({ playing: !!get().track }),
  pause: () => set({ playing: false }),
  toggle: () => set((s) => ({ playing: s.track ? !s.playing : false })),
  seek: (position) => set((s) => ({ position: Math.max(0, Math.min(position, s.track?.duration ?? 0)) })),
  setMode: (mode) => set({ mode }),
  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
  tick: (dt) => {
    const s = get()
    if (!s.playing || !s.track) return
    const p = s.position + dt
    if (p >= s.track.duration) set({ position: s.track.duration, playing: false })
    else set({ position: p })
  },
}))
