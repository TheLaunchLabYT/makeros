import { useState, type ReactNode } from 'react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { IconButton } from './IconButton'

export interface SplitPaneProps {
  left: ReactNode
  right: ReactNode
  /** px */
  leftWidth?: number
  collapsible?: boolean
}

/** Two-pane layout for multi-pane apps. Left pane collapses via a toggle. Fills its parent height. */
export function SplitPane({ left, right, leftWidth = 280, collapsible = true }: SplitPaneProps) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="flex h-full min-h-0">
      {!collapsed && (
        <aside style={{ width: leftWidth }} className="flex min-h-0 shrink-0 flex-col border-r border-border bg-sidebar/60">
          {left}
        </aside>
      )}
      <section className="relative flex min-h-0 min-w-0 flex-1 flex-col">
        {collapsible && (
          <div className="absolute left-2 top-2 z-10">
            <IconButton size="sm" label={collapsed ? 'Show panel' : 'Hide panel'} icon={collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />} onClick={() => setCollapsed((c) => !c)} />
          </div>
        )}
        {right}
      </section>
    </div>
  )
}
