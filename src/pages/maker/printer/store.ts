import { create } from 'zustand'
import { modelById, type PreviewKind } from '../mock/models'

/** Simulated Bambu Lab X2D. Everything here is local mock state. */
export type PrinterStatus = 'printing' | 'paused' | 'idle' | 'stopped'
export type SpeedMode = 'silent' | 'standard' | 'sport' | 'ludicrous'

export interface Job { modelId: string; name: string; kind: PreviewKind; color: string; totalMin: number; totalLayers: number }
export interface AmsSlot { id: number; material: string; brand: string; color: string; remaining: number }
export interface QueueItem { qid: number; job: Job }
export interface HistoryItem { hid: number; job: Job; result: 'done' | 'stopped'; when: string }

/** Real seconds -> simulated seconds, so progress is visibly moving in a demo. */
export const SIM_FACTOR = 20
const SPEED: Record<SpeedMode, number> = { silent: 0.7, standard: 1, sport: 1.4, ludicrous: 1.9 }
const NOZZLE_TARGET = 220, BED_TARGET = 60, CHAMBER_TARGET = 38

const jobFromModel = (id: string): Job => {
  const m = modelById(id)!
  return { modelId: m.id, name: m.name, kind: m.kind, color: m.color, totalMin: m.printMin, totalLayers: m.layers }
}

let qid = 100, hid = 10

interface PrinterState {
  status: PrinterStatus
  job: Job | null
  progress: number // 0..100
  nozzle: number
  bed: number
  chamber: number
  speed: SpeedMode
  light: boolean
  fan: number
  ams: AmsSlot[]
  activeSlot: number
  queue: QueueItem[]
  history: HistoryItem[]
  lastTick: number
  pause: () => void
  resume: () => void
  stop: () => void
  startNext: () => void
  enqueue: (modelId: string) => void
  removeFromQueue: (qid: number) => void
  setSpeed: (s: SpeedMode) => void
  setLight: (v: boolean) => void
  setFan: (v: number) => void
  tick: () => void
}

const move = (cur: number, target: number, rate: number) => (Math.abs(target - cur) < rate ? target : cur + Math.sign(target - cur) * rate)

export const usePrinter = create<PrinterState>((set, get) => ({
  status: 'printing',
  job: jobFromModel('m3'),
  progress: 37.5,
  nozzle: NOZZLE_TARGET,
  bed: BED_TARGET,
  chamber: CHAMBER_TARGET,
  speed: 'standard',
  light: true,
  fan: 70,
  ams: [
    { id: 1, material: 'PETG', brand: 'Bambu Lab', color: '#6C9BD2', remaining: 62 },
    { id: 2, material: 'PLA Basic', brand: 'Bambu Lab', color: '#E8E4DF', remaining: 88 },
    { id: 3, material: 'PLA Silk', brand: 'Polymaker', color: '#D97757', remaining: 24 },
    { id: 4, material: 'PLA Matte', brand: 'Bambu Lab', color: '#6BAF7B', remaining: 100 },
  ],
  activeSlot: 1,
  queue: [{ qid: 1, job: jobFromModel('m1') }, { qid: 2, job: jobFromModel('m4') }],
  history: [
    { hid: 1, job: jobFromModel('m6'), result: 'done', when: 'Yesterday, 21:14' },
    { hid: 2, job: jobFromModel('m5'), result: 'done', when: 'Yesterday, 18:02' },
    { hid: 3, job: jobFromModel('m12'), result: 'stopped', when: 'Mon, 09:40' },
    { hid: 4, job: jobFromModel('m7'), result: 'done', when: 'Sun, 16:25' },
  ],
  lastTick: Date.now(),

  pause: () => set((s) => (s.status === 'printing' ? { status: 'paused' } : s)),
  resume: () => set((s) => (s.status === 'paused' ? { status: 'printing', lastTick: Date.now() } : s)),
  stop: () =>
    set((s) => {
      if (!s.job || (s.status !== 'printing' && s.status !== 'paused')) return s
      const item: HistoryItem = { hid: hid++, job: s.job, result: 'stopped', when: 'Just now' }
      return { status: 'stopped', history: [item, ...s.history].slice(0, 12) }
    }),
  startNext: () =>
    set((s) => {
      if (s.status === 'printing' || s.status === 'paused') return s
      const [next, ...rest] = s.queue
      if (!next) return { status: 'idle', job: null, progress: 0 }
      return { status: 'printing', job: next.job, progress: 0, queue: rest, nozzle: Math.min(s.nozzle, 150), bed: Math.min(s.bed, 40), lastTick: Date.now() }
    }),
  enqueue: (modelId) => set((s) => ({ queue: [...s.queue, { qid: qid++, job: jobFromModel(modelId) }] })),
  removeFromQueue: (id) => set((s) => ({ queue: s.queue.filter((q) => q.qid !== id) })),
  setSpeed: (speed) => set({ speed }),
  setLight: (light) => set({ light }),
  setFan: (fan) => set({ fan }),

  tick: () => {
    const s = get()
    const now = Date.now()
    const dt = Math.min((now - s.lastTick) / 1000, 3600) // catch up after leaving the page
    const heating = s.status === 'printing' || s.status === 'paused'
    const nt = heating ? NOZZLE_TARGET : 25, bt = heating ? BED_TARGET : 25, ct = heating ? CHAMBER_TARGET : 25
    const next: Partial<PrinterState> = {
      lastTick: now,
      nozzle: move(s.nozzle, nt, 6 * Math.min(dt, 5)) + (heating ? (Math.random() - 0.5) * 0.6 : 0),
      bed: move(s.bed, bt, 1.2 * Math.min(dt, 5)),
      chamber: move(s.chamber, ct, 0.3 * Math.min(dt, 5)),
    }
    if (s.status === 'printing' && s.job) {
      const dProg = ((dt * SIM_FACTOR * SPEED[s.speed]) / (s.job.totalMin * 60)) * 100
      const progress = Math.min(100, s.progress + dProg)
      const ams = s.ams.map((a) => (a.id === s.activeSlot ? { ...a, remaining: Math.max(0, a.remaining - dProg * 0.08) } : a))
      next.progress = progress
      next.ams = ams
      if (progress >= 100) {
        const item: HistoryItem = { hid: hid++, job: s.job, result: 'done', when: 'Just now' }
        next.history = [item, ...s.history].slice(0, 12)
        next.status = 'idle'
        set(next)
        get().startNext()
        return
      }
    }
    set(next)
  },
}))

export const etaMinutes = (progress: number, totalMin: number, speed: SpeedMode) => Math.max(0, (totalMin * (100 - progress)) / 100 / SPEED[speed])
