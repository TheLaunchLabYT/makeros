import { useEffect, useRef, useState } from 'react'
import { Battery, BatteryCharging, BatteryLow, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react'
import { system, useBattery, useClock, useVolume, useWifi } from '@/system'
import { Slider } from '@/ui'

/** Clock, wifi, volume, battery from the mock system adapter. `compact` = icons stacked (collapsed sidebar). */
export function StatusArea({ compact }: { compact?: boolean }) {
  const { now } = useClock()
  const battery = useBattery()
  const wifi = useWifi()
  const vol = useVolume()
  const [volOpen, setVolOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!volOpen) return
    const h = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setVolOpen(false) }
    window.addEventListener('pointerdown', h)
    return () => window.removeEventListener('pointerdown', h)
  }, [volOpen])

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  const pct = Math.round(battery.level * 100)
  const BatIcon = battery.charging ? BatteryCharging : battery.level < 0.2 ? BatteryLow : Battery
  const btn = 'flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-md px-2 text-text-2 transition-colors duration-hover hover:bg-surface-2 hover:text-text'

  return (
    <div ref={ref} className={compact ? 'flex flex-col items-center gap-1' : 'flex items-center justify-between'}>
      <span className="px-2 text-sm tabular-nums" title={now.toLocaleDateString([], { dateStyle: 'full' })}>{time}</span>
      <div className={compact ? 'flex flex-col items-center' : 'flex items-center'}>
        <button className={btn} aria-label={wifi.connected ? `Wi-Fi: ${wifi.ssid}` : 'Wi-Fi off'} title={wifi.connected ? wifi.ssid : 'Wi-Fi off'}>
          {wifi.connected ? <Wifi size={16} /> : <WifiOff size={16} />}
        </button>
        <div className="relative">
          <button className={btn} aria-label={`Volume ${vol.muted ? 'muted' : Math.round(vol.level * 100) + '%'}`} aria-expanded={volOpen} onClick={() => setVolOpen((o) => !o)}>
            {vol.muted || vol.level === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          {volOpen && (
            <div className="pop-enter absolute bottom-full left-0 z-50 mb-2 w-48 rounded-lg border border-border bg-surface-2 p-3 shadow-pop">
              <div className="mb-1 flex items-center justify-between text-xs text-text-2">
                <span>Volume</span><span>{vol.muted ? 'Muted' : `${Math.round(vol.level * 100)}%`}</span>
              </div>
              <Slider label="System volume" value={Math.round(vol.level * 100)} onChange={(v) => system.volume.set({ level: v / 100, muted: false })} />
              <button className="mt-1 h-10 w-full rounded-md text-sm hover:bg-surface-3" onClick={() => system.volume.set({ muted: !vol.muted })}>{vol.muted ? 'Unmute' : 'Mute'}</button>
            </div>
          )}
        </div>
        <span className={btn} title={`Battery ${pct}%${battery.charging ? ' (charging)' : ''}`} role="img" aria-label={`Battery ${pct}%`}>
          <BatIcon size={16} />{!compact && <span className="text-xs tabular-nums">{pct}%</span>}
        </span>
      </div>
    </div>
  )
}
