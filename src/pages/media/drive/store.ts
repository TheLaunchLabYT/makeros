import { create } from 'zustand'
import type { DriveItem, Kind } from './mock/data'

/** Simulated uploads/new items kept in memory only. */
interface DriveState {
  added: DriveItem[]
  starred: Record<string, boolean>
  view: 'grid' | 'list'
  add: (name: string, kind: Kind, parent: string | null) => void
  toggleStar: (id: string, current: boolean) => void
  setView: (v: 'grid' | 'list') => void
}
let n = 1
export const useDrive = create<DriveState>((set) => ({
  added: [], starred: {}, view: 'grid',
  add: (name, kind, parent) => set((s) => ({ added: [{ id: `u${n++}`, name, kind, parent, size: kind === 'folder' ? undefined : '—', modified: 'Just now', modifiedRank: 1000 + n, owner: 'me' }, ...s.added] })),
  toggleStar: (id, current) => set((s) => ({ starred: { ...s.starred, [id]: !(s.starred[id] ?? current) } })),
  setView: (view) => set({ view }),
}))
