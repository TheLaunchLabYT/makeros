import { useState } from 'react'
import { ChevronRight, File, Folder } from 'lucide-react'
import { cn } from '@/ui'
import type { TreeNode } from '../mock/dev'

function Row({ node, depth, selected, onSelect, path }: { node: TreeNode; depth: number; selected: string; onSelect: (p: string) => void; path: string }) {
  const [open, setOpen] = useState(depth < 2)
  const full = `${path}/${node.name}`
  const active = selected === full
  return (
    <li>
      <button
        onClick={() => (node.dir ? setOpen((o) => !o) : onSelect(full))}
        aria-expanded={node.dir ? open : undefined}
        style={{ paddingLeft: 8 + depth * 14 }}
        className={cn('flex h-10 w-full items-center gap-1.5 rounded-sm pr-2 text-left text-sm transition-colors duration-hover hover:bg-surface-2', active && 'bg-surface-3')}
      >
        {node.dir
          ? <><ChevronRight size={14} className={cn('shrink-0 text-text-2 transition-transform duration-hover', open && 'rotate-90')} /><Folder size={14} className="shrink-0 text-text-2" /></>
          : <><span className="w-3.5 shrink-0" /><File size={14} className="shrink-0 text-text-2" /></>}
        <span className="min-w-0 flex-1 truncate">{node.name}</span>
        {node.mark && <span className={cn('text-2xs font-medium', node.mark === 'A' ? 'text-success' : 'text-warning')}>{node.mark}</span>}
      </button>
      {node.dir && open && (
        <ul>{node.children?.map((c) => <Row key={c.name} node={c} depth={depth + 1} selected={selected} onSelect={onSelect} path={full} />)}</ul>
      )}
    </li>
  )
}

export function Explorer({ tree, root }: { tree: TreeNode[]; root: string }) {
  const [selected, setSelected] = useState('')
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-3 pb-1 pt-3 text-2xs uppercase tracking-wider text-text-2">Explorer · {root}</div>
      <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-2">
        {tree.map((n) => <Row key={n.name} node={n} depth={0} selected={selected} onSelect={setSelected} path="" />)}
      </ul>
      <div className="truncate border-t border-border px-3 py-2 text-xs text-text-2">{selected ? selected.slice(1) : 'Select a file'}</div>
    </div>
  )
}
