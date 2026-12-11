import type { ReactNode } from 'react'
import { SimulatedTag } from '@/ui'

/** A labelled setting row: text on the left, control on the right (stacks on narrow). */
export function Row({ label, desc, children }: { label: string; desc?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-b border-border py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <div className="text-sm">{label}</div>
        {desc && <div className="mt-0.5 text-xs text-text-2">{desc}</div>}
      </div>
      <div className="flex shrink-0 items-center gap-3">{children}</div>
    </div>
  )
}

export function GroupTitle({ children, simulated }: { children: ReactNode; simulated?: boolean }) {
  return (
    <div className="mb-1 mt-6 flex items-center gap-2 first:mt-0">
      <h3 className="text-2xs uppercase tracking-wider text-text-2">{children}</h3>
      {simulated && <SimulatedTag />}
    </div>
  )
}
