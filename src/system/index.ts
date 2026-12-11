import { useSyncExternalStore } from 'react'
import type { Adapter } from './types'
import { mockSystem } from './mock'

export * from './types'
export const system = mockSystem

function useAdapter<T>(a: Adapter<T>): T {
  return useSyncExternalStore(a.subscribe, a.get)
}
export const useClock = () => useAdapter(system.clock)
export const useBattery = () => useAdapter(system.battery)
export const useWifi = () => useAdapter(system.wifi)
export const useVolume = () => useAdapter(system.volume)
