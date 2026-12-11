import { create } from 'zustand'
interface ListState { list: string[]; toggle: (id: string) => void }
export const useMyList = create<ListState>((set) => ({
  list: ['n8'],
  toggle: (id) => set((s) => ({ list: s.list.includes(id) ? s.list.filter((x) => x !== id) : [...s.list, id] })),
}))
