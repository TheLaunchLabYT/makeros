import { create } from 'zustand'

/** Clawd mascot runtime state. T1 stub; T6 fills in. */
export type ClawdState =
  | 'idle' | 'thinking' | 'working' | 'celebrating' | 'sleeping'
  | 'reading' | 'inspecting' | 'music' | 'holding-spool'

interface ClawdStore {
  /** last message shown in Clawd's speech bubble, if any */
  bubble: string | null
  say: (msg: string | null) => void
}

export const useClawd = create<ClawdStore>((set) => ({
  bubble: null,
  say: (bubble) => set({ bubble }),
}))
