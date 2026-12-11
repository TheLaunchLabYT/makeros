import { cn } from './cn'

export interface TabItem { value: string; label: string }
export interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function Tabs({ items, value, onChange, className }: TabsProps) {
  return (
    <div role="tablist" className={cn('flex gap-1 overflow-x-auto no-scrollbar', className)}>
      {items.map((t) => (
        <button
          key={t.value}
          role="tab"
          aria-selected={t.value === value}
          onClick={() => onChange(t.value)}
          className={cn(
            'h-10 shrink-0 rounded-md px-3 text-sm transition-colors duration-hover',
            t.value === value ? 'bg-surface-3 text-text font-medium' : 'text-text-2 hover:bg-surface-2 hover:text-text',
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
