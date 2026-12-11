/** Mock data for the Home widgets (all simulated). */
export const printerStatus = {
  name: 'Bambu Lab X2D',
  job: 'enclosure_v3 – left panel',
  progress: 62,
  eta: '1 h 24 min left',
  nozzle: 220,
  bed: 60,
}

export const claudeSessions = [
  { id: 's1', title: 'Fix sidebar overflow', project: 'MakerOS', status: 'running' as const },
  { id: 's2', title: 'Add enclosure vents', project: 'Bambu X2D enclosure', status: 'waiting' as const },
  { id: 's3', title: 'Tune touch scrolling', project: 'Yoga 11e touch tweaks', status: 'done' as const },
]

export const systemStatus = [
  { id: 'cpu', label: 'CPU', value: 23 },
  { id: 'mem', label: 'Memory', value: 48 },
  { id: 'disk', label: 'Disk', value: 71 },
]
