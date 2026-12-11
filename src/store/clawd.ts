import { create } from 'zustand'

/** Clawd mascot runtime state. */
export type ClawdState =
  | 'idle' | 'thinking' | 'working' | 'celebrating' | 'sleeping'
  | 'reading' | 'inspecting' | 'music' | 'holding-spool'

interface ClawdStore {
  /** last message shown in Clawd's corner speech bubble, if any */
  bubble: string | null
  /** show a message in the corner Clawd's bubble (auto-clears) */
  say: (msg: string | null) => void
}

let timer: ReturnType<typeof setTimeout> | undefined

export const useClawd = create<ClawdStore>((set) => ({
  bubble: null,
  say: (bubble) => {
    if (timer) clearTimeout(timer)
    set({ bubble })
    if (bubble) timer = setTimeout(() => set({ bubble: null }), 5000)
  },
}))
