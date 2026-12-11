/**
 * OS adapter interfaces. All OS access goes through these.
 * The only implementation today is src/system/mock. A later Electron/Tauri build
 * provides real ones without touching pages.
 */
export interface ClockInfo { now: Date }
export interface BatteryInfo { level: number; charging: boolean }
export interface WifiInfo { connected: boolean; ssid: string; strength: 0 | 1 | 2 | 3 }
export interface VolumeInfo { level: number; muted: boolean }

export interface Adapter<T> {
  get(): T
  subscribe(cb: (v: T) => void): () => void
}
export interface MutableAdapter<T> extends Adapter<T> {
  set(patch: Partial<T>): void
}

export interface SystemAdapters {
  clock: Adapter<ClockInfo>
  battery: Adapter<BatteryInfo>
  wifi: Adapter<WifiInfo>
  volume: MutableAdapter<VolumeInfo>
}
