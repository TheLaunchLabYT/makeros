import { useMemo, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ChevronRight, Clock, Download, FolderPlus, HardDrive, LayoutGrid, List, Search, Share2, Star, Upload, Users, X } from 'lucide-react'
import { Button, EmptyState, IconButton, Input, Menu, Modal, SimulatedTag, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { useNotify } from '@/store/notify'
import { useMediaQuery } from '../shared/hooks'
import { KindIcon, kindMeta } from './parts'
import { byId, crumbs, isShared, items as base, type DriveItem } from './mock/data'
import { useDrive } from './store'

type View = 'folder' | 'recent' | 'shared'

function Preview({ item, onClose, onOpenFolder }: { item: DriveItem; onClose: () => void; onOpenFolder: (id: string) => void }) {
  const push = useNotify((s) => s.push)
  const m = kindMeta[item.kind]
  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-start gap-2">
        <h2 className="min-w-0 flex-1 break-words font-serif text-xl">{item.name}</h2>
        <IconButton size="sm" label="Close preview" icon={<X size={16} />} onClick={onClose} />
      </div>
      <div className="mb-4 flex aspect-[4/3] items-center justify-center rounded-lg border border-border bg-surface-2">
        <KindIcon kind={item.kind} size={56} />
      </div>
      {item.blurb && <p className="mb-4 text-sm text-text-2">{item.blurb}</p>}
      <dl className="mb-4 space-y-2 text-sm">
        <div className="flex justify-between"><dt className="text-text-2">Type</dt><dd>{m.label}</dd></div>
        {item.size && <div className="flex justify-between"><dt className="text-text-2">Size</dt><dd>{item.size}</dd></div>}
        <div className="flex justify-between"><dt className="text-text-2">Owner</dt><dd>{item.owner}</dd></div>
        <div className="flex justify-between"><dt className="text-text-2">Modified</dt><dd>{item.modified}</dd></div>
      </dl>
      <div className="mt-auto flex flex-wrap items-center gap-2">
        {item.kind === 'folder'
          ? <Button variant="primary" onClick={() => onOpenFolder(item.id)}>Open</Button>
          : <Button variant="primary" icon={<Download size={16} />} onClick={() => push({ title: 'Download is simulated', body: `${item.name} was not saved anywhere.` })}>Download</Button>}
        <Button icon={<Share2 size={16} />} onClick={() => push({ title: 'Sharing is simulated', body: 'No link was created.' })}>Share</Button>
        <SimulatedTag />
      </div>
    </div>
  )
}

export default function Drive({ view = 'folder' }: { view?: View }) {
  const { id } = useParams()
  const nav = useNavigate()
  const { pathname } = useLocation()
  const push = useNotify((s) => s.push)
  const { added, starred, view: layout, setView, add, toggleStar } = useDrive()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<string | null>(null)
  const wide = useMediaQuery('(min-width: 1100px)')
  const all = useMemo(() => [...added, ...base], [added])
  const folderId = view === 'folder' ? id ?? null : null
  const path = crumbs(folderId)

  const listing = useMemo(() => {
    const needle = q.trim().toLowerCase()
    let l: DriveItem[]
    if (needle) l = all.filter((i) => i.name.toLowerCase().includes(needle))
    else if (view === 'recent') l = all.filter((i) => i.kind !== 'folder').sort((a, b) => b.modifiedRank - a.modifiedRank).slice(0, 12)
    else if (view === 'shared') l = all.filter(isShared)
    else l = all.filter((i) => i.parent === folderId && !isShared(i))
    return l.sort((a, b) => (a.kind === 'folder' ? 0 : 1) - (b.kind === 'folder' ? 0 : 1) || a.name.localeCompare(b.name))
  }, [all, q, view, folderId])

  const selected = sel ? all.find((i) => i.id === sel) ?? byId(sel) ?? null : null
  const open = (i: DriveItem) => (i.kind === 'folder' ? (setSel(null), nav('/drive/folder/' + i.id)) : setSel(i.id))
  const title = view === 'recent' ? 'Recent' : view === 'shared' ? 'Shared with me' : path.length ? path[path.length - 1].name : 'My Drive'
  const isStar = (i: DriveItem) => starred[i.id] ?? !!i.starred

  return (
    <div className="flex h-full min-h-0">
      <nav className="hidden w-52 shrink-0 flex-col gap-1 border-r border-border p-3 md:flex" aria-label="Drive sections">
        <Menu trigger={({ toggle }) => <Button variant="primary" icon={<Upload size={16} />} onClick={toggle} className="mb-2 w-full justify-start">New</Button>}
          items={[
            { label: 'New folder', icon: <FolderPlus size={16} />, onSelect: () => { add('Untitled folder', 'folder', folderId); push({ title: 'Folder created (simulated)' }) } },
            { label: 'File upload', icon: <Upload size={16} />, onSelect: () => { add('uploaded-file.pdf', 'pdf', folderId); push({ title: 'Upload simulated', body: 'A placeholder file was added.' }) } },
          ]} />
        {[
          { to: '/drive', label: 'My Drive', icon: HardDrive, end: false, match: (p: string) => p === '/drive' || p.startsWith('/drive/folder') },
          { to: '/drive/recent', label: 'Recent', icon: Clock },
          { to: '/drive/shared', label: 'Shared with me', icon: Users },
        ].map(({ to, label, icon: Icon, match }) => (
          <NavLink key={to} to={to} end className={({ isActive }) => {
            const on = match ? match(pathname) : isActive
            return cn('flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors duration-hover', on ? 'bg-surface-3 font-medium' : 'text-text-2 hover:bg-surface-2 hover:text-text')
          }}><Icon size={16} /> {label}</NavLink>
        ))}
        <div className="mt-auto flex items-center justify-between px-1 text-xs text-text-2"><span>6.2 GB of 15 GB used</span><SimulatedTag /></div>
        <div className="flex justify-center"><ClawdSlot state="reading" anchor="inline" size={56} /></div>
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-4 py-2 md:px-6">
          <div className="min-w-[10rem] max-w-md flex-1">
            <Input icon={<Search size={16} />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search in Drive" aria-label="Search Drive" />
          </div>
          <div className="flex-1" />
          <div className="md:hidden">
            <Menu align="end" trigger={({ toggle }) => <Button size="sm" onClick={toggle}>Go to…</Button>}
              items={[{ label: 'My Drive', onSelect: () => nav('/drive') }, { label: 'Recent', onSelect: () => nav('/drive/recent') }, { label: 'Shared with me', onSelect: () => nav('/drive/shared') },
                { label: 'New folder (simulated)', onSelect: () => add('Untitled folder', 'folder', folderId) }, { label: 'Upload (simulated)', onSelect: () => add('uploaded-file.pdf', 'pdf', folderId) }]} />
          </div>
          <IconButton label="Grid view" icon={<LayoutGrid size={18} />} active={layout === 'grid'} onClick={() => setView('grid')} />
          <IconButton label="List view" icon={<List size={18} />} active={layout === 'list'} onClick={() => setView('list')} />
        </div>

        <div className="flex min-h-0 flex-1">
          <div className="min-w-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 md:px-6">
            <h1 className="sr-only">{title}</h1>
            <nav aria-label="Breadcrumbs" className="mb-3 flex flex-wrap items-center gap-1 text-sm">
              {view === 'folder' ? (
                <>
                  <Link to="/drive" className={cn('inline-flex min-h-10 items-center rounded-sm px-2 hover:bg-surface-2', !path.length && 'font-medium')}>My Drive</Link>
                  {path.map((p, i) => (
                    <span key={p.id} className="flex items-center gap-1"><ChevronRight size={14} className="text-text-2" />
                      <Link to={'/drive/folder/' + p.id} className={cn('inline-flex min-h-10 items-center rounded-sm px-2 hover:bg-surface-2', i === path.length - 1 && 'font-medium')}>{p.name}</Link></span>
                  ))}
                </>
              ) : <span className="px-1 font-medium">{title}</span>}
              {q && <span className="text-text-2">· results for “{q}”</span>}
            </nav>

            {listing.length === 0 ? <EmptyState icon={<FolderPlus size={32} />} title={q ? 'No matches' : 'This folder is empty'} description={q ? 'Try a different search.' : 'Use New to add a placeholder file.'} />
              : layout === 'grid' ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                  {listing.map((i) => (
                    <button key={i.id} onClick={() => (!wide && i.kind === 'folder' ? open(i) : setSel(i.id))} onDoubleClick={() => open(i)} aria-label={`${i.name}, ${kindMeta[i.kind].label}`}
                      className={cn('flex flex-col overflow-hidden rounded-lg border text-left transition-colors duration-hover', sel === i.id ? 'border-accent bg-surface-3' : 'border-border bg-sidebar hover:bg-surface-2')}>
                      <div className="flex h-24 items-center justify-center bg-surface-2"><KindIcon kind={i.kind} size={36} /></div>
                      <div className="flex items-center gap-2 p-3"><KindIcon kind={i.kind} size={16} /><span className="min-w-0 flex-1 truncate text-sm">{i.name}</span>{isStar(i) && <Star size={12} className="fill-warning text-warning" />}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div role="table" aria-label="Files">
                  <div role="row" className="hidden border-b border-border px-3 pb-2 text-2xs uppercase tracking-wider text-text-2 sm:flex"><span className="flex-1 pl-9">Name</span><span className="w-28">Owner</span><span className="w-24">Modified</span><span className="w-20 text-right">Size</span></div>
                  {listing.map((i) => (
                    <div key={i.id} role="row" onClick={() => (!wide && i.kind === 'folder' ? open(i) : setSel(i.id))} onDoubleClick={() => open(i)}
                      className={cn('flex h-12 cursor-pointer items-center gap-3 rounded-md px-3 text-sm transition-colors duration-hover', sel === i.id ? 'bg-surface-3' : 'hover:bg-surface-2')}>
                      <button className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={(e) => { e.stopPropagation(); if (!wide && i.kind === 'folder') open(i); else setSel(i.id) }} aria-label={`Select ${i.name}`}>
                        <KindIcon kind={i.kind} /><span className="truncate">{i.name}</span>{isStar(i) && <Star size={12} className="fill-warning text-warning" />}
                      </button>
                      <span className="hidden w-28 truncate text-text-2 sm:block">{i.owner}</span><span className="hidden w-24 text-text-2 sm:block">{i.modified}</span><span className="hidden w-20 text-right text-text-2 sm:block">{i.size ?? '—'}</span>
                    </div>
                  ))}
                </div>
              )}
            <p className="mt-6 text-xs text-text-2">Press Enter or double-click a folder to open it. Files are mock data; nothing is stored.</p>
          </div>

          {wide && selected && (
            <aside className="w-80 shrink-0 overflow-y-auto border-l border-border p-4" aria-label="Preview">
              <div className="mb-2 flex justify-end"><IconButton size="sm" label={isStar(selected) ? 'Unstar' : 'Star'} icon={<Star size={16} className={isStar(selected) ? 'fill-warning text-warning' : ''} />} onClick={() => toggleStar(selected.id, !!selected.starred)} /></div>
              <Preview item={selected} onClose={() => setSel(null)} onOpenFolder={(fid) => { setSel(null); nav('/drive/folder/' + fid) }} />
            </aside>
          )}
        </div>
      </div>
      {!wide && <Modal open={!!selected} onClose={() => setSel(null)} width="sm">{selected && <Preview item={selected} onClose={() => setSel(null)} onOpenFolder={(fid) => { setSel(null); nav('/drive/folder/' + fid) }} />}</Modal>}
    </div>
  )
}
