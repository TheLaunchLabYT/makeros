export type PreviewKind = 'box' | 'vase' | 'gear' | 'cone' | 'ring' | 'boat' | 'stand'

export interface Model {
  id: string
  name: string
  author: string
  category: string
  kind: PreviewKind
  /** filament colour of the preview (data, per-model identity) */
  color: string
  likes: number
  downloads: number
  material: string
  /** minutes */
  printMin: number
  weightG: number
  supports: boolean
  plate: string
  layerHeight: string
  layers: number
  updated: string
  description: string
  tags: string[]
  local?: boolean
}

export const CATEGORIES = ['All', 'Functional', 'Toys & Games', 'Home', 'Tools', 'Art', 'Gadgets', 'Printer Parts']

export const models: Model[] = [
  { id: 'm1', name: 'Desk Cable Organizer', author: 'Nora Vance', category: 'Home', kind: 'box', color: '#D97757', likes: 4210, downloads: 18930, material: 'PLA', printMin: 96, weightG: 38, supports: false, plate: '1 plate · 180×120 mm', layerHeight: '0.20 mm', layers: 150, updated: '3 days ago', description: 'Five-slot organizer that clips to the edge of a desk. Slots are sized for USB-C, Lightning and 3.5 mm cables. Prints flat with no supports.', tags: ['desk', 'cables', 'organizer'], local: true },
  { id: 'm2', name: 'Spiral Vase Mode Planter', author: 'Kenji Mori', category: 'Art', kind: 'vase', color: '#6BAF7B', likes: 8770, downloads: 41200, material: 'PLA Silk', printMin: 142, weightG: 55, supports: false, plate: '1 plate · 120×120 mm', layerHeight: '0.28 mm', layers: 380, updated: '1 week ago', description: 'A single-wall twisting planter printed in vase mode. Small drainage insert included as a second part.', tags: ['planter', 'vase mode', 'decor'] },
  { id: 'm3', name: 'Planetary Gear Fidget', author: 'Gearhead Labs', category: 'Toys & Games', kind: 'gear', color: '#6C9BD2', likes: 12340, downloads: 66010, material: 'PETG', printMin: 188, weightG: 72, supports: false, plate: '2 plates · 200×200 mm', layerHeight: '0.16 mm', layers: 210, updated: '2 weeks ago', description: 'Print-in-place planetary gear with a satisfying click. No assembly, just peel off the plate and spin.', tags: ['print-in-place', 'gears', 'fidget'], local: true },
  { id: 'm4', name: 'Holiday Tree Trio', author: 'Pixel Pine', category: 'Art', kind: 'cone', color: '#6BAF7B', likes: 2980, downloads: 12044, material: 'PLA', printMin: 64, weightG: 21, supports: false, plate: '1 plate · 150×60 mm', layerHeight: '0.20 mm', layers: 120, updated: 'Yesterday', description: 'Three low-poly trees in different heights. Great as a quick multi-colour test print using the AMS.', tags: ['seasonal', 'low poly', 'multicolour'] },
  { id: 'm5', name: 'Filament Spool Adapter', author: 'Dre Okafor', category: 'Printer Parts', kind: 'ring', color: '#D9A441', likes: 3320, downloads: 20871, material: 'PETG', printMin: 52, weightG: 24, supports: false, plate: '1 plate · 90×90 mm', layerHeight: '0.20 mm', layers: 90, updated: '5 days ago', description: 'Adapts third-party spools with a large hub hole to the AMS rollers. Tolerances tuned for 0.4 mm nozzles.', tags: ['AMS', 'spool', 'adapter'], local: true },
  { id: 'm6', name: 'Tiny Tug Boat', author: 'Harbor & Co', category: 'Toys & Games', kind: 'boat', color: '#D4604F', likes: 15880, downloads: 94100, material: 'PLA', printMin: 71, weightG: 19, supports: true, plate: '1 plate · 80×40 mm', layerHeight: '0.12 mm', layers: 280, updated: '3 weeks ago', description: 'The classic benchmark boat, scaled for quick calibration prints. Overhangs on the cabin test cooling.', tags: ['benchmark', 'calibration', 'boat'] },
  { id: 'm7', name: 'Phone Stand, Adjustable', author: 'Nora Vance', category: 'Gadgets', kind: 'stand', color: '#E8E4DF', likes: 6012, downloads: 32990, material: 'PLA', printMin: 118, weightG: 46, supports: false, plate: '1 plate · 110×90 mm', layerHeight: '0.20 mm', layers: 175, updated: '4 days ago', description: 'Two-part stand with five viewing angles. Fits phones and small tablets, with a cable cutout.', tags: ['phone', 'stand', 'desk'] },
  { id: 'm8', name: 'Modular Drawer Bins', author: 'Shop Class', category: 'Tools', kind: 'box', color: '#6C9BD2', likes: 9450, downloads: 51230, material: 'PETG', printMin: 205, weightG: 88, supports: false, plate: '2 plates · 250×180 mm', layerHeight: '0.24 mm', layers: 140, updated: '1 month ago', description: 'Gridfinity-compatible bins in 1x1, 1x2 and 2x2 sizes. Stackable lip and label slot on every bin.', tags: ['gridfinity', 'storage', 'workshop'] },
  { id: 'm9', name: 'Herringbone Gear Set', author: 'Gearhead Labs', category: 'Functional', kind: 'gear', color: '#D9A441', likes: 1870, downloads: 8130, material: 'PA-CF', printMin: 134, weightG: 41, supports: false, plate: '1 plate · 140×100 mm', layerHeight: '0.20 mm', layers: 160, updated: '6 days ago', description: 'Quiet herringbone gears in three ratios for DIY mechanisms. Parametric source files included.', tags: ['gears', 'mechanical'] },
  { id: 'm10', name: 'Hex Succulent Pots', author: 'Kenji Mori', category: 'Home', kind: 'vase', color: '#D97757', likes: 5120, downloads: 27700, material: 'PLA', printMin: 88, weightG: 34, supports: false, plate: '1 plate · 160×140 mm', layerHeight: '0.20 mm', layers: 140, updated: '2 weeks ago', description: 'Small interlocking pots that tile into a honeycomb wall display. Saucer printed separately.', tags: ['planter', 'hex', 'modular'] },
  { id: 'm11', name: 'Headphone Hook', author: 'Dre Okafor', category: 'Functional', kind: 'stand', color: '#99958F', likes: 2210, downloads: 14090, material: 'PETG', printMin: 41, weightG: 17, supports: true, plate: '1 plate · 70×60 mm', layerHeight: '0.20 mm', layers: 150, updated: '9 days ago', description: 'Under-desk hook with a screw-less clamp. Supports are only needed on the hook curve.', tags: ['headphones', 'clamp'] },
  { id: 'm12', name: 'Calibration Cone Set', author: 'Print Doctor', category: 'Printer Parts', kind: 'cone', color: '#D4604F', likes: 3880, downloads: 29640, material: 'PLA', printMin: 33, weightG: 9, supports: false, plate: '1 plate · 60×60 mm', layerHeight: '0.16 mm', layers: 100, updated: '2 months ago', description: 'Overhang and retraction cones to dial in a new filament in under an hour.', tags: ['calibration', 'test'] },
  { id: 'm13', name: 'Bearing Ring Spinner', author: 'Gearhead Labs', category: 'Toys & Games', kind: 'ring', color: '#6C9BD2', likes: 7002, downloads: 38760, material: 'PLA', printMin: 77, weightG: 29, supports: false, plate: '1 plate · 90×90 mm', layerHeight: '0.20 mm', layers: 80, updated: '3 weeks ago', description: 'Uses a standard 608 bearing. Heavy ring gives long, smooth spins.', tags: ['fidget', 'bearing'] },
  { id: 'm14', name: 'Pegboard Tool Holders', author: 'Shop Class', category: 'Tools', kind: 'box', color: '#D9A441', likes: 4400, downloads: 23800, material: 'PETG', printMin: 112, weightG: 52, supports: false, plate: '1 plate · 200×100 mm', layerHeight: '0.20 mm', layers: 135, updated: '12 days ago', description: 'Snap-in holders for screwdrivers, pliers and hex keys. Fits 25 mm pegboard grids.', tags: ['pegboard', 'workshop'], local: true },
  { id: 'm15', name: 'Desk Lighthouse Lamp Shade', author: 'Harbor & Co', category: 'Art', kind: 'cone', color: '#E8E4DF', likes: 3105, downloads: 11250, material: 'PLA Basic (white)', printMin: 160, weightG: 60, supports: false, plate: '1 plate · 120×120 mm', layerHeight: '0.16 mm', layers: 400, updated: 'Yesterday', description: 'Translucent shade that diffuses an LED strip. Print slowly with a white filament for the best glow.', tags: ['lamp', 'light'] },
  { id: 'm16', name: 'Ship in a Bottle Keychain', author: 'Pixel Pine', category: 'Gadgets', kind: 'boat', color: '#6BAF7B', likes: 1450, downloads: 6320, material: 'PLA', printMin: 29, weightG: 8, supports: true, plate: '1 plate · 50×30 mm', layerHeight: '0.12 mm', layers: 190, updated: '4 days ago', description: 'A mini boat on a keyring loop. A quick filler to use up the end of a plate.', tags: ['keychain', 'mini'] },
]

export interface Collection { id: string; name: string; description: string; modelIds: string[] }
export const collections: Collection[] = [
  { id: 'c1', name: 'Desk setup', description: 'Tidy the workspace.', modelIds: ['m1', 'm7', 'm11', 'm15'] },
  { id: 'c2', name: 'Workshop & storage', description: 'Bins, holders and organizers.', modelIds: ['m8', 'm14', 'm1'] },
  { id: 'c3', name: 'Print-in-place fun', description: 'No assembly required.', modelIds: ['m3', 'm13', 'm6', 'm16'] },
  { id: 'c4', name: 'Printer upgrades', description: 'Parts and calibration for the X2D.', modelIds: ['m5', 'm12'] },
]

export const modelById = (id: string) => models.find((m) => m.id === id)

export function fmtTime(min: number) {
  const h = Math.floor(min / 60), m = Math.round(min % 60)
  return h ? `${h}h ${m.toString().padStart(2, '0')}m` : `${m}m`
}
export function fmtCount(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n)
}
