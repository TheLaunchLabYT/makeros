import { create } from 'zustand'
import { fallback, scripts, seedConversations, type ChatMessage, type Conversation } from '../mock/assistant'

interface AssistantStore {
  conversations: Conversation[]
  /** id of the conversation currently generating a reply */
  generating: string | null
  newConversation: () => string
  send: (convId: string, text: string, attachments: string[]) => void
  stop: () => void
  setModel: (convId: string, model: string) => void
  setProject: (convId: string, project: string | null) => void
}

let timers: number[] = []
const clearTimers = () => { timers.forEach((t) => window.clearTimeout(t)); timers = [] }
const later = (fn: () => void, ms: number) => { timers.push(window.setTimeout(fn, ms)) }
let seq = 100
const uid = (p: string) => `${p}${++seq}`

export const useAssistant = create<AssistantStore>((set, get) => {
  const patchMsg = (convId: string, msgId: string, fn: (m: ChatMessage) => ChatMessage) =>
    set((s) => ({ conversations: s.conversations.map((c) => (c.id === convId ? { ...c, messages: c.messages.map((m) => (m.id === msgId ? fn(m) : m)) } : c)) }))
  const patchConv = (convId: string, fn: (c: Conversation) => Conversation) =>
    set((s) => ({ conversations: s.conversations.map((c) => (c.id === convId ? fn(c) : c)) }))

  return {
    conversations: seedConversations,
    generating: null,
    newConversation: () => {
      const id = uid('c')
      set((s) => ({ conversations: [{ id, title: 'New conversation', model: 'sonnet', project: null, updated: 'Just now', messages: [] }, ...s.conversations] }))
      return id
    },
    setModel: (convId, model) => patchConv(convId, (c) => ({ ...c, model })),
    setProject: (convId, project) => patchConv(convId, (c) => ({ ...c, project })),
    stop: () => {
      clearTimers()
      const { generating, conversations } = get()
      if (!generating) return
      const conv = conversations.find((c) => c.id === generating)
      const last = conv?.messages[conv.messages.length - 1]
      if (conv && last) patchMsg(conv.id, last.id, (m) => ({ ...m, streaming: false, tools: m.tools?.map((t) => ({ ...t, status: 'done' as const })) }))
      set({ generating: null })
    },
    send: (convId, text, attachments) => {
      if (get().generating) return
      const script = scripts.find((s) => s.match.test(text)) ?? fallback
      const aId = uid('m')
      patchConv(convId, (c) => ({
        ...c,
        title: c.messages.length === 0 ? text.slice(0, 40) : c.title,
        updated: 'Just now',
        messages: [...c.messages, { id: uid('m'), role: 'user', text, attachments }, { id: aId, role: 'assistant', text: '', tools: [], streaming: true }],
      }))
      set({ generating: convId })
      let t = 500
      script.tools.forEach((tool, i) => {
        const tid = `${aId}-t${i}`
        later(() => patchMsg(convId, aId, (m) => ({ ...m, tools: [...(m.tools ?? []), { id: tid, name: tool.name, detail: tool.detail, status: 'running' }] })), t)
        t += 800
        later(() => patchMsg(convId, aId, (m) => ({ ...m, tools: m.tools?.map((x) => (x.id === tid ? { ...x, status: 'done' as const } : x)) })), t)
        t += 150
      })
      const words = script.text.split(/(?<=\s)/)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const step = reduce ? words.length : 3
      for (let i = 0; i < words.length; i += step) {
        const chunk = words.slice(0, i + step).join('')
        t += reduce ? 0 : 60
        later(() => patchMsg(convId, aId, (m) => ({ ...m, text: chunk })), t)
      }
      later(() => { patchMsg(convId, aId, (m) => ({ ...m, streaming: false })); set({ generating: null }) }, t + 50)
    },
  }
})
