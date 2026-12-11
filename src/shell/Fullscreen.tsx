import { useCallback, useEffect, useState } from 'react'
import { Maximize, Minimize } from 'lucide-react'
import { IconButton } from '@/ui'

export function useFullscreen() {
  const [on, setOn] = useState(!!document.fullscreenElement)
  useEffect(() => {
    const h = () => setOn(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', h)
    return () => document.removeEventListener('fullscreenchange', h)
  }, [])
  const toggle = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.().catch(() => {})
  }, [])
  return { on, toggle }
}

export function FullscreenButton({ on, toggle }: { on: boolean; toggle: () => void }) {
  return <IconButton label={on ? 'Exit fullscreen (F11)' : 'Fullscreen (F11)'} icon={on ? <Minimize size={18} /> : <Maximize size={18} />} onClick={toggle} />
}
