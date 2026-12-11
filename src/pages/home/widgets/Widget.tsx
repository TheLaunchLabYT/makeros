import type { ReactNode } from 'react'
import { Card, SimulatedTag } from '@/ui'

/** Shared widget frame: small uppercase label + optional simulated tag. */
export function Widget({ title, simulated, action, children }: { title: string; simulated?: boolean; action?: ReactNode; children: ReactNode }) {
  return (
    <Card padding="md" className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xs font-medium uppercase tracking-wider text-text-2">{title}</h2>
          {simulated && <SimulatedTag />}
        </div>
        {action}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </Card>
  )
}
