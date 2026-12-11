import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { models } from '../mock/models'

interface LibraryState {
  saved: string[]
  local: string[]
  toggleSaved: (id: string) => void
  addLocal: (id: string) => void
  removeLocal: (id: string) => void
}

/** Simulated library state, persisted locally. */
export const useLibrary = create<LibraryState>()(
  persist(
    (set) => ({
      saved: ['m3', 'm6', 'm8'],
      local: models.filter((m) => m.local).map((m) => m.id),
      toggleSaved: (id) => set((s) => ({ saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] })),
      addLocal: (id) => set((s) => (s.local.includes(id) ? s : { local: [...s.local, id] })),
      removeLocal: (id) => set((s) => ({ local: s.local.filter((x) => x !== id) })),
    }),
    { name: 'makeros.maker.library' },
  ),
)
