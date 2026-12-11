import { X } from 'lucide-react'
import { useNotify } from '@/store/notify'
import { cn } from '@/ui'

const tone = { neutral: 'border-border', success: 'border-success/50', warning: 'border-warning/50', danger: 'border-danger/50' }

export function ToastLayer() {
  const { toasts, dismiss } = useNotify()
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className={cn('toast-enter pointer-events-auto flex items-start gap-3 rounded-lg border bg-surface-2 p-3 shadow-pop', tone[t.tone ?? 'neutral'])}>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium">{t.title}</div>
            {t.body && <div className="mt-0.5 text-xs text-text-2">{t.body}</div>}
          </div>
          <button aria-label="Dismiss" onClick={() => dismiss(t.id)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-2 hover:bg-surface-3"><X size={16} /></button>
        </div>
      ))}
    </div>
  )
}
