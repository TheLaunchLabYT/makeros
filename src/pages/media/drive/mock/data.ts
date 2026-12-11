export type Kind = 'folder' | 'doc' | 'sheet' | 'slides' | 'pdf' | 'image' | 'model' | 'zip' | 'code'
export interface DriveItem {
  id: string; name: string; kind: Kind; parent: string | null; size?: string; modified: string; modifiedRank: number
  owner: string; sharedBy?: string; starred?: boolean; blurb?: string
}
let r = 100
const f = (id: string, name: string, parent: string | null, extra: Partial<DriveItem> = {}): DriveItem => ({ id, name, kind: 'folder', parent, modified: 'Dec 3', modifiedRank: r--, owner: 'me', ...extra })
const d = (id: string, name: string, kind: Kind, parent: string | null, size: string, modified: string, extra: Partial<DriveItem> = {}): DriveItem => ({ id, name, kind, parent, size, modified, modifiedRank: r--, owner: 'me', ...extra })

export const items: DriveItem[] = [
  f('d1', 'MakerOS', null), f('d2', 'Prints', null), f('d3', 'Receipts & Invoices', null), f('d4', 'Quill drafts', null),
  f('d5', 'Reference', 'd1'), f('d6', 'Enclosure', 'd2'), f('d7', 'Spool holders', 'd2'),
  d('x1', 'MakerOS architecture.md', 'doc', 'd1', '12 KB', 'Today', { blurb: 'Stack, routes, tokens and the six-thread plan for the MakerOS shell.' }),
  d('x2', 'Roadmap Q1.sheet', 'sheet', 'd1', '48 KB', 'Yesterday', { starred: true, blurb: 'Milestones with owners and status.' }),
  d('x3', 'Pitch deck v2.slides', 'slides', 'd1', '3.2 MB', 'Dec 8', { blurb: '14 slides. Draft pitch for the maker community.' }),
  d('x4', 'Yoga 11e kiosk guide.pdf', 'pdf', 'd5', '1.1 MB', 'Dec 5', { blurb: 'Fedora kiosk setup, touch calibration, cage launcher.' }),
  d('x5', 'Icon sheet.png', 'image', 'd5', '640 KB', 'Dec 2'),
  d('x6', 'enclosure_v3.3mf', 'model', 'd6', '8.4 MB', 'Today', { starred: true, blurb: 'Bambu X2D enclosure, 3 plates, PETG-CF.' }),
  d('x7', 'panel-left.stl', 'model', 'd6', '2.1 MB', 'Dec 9'),
  d('x8', 'panel-right.stl', 'model', 'd6', '2.1 MB', 'Dec 9'),
  d('x9', 'spool-holder.stl', 'model', 'd7', '640 KB', 'Dec 4'),
  d('x10', 'Print log.sheet', 'sheet', 'd2', '22 KB', 'Dec 7', { blurb: 'Material, time and result for every print.' }),
  d('x11', 'Filament invoice Nov.pdf', 'pdf', 'd3', '210 KB', 'Nov 29'),
  d('x12', 'Quill outline.doc', 'doc', 'd4', '9 KB', 'Dec 6', { blurb: 'Notes on how the writing assistant could work.' }),
  d('x13', 'backup-2026-12.zip', 'zip', null, '180 MB', 'Dec 1'),
  d('x14', 'build-notes.md', 'doc', null, '4 KB', 'Today', { blurb: 'Scratchpad of things to try on the printer.' }),
  d('s1', 'Maker meetup plan.doc', 'doc', null, '16 KB', 'Dec 10', { owner: 'Priya Nair', sharedBy: 'Priya Nair', blurb: 'Agenda and tasks for the January meetup.' }),
  d('s2', 'Shared prints.sheet', 'sheet', null, '31 KB', 'Dec 9', { owner: 'Tomas Reyes', sharedBy: 'Tomas Reyes' }),
  d('s3', 'Workshop layout.png', 'image', null, '2.4 MB', 'Dec 4', { owner: 'Dana Whitfield', sharedBy: 'Dana Whitfield' }),
  d('s4', 'Open-source licences.pdf', 'pdf', null, '420 KB', 'Nov 30', { owner: 'Ben Calloway', sharedBy: 'Ben Calloway' }),
]

export const byId = (id: string) => items.find((i) => i.id === id)
export const isShared = (i: DriveItem) => !!i.sharedBy
export const crumbs = (id: string | null): DriveItem[] => {
  const out: DriveItem[] = []
  let cur = id ? byId(id) : undefined
  while (cur) { out.unshift(cur); cur = cur.parent ? byId(cur.parent) : undefined }
  return out
}
