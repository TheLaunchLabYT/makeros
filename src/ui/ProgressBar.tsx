import { cn } from './cn'

export interface ProgressBarProps {
  /** 0..100 */
  value: number
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'info'
  label?: string
  className?: string
}
const tones = { accent: 'bg-accent', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger', info: 'bg-info' }

export function ProgressBar({ value, tone = 'accent', label, className }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-label={label}
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-surface-3', className)}
    >
      <div className={cn('h-full rounded-full transition-[width] duration-state', tones[tone])} style={{ width: `${v}%` }} />
    </div>
  )
}
