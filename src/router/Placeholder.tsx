import { Page, Card, Badge } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import type { ClawdState } from '@/store/clawd'

export interface PlaceholderProps {
  title: string
  owner: string
  routes: string[]
  clawd?: ClawdState
}

/** Temporary page body used until the owning thread delivers the real page. */
export function Placeholder({ title, owner, routes, clawd = 'idle' }: PlaceholderProps) {
  return (
    <Page title={title} subtitle="Placeholder: this page is built by its owning thread." width="narrow">
      <Card className="space-y-3">
        <div className="flex items-center gap-2"><Badge tone="accent">Owner</Badge><span className="text-sm">{owner}</span></div>
        <div className="text-sm text-text-2">Routes served by this folder:</div>
        <ul className="space-y-1 font-mono text-xs text-text-2">{routes.map((r) => <li key={r}>{r}</li>)}</ul>
        <ClawdSlot state={clawd} anchor="inline" />
      </Card>
    </Page>
  )
}
