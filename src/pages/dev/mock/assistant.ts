/** Scripted mock replies for the Assistant. No real model is ever called. */
export interface ToolCall { id: string; name: string; detail: string; status: 'running' | 'done' }
export interface ChatMessage { id: string; role: 'user' | 'assistant'; text: string; attachments?: string[]; tools?: ToolCall[]; streaming?: boolean }
export interface Conversation { id: string; title: string; model: string; project: string | null; updated: string; messages: ChatMessage[] }

export interface Script { match: RegExp; tools: { name: string; detail: string }[]; text: string }

export const scripts: Script[] = [
  {
    match: /print|stl|3mf|bambu|filament|enclosure/i,
    tools: [{ name: 'Search model library', detail: 'query: "enclosure vents"' }, { name: 'Read printer profile', detail: 'Bambu Lab X2D, 0.4 mm nozzle' }],
    text: 'For a ventilated enclosure on the X2D I would use PETG for the panels and keep the top vents at least 3 mm wide.\n\nA reasonable starting plan:\n- 0.20 mm layers, 4 walls\n- Print panels flat to avoid supports\n- Leave a 2 mm tolerance on the door hinge\n\nThis is a scripted answer, so I have not actually sliced anything.',
  },
  {
    match: /code|bug|react|typescript|component|fix/i,
    tools: [{ name: 'Read file', detail: 'src/ui/Scroller.tsx' }, { name: 'Run type check', detail: 'tsc --noEmit' }],
    text: 'The most likely cause is the scroll container missing `overscroll-behavior: contain`, so touch gestures leak to the parent.\n\n```tsx\n<div className="overflow-y-auto overscroll-contain">\n  {children}\n</div>\n```\n\nAfter the change the type check is clean. This reply is scripted for the demo.',
  },
  {
    match: /plan|schedule|today|todo|week/i,
    tools: [{ name: 'Read calendar', detail: 'today (mock)' }],
    text: 'Here is a gentle plan for today:\n- Morning: finish the open pull request\n- Afternoon: print test for the spool holder\n- Evening: rest, maybe some music\n\nWant me to break any of these into smaller steps?',
  },
]
export const fallback: Script = {
  match: /./,
  tools: [{ name: 'Search project notes', detail: 'MakerOS' }],
  text: 'Happy to help with that. I am a simulated assistant for MakerOS, so my replies are scripted, but this is where a real model would answer.\n\nTry asking about **printing**, **code**, or **planning your day** to see different tool activity.',
}

export const assistantModels = [
  { value: 'sonnet', label: 'Sonnet 5.5' },
  { value: 'opus', label: 'Opus 5.5' },
  { value: 'haiku', label: 'Haiku 5.5' },
]

const done = (id: string, name: string, detail: string): ToolCall => ({ id, name, detail, status: 'done' })
export const seedConversations: Conversation[] = [
  {
    id: 'c1', title: 'Ventilated enclosure for the X2D', model: 'sonnet', project: 'Bambu X2D enclosure', updated: 'Today',
    messages: [
      { id: 'm1', role: 'user', text: 'What material should I use for a ventilated enclosure panel?' },
      { id: 'm2', role: 'assistant', text: scripts[0].text, tools: [done('t1', 'Search model library', 'query: "enclosure vents"'), done('t2', 'Read printer profile', 'Bambu Lab X2D')] },
    ],
  },
  {
    id: 'c2', title: 'Touch scrolling bug', model: 'opus', project: 'Yoga 11e touch tweaks', updated: 'Yesterday',
    messages: [
      { id: 'm3', role: 'user', text: 'Why does scrolling feel janky on the Yoga touchscreen?' },
      { id: 'm4', role: 'assistant', text: scripts[1].text, tools: [done('t3', 'Read file', 'src/ui/Scroller.tsx')] },
    ],
  },
  { id: 'c3', title: 'Weekend project ideas', model: 'haiku', project: null, updated: '3 days ago', messages: [
    { id: 'm5', role: 'user', text: 'Give me a plan for the weekend' },
    { id: 'm6', role: 'assistant', text: scripts[2].text, tools: [done('t4', 'Read calendar', 'today (mock)')] },
  ] },
]
