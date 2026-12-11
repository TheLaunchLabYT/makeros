import { cn } from './cn'

/** Mandatory next to any faked control group. */
export function SimulatedTag({ className }: { className?: string }) {
  return (
    <span
      title="This feature is simulated with mock data"
      className={cn('inline-flex items-center rounded-full border border-border px-2 py-0.5 text-2xs uppercase tracking-wide text-text-2', className)}
    >
      Simulated
    </span>
  )
}
