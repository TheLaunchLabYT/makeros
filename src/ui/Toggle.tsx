import { cn } from './cn'

export interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  disabled?: boolean
}

/** Switch. `label` is required for accessibility (aria-label). 44x28 hit area. */
export function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-7 w-11 shrink-0 rounded-full before:absolute before:-inset-x-1 before:-inset-y-2.5 before:content-[""] transition-colors duration-state disabled:opacity-50',
        checked ? 'bg-accent' : 'bg-surface-3',
      )}
    >
      <span className={cn('absolute top-1 left-1 h-5 w-5 rounded-full bg-text transition-transform duration-state', checked && 'translate-x-4')} />
    </button>
  )
}
