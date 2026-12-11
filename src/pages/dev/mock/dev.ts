/** Mock fixtures for the Development workspace. Nothing here talks to a real service. */
export type SessionStatus = 'running' | 'waiting' | 'done'
export type TermKind = 'prompt' | 'out' | 'tool' | 'ok' | 'warn' | 'ask'
export interface TermLine { kind: TermKind; text: string }
export interface Session {
  id: string
  title: string
  project: string
  branch: string
  status: SessionStatus
  started: string
  model: string
  summary: string
  term: TermLine[]
}

export const sessions: Session[] = [
  {
    id: 's1', title: 'Build Assistant page', project: 'MakerOS', branch: 't4-ai-dev', status: 'running', started: '12 min ago', model: 'Sonnet 5.5',
    summary: 'Creating the conversation UI with scripted replies.',
    term: [
      { kind: 'prompt', text: '> Build the Assistant page with streaming-style replies' },
      { kind: 'out', text: 'I will start by reading the shared UI contract.' },
      { kind: 'tool', text: 'Read docs/COMPONENTS.md' },
      { kind: 'tool', text: 'Read src/ui/SplitPane.tsx' },
      { kind: 'ok', text: 'Created src/pages/dev/assistant/store.ts' },
      { kind: 'ok', text: 'Created src/pages/dev/assistant/Page.tsx' },
      { kind: 'tool', text: 'Bash npx tsc --noEmit' },
      { kind: 'out', text: 'Type check passed. Wiring up the model selector next...' },
    ],
  },
  {
    id: 's2', title: 'Fix touch scrolling on Yoga', project: 'Yoga 11e touch tweaks', branch: 'fix/touch-scroll', status: 'waiting', started: '48 min ago', model: 'Opus 5.5',
    summary: 'Waiting for permission to install a dev dependency.',
    term: [
      { kind: 'prompt', text: '> Momentum scrolling feels broken in the kiosk build' },
      { kind: 'tool', text: 'Grep overscroll-behavior src/' },
      { kind: 'out', text: 'Found 3 containers missing overscroll containment.' },
      { kind: 'ok', text: 'Edited src/ui/Scroller.tsx (+4 -1)' },
      { kind: 'warn', text: 'Touch event polyfill would help on the older WebKit build.' },
      { kind: 'ask', text: 'Allow Claude to run `npm install pointer-events-polyfill`?' },
    ],
  },
  {
    id: 's3', title: 'Add print queue state', project: 'Bambu X2D enclosure', branch: 'main', status: 'done', started: 'Yesterday', model: 'Sonnet 5.5',
    summary: 'Queue reducer and tests merged.',
    term: [
      { kind: 'prompt', text: '> Add a local queue to the printer lab' },
      { kind: 'tool', text: 'Edit src/pages/maker/printer/queue.ts' },
      { kind: 'tool', text: 'Bash npm test' },
      { kind: 'ok', text: '14 passed, 0 failed' },
      { kind: 'ok', text: 'Committed: Add simulated print queue' },
    ],
  },
  {
    id: 's4', title: 'Refactor theme tokens', project: 'MakerOS', branch: 'chore/tokens', status: 'done', started: '2 days ago', model: 'Haiku 5.5',
    summary: 'Moved hard-coded colours into CSS variables.',
    term: [
      { kind: 'prompt', text: '> Replace hard-coded hex with tokens' },
      { kind: 'tool', text: 'Grep #[0-9A-Fa-f]{6} src/' },
      { kind: 'ok', text: 'Replaced 18 occurrences across 9 files' },
      { kind: 'ok', text: 'vite build succeeded in 3.1s' },
    ],
  },
]

export interface TreeNode { name: string; dir?: boolean; mark?: 'M' | 'A'; children?: TreeNode[] }
const makeros: TreeNode[] = [
  { name: 'docs', dir: true, children: [{ name: 'COMPONENTS.md' }, { name: 'TOKENS.md' }, { name: 'REQUESTS.md', mark: 'M' }] },
  { name: 'src', dir: true, children: [
    { name: 'pages', dir: true, children: [
      { name: 'dev', dir: true, children: [
        { name: 'assistant', dir: true, children: [{ name: 'Page.tsx', mark: 'A' }, { name: 'store.ts', mark: 'A' }, { name: 'routes.ts' }] },
        { name: 'development', dir: true, children: [{ name: 'Page.tsx', mark: 'M' }, { name: 'routes.ts' }] },
      ] },
      { name: 'home', dir: true, children: [{ name: 'Page.tsx' }] },
    ] },
    { name: 'ui', dir: true, children: [{ name: 'Button.tsx' }, { name: 'Card.tsx' }, { name: 'SplitPane.tsx' }] },
    { name: 'App.tsx' },
  ] },
  { name: 'package.json' },
  { name: 'vite.config.ts' },
]
const generic = (name: string): TreeNode[] => [
  { name: 'README.md' },
  { name: 'src', dir: true, children: [{ name: 'index.ts', mark: 'M' }, { name: `${name.split(' ')[0].toLowerCase()}.ts` }] },
  { name: 'package.json' },
]
export const treeFor = (project: string): TreeNode[] => (project === 'MakerOS' ? makeros : generic(project))

export const recentProjects = [
  { id: 'p1', name: 'MakerOS', path: '~/Documents/Personal/makeros', opened: '2 hours ago' },
  { id: 'p3', name: 'Yoga 11e touch tweaks', path: '~/Projects/yoga-touch', opened: '3 days ago' },
  { id: 'p2', name: 'Bambu X2D enclosure', path: '~/Projects/x2d-enclosure', opened: 'Yesterday' },
]

export const activityStats = [
  { label: 'Sessions today', value: '3' },
  { label: 'Files changed', value: '27' },
  { label: 'Commits', value: '5' },
  { label: 'Lines', value: '+812 / -141' },
]
export const activityFeed = [
  { id: 'a1', text: 'Committed "Add simulated print queue"', when: 'Yesterday, 18:20' },
  { id: 'a2', text: 'Edited src/ui/Scroller.tsx', when: '48 min ago' },
  { id: 'a3', text: 'Created assistant/store.ts', when: '9 min ago' },
]

export const claudeModels = [
  { value: 'sonnet', label: 'Sonnet 5.5' },
  { value: 'opus', label: 'Opus 5.5' },
  { value: 'haiku', label: 'Haiku 5.5' },
]
