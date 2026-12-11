/** Shared fixtures. Seeded by T1; pages import from here or from their own mock/ folder. */
export const user = { name: 'Adam', initials: 'A', plan: 'Maker' }

export const projects = [
  { id: 'p1', name: 'MakerOS', kind: 'code', updated: '2 hours ago', pinned: true },
  { id: 'p2', name: 'Bambu X2D enclosure', kind: 'print', updated: 'Yesterday', pinned: true },
  { id: 'p3', name: 'Yoga 11e touch tweaks', kind: 'code', updated: '3 days ago', pinned: false },
  { id: 'p4', name: 'Filament spool holder', kind: 'print', updated: 'Last week', pinned: false },
]

export const files = [
  { id: 'f1', name: 'enclosure_v3.3mf', kind: 'model', updated: '1 hour ago' },
  { id: 'f2', name: 'spool-holder.stl', kind: 'model', updated: 'Yesterday' },
  { id: 'f3', name: 'notes.md', kind: 'doc', updated: '2 days ago' },
  { id: 'f4', name: 'Build log.pdf', kind: 'doc', updated: 'Last week' },
]
