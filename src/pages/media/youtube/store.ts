import { create } from 'zustand'
import { seedHistory } from './mock/data'

interface YtState {
  history: string[]
  subscribed: Record<string, boolean>
  liked: Record<string, boolean>
  addHistory: (id: string) => void
  clearHistory: () => void
  toggleSub: (c: string) => void
  toggleLike: (id: string) => void
}
export const useYoutube = create<YtState>((set) => ({
  history: seedHistory,
  subscribed: { 'Bench Notes': true },
  liked: {},
  addHistory: (id) => set((s) => ({ history: [id, ...s.history.filter((h) => h !== id)].slice(0, 50) })),
  clearHistory: () => set({ history: [] }),
  toggleSub: (c) => set((s) => ({ subscribed: { ...s.subscribed, [c]: !s.subscribed[c] } })),
  toggleLike: (id) => set((s) => ({ liked: { ...s.liked, [id]: !s.liked[id] } })),
}))
