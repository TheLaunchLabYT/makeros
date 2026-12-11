import { ChevronDown } from 'lucide-react'
import { cn } from './cn'

export interface SelectOption { value: string; label: string }
export interface SelectProps {
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  label: string
  className?: string
}

/** Native <select> for reliability on touch + kiosk. */
export function Select({ value, options, onChange, label, className }: SelectProps) {
  return (
    <div className={cn('relative inline-block', className)}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none rounded-md border border-border bg-surface-2 pl-3 pr-9 text-sm text-text transition-colors duration-hover focus:border-accent focus:outline-none"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-2" />
    </div>
  )
}
