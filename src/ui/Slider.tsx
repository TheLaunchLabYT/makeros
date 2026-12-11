import { cn } from './cn'

export interface SliderProps {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  label: string
  className?: string
}

/** Native range input styled via CSS vars; touch friendly (40px tall hit area). */
export function Slider({ value, min = 0, max = 100, step = 1, onChange, label, className }: SliderProps) {
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100
  return (
    <input
      type="range"
      aria-label={label}
      min={min} max={max} step={step} value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn('mk-slider h-10 w-full cursor-pointer', className)}
      style={{ ['--pct' as string]: `${pct}%` }}
    />
  )
}
