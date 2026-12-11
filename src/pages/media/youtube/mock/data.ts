export interface Video { id: string; title: string; channel: string; hue: number; variant: number; views: number; ago: string; duration: number; description: string; category: string }

const ch = ['Bench Notes', 'Filament Friday', 'Pixel Orchard', 'Soldering Sundays', 'Calm Code', 'Tiny Workshop']
const mk = (i: number, title: string, c: number, views: number, ago: string, duration: number, category: string, description: string): Video =>
  ({ id: `v${i}`, title, channel: ch[c], hue: (i * 47) % 360, variant: i, views, ago, duration, category, description })

export const videos: Video[] = [
  mk(1, 'Building a custom desktop shell from scratch', 4, 184000, '2 days ago', 1384, 'Coding', 'A calm walkthrough of designing a kiosk-style shell with React and Vite.'),
  mk(2, 'Tuning PLA retraction: what actually matters', 1, 912000, '3 weeks ago', 842, 'Making', 'Tests across five settings, with print results and honest conclusions.'),
  mk(3, 'The quietest mechanical keyboard I own', 5, 421000, '1 week ago', 611, 'Tech', 'Sound test, teardown and a few small mods.'),
  mk(4, 'Soldering for absolute beginners', 3, 2300000, '1 year ago', 1120, 'Making', 'Iron choice, flux, joints that last, and the usual mistakes.'),
  mk(5, 'Lo-fi beats to slice models to', 2, 5400000, '6 months ago', 3604, 'Music', 'Two hours of mellow instrumentals. Simulated, no audio.'),
  mk(6, 'Refurbishing an old ThinkPad Yoga for kiosk use', 0, 267000, '5 days ago', 1530, 'Tech', 'New SSD, fresh Linux, and touch calibration tips.'),
  mk(7, 'Why your first layer fails (and the fix)', 1, 1500000, '2 months ago', 524, 'Making', 'Bed levelling, temperature and cleanliness explained.'),
  mk(8, 'Tailwind design tokens in 10 minutes', 4, 98000, '4 days ago', 612, 'Coding', 'Centralise colour and spacing so a theme change is one edit.'),
  mk(9, 'Enclosure build log: part 3', 5, 73000, '1 day ago', 1795, 'Making', 'Panels, hinges and cable management for a printer enclosure.'),
  mk(10, 'Ambient workshop sounds, 1 hour', 2, 640000, '8 months ago', 3600, 'Music', 'Fans, rain and soft synths. Simulated, no audio.'),
  mk(11, 'Pixel art crab animation tutorial', 2, 156000, '3 weeks ago', 705, 'Art', 'Frame-by-frame idle, walk and wave cycles for a mascot.'),
  mk(12, 'CSS tricks for old laptops', 4, 211000, '2 weeks ago', 489, 'Coding', 'Fewer layers, cheaper animations, smoother scrolling.'),
]
export const categories = ['All', 'Coding', 'Making', 'Tech', 'Music', 'Art']
export const videoById = (id: string) => videos.find((v) => v.id === id)

export const comments = [
  { id: 'c1', user: 'maker_mia', ago: '2 days ago', text: 'This is exactly the explanation I needed, thank you!', likes: 214 },
  { id: 'c2', user: 'kernelpanic', ago: '1 day ago', text: 'The section around the middle changed how I think about it.', likes: 87 },
  { id: 'c3', user: 'slowfilament', ago: '14 hours ago', text: 'Would love a follow-up with the touchscreen tweaks.', likes: 31 },
]

/** history seeded from localStorage-free mock; Watch page adds ids at runtime */
export const seedHistory = ['v6', 'v2', 'v8', 'v4']
