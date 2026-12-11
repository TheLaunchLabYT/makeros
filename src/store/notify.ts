import { create } from 'zustand'

export interface Toast { id: number; title: string; body?: string; tone?: 'neutral' | 'success' | 'warning' | 'danger'; ttl: number }
export type ToastInput = { title: string; body?: string; tone?: Toast['tone']; ttl?: number }

interface NotifyState {
  toasts: Toast[]
  push: (t: ToastInput) => number
  dismiss: (id: number) => void
}

let nextId = 1
export const useNotify = create<NotifyState>((set, get) => ({
  toasts: [],
  push: (t) => {
    const id = nextId++
    const toast: Toast = { id, title: t.title, body: t.body, tone: t.tone ?? 'neutral', ttl: t.ttl ?? 4000 }
    set((s) => ({ toasts: [...s.toasts.slice(-3), toast] }))
    if (toast.ttl > 0) setTimeout(() => get().dismiss(id), toast.ttl)
    return id
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}))
