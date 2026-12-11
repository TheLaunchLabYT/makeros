import type { Adapter, MutableAdapter, SystemAdapters, ClockInfo, BatteryInfo, WifiInfo, VolumeInfo } from '../types'

function createStore<T>(initial: T): MutableAdapter<T> {
  let value = initial
  const subs = new Set<(v: T) => void>()
  return {
    get: () => value,
    subscribe: (cb) => { subs.add(cb); return () => { subs.delete(cb) } },
    set: (patch) => { value = { ...value, ...patch }; subs.forEach((cb) => cb(value)) },
  }
}

const clockStore = createStore<ClockInfo>({ now: new Date() })
setInterval(() => clockStore.set({ now: new Date() }), 1000 * 15)
const clock: Adapter<ClockInfo> = clockStore

const battery = createStore<BatteryInfo>({ level: 0.78, charging: false })
const wifi = createStore<WifiInfo>({ connected: true, ssid: 'Workshop-5G', strength: 3 })
const volume = createStore<VolumeInfo>({ level: 0.6, muted: false })

export const mockSystem: SystemAdapters = { clock, battery, wifi: wifi as Adapter<WifiInfo>, volume }
