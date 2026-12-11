import { useState, type ReactNode } from 'react'
import { Download, Plus, Printer, Trash2 } from 'lucide-react'
import {
  Avatar, Badge, Button, Card, EmptyState, IconButton, Input, Menu, Modal, Page, ProgressBar, Scroller,
  Select, SimulatedTag, Slider, SplitPane, Tabs, TextArea, Toggle, Tooltip,
} from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { useNotify } from '@/store/notify'
import { useMedia } from '@/store/media'
import { usePrefs } from '@/store/prefs'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 border-b border-border pb-2 text-xs uppercase tracking-wider text-text-2">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  )
}

const swatches = ['bg', 'sidebar', 'surface-2', 'surface-3', 'border', 'text', 'text-2', 'accent', 'success', 'warning', 'danger', 'info']

/** /__kit: live preview of every ui/ component and token. */
export default function KitPreview() {
  const [toggle, setToggle] = useState(true)
  const [slider, setSlider] = useState(40)
  const [tab, setTab] = useState('all')
  const [sel, setSel] = useState('a')
  const [modal, setModal] = useState(false)
  const push = useNotify((s) => s.push)
  const { setTrack, track } = useMedia()
  const accent = usePrefs((s) => s.accent)
  const setPrefs = usePrefs((s) => s.set)

  return (
    <Page title="UI kit" subtitle="Every shared component and token. Pages use only these." actions={<SimulatedTag />}>
      <Section title="Colour tokens">
        {swatches.map((c) => (
          <div key={c} className="w-24">
            <div className="h-12 rounded-md border border-border" style={{ background: `var(--${c})` }} />
            <div className="mt-1 text-xs text-text-2">{c}</div>
          </div>
        ))}
        <label className="flex items-center gap-2 text-sm text-text-2">Accent (live)
          <input type="color" value={accent} onChange={(e) => setPrefs({ accent: e.target.value })} aria-label="Accent colour" />
        </label>
      </Section>

      <Section title="Type">
        <div>
          <div className="font-serif text-3xl">Good evening, Adam</div>
          <div className="font-serif text-xl">Serif page title (400/500)</div>
          <div className="text-base">Base UI text 14px</div>
          <div className="text-sm text-text-2">Secondary 13px</div>
          <div className="text-2xs uppercase tracking-wider text-text-2">Section label 11px</div>
        </div>
      </Section>

      <Section title="Button">
        <Button variant="primary" icon={<Plus size={16} />}>Primary</Button>
        <Button>Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger" icon={<Trash2 size={16} />}>Danger</Button>
        <Button variant="primary" loading>Loading</Button>
        <Button disabled>Disabled</Button>
        <Button size="sm">Small</Button>
        <Button size="lg" variant="primary">Large</Button>
      </Section>

      <Section title="IconButton (label required)">
        <IconButton label="Print" icon={<Printer size={18} />} />
        <IconButton label="Download" icon={<Download size={18} />} active />
        <Tooltip label="Tooltip on hover/focus"><IconButton label="With tooltip" icon={<Plus size={18} />} /></Tooltip>
      </Section>

      <Section title="Inputs">
        <div className="w-64"><Input placeholder="Input" /></div>
        <div className="w-64"><Input placeholder="With icon" icon={<Plus size={16} />} /></div>
        <div className="w-64"><TextArea placeholder="TextArea" /></div>
        <Select label="Select" value={sel} onChange={setSel} options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
      </Section>

      <Section title="Toggle / Slider / Progress">
        <Toggle label="Demo toggle" checked={toggle} onChange={setToggle} />
        <div className="w-60"><Slider label="Demo slider" value={slider} onChange={setSlider} /></div>
        <div className="w-60 space-y-2">
          <ProgressBar value={slider} label="Accent" />
          <ProgressBar value={72} tone="success" label="Success" />
          <ProgressBar value={35} tone="warning" label="Warning" />
        </div>
      </Section>

      <Section title="Tabs / Badge / Avatar">
        <Tabs value={tab} onChange={setTab} items={[{ value: 'all', label: 'All' }, { value: 'yours', label: 'Yours' }, { value: 'shared', label: 'Shared' }]} />
        <Badge>Neutral</Badge><Badge tone="accent">Accent</Badge><Badge tone="success">Success</Badge>
        <Badge tone="warning">Warning</Badge><Badge tone="danger">Danger</Badge><Badge tone="info">Info</Badge>
        <Avatar name="Adam M" /><SimulatedTag />
      </Section>

      <Section title="Card">
        <Card className="w-56">Static card</Card>
        <Card interactive className="w-56" onClick={() => push({ title: 'Card clicked' })}>Interactive card</Card>
      </Section>

      <Section title="Menu / Modal / Toast / Media">
        <Menu trigger={({ toggle }) => <Button onClick={toggle}>Open menu</Button>} items={[
          { label: 'Rename', onSelect: () => push({ title: 'Rename' }) },
          { label: 'Delete', danger: true, icon: <Trash2 size={16} />, onSelect: () => push({ title: 'Deleted', tone: 'danger' }) },
        ]} />
        <Button onClick={() => setModal(true)}>Open modal</Button>
        <Button onClick={() => push({ title: 'Print finished', body: 'Benchy completed in 42 min', tone: 'success' })}>Push toast</Button>
        <Button onClick={() => setTrack(track ? null : { id: 't1', title: 'Demo Track', artist: 'Kit Artist', duration: 200 })}>{track ? 'Clear' : 'Load'} mini-player</Button>
      </Section>

      <Section title="EmptyState / ClawdSlot">
        <Card className="w-80" padding="none"><EmptyState title="Nothing here yet" description="Empty states use serif titles and muted copy." action={<Button size="sm">Action</Button>} /></Card>
        <ClawdSlot state="idle" />
        <span className="text-xs text-text-2">ClawdSlot is an invisible placeholder until T6 ships Clawd.</span>
      </Section>

      <Section title="SplitPane / Scroller">
        <div className="h-48 w-full overflow-hidden rounded-lg border border-border">
          <SplitPane leftWidth={180} left={<Scroller className="p-3 text-sm text-text-2">Left pane</Scroller>} right={<div className="p-3 pl-12 text-sm text-text-2">Right pane</div>} />
        </div>
      </Section>

      <Modal open={modal} onClose={() => setModal(false)} title="Modal" width="sm">
        <p className="mb-4 text-sm text-text-2">Esc or the backdrop closes it.</p>
        <div className="flex justify-end gap-2"><Button onClick={() => setModal(false)}>Cancel</Button><Button variant="primary" onClick={() => setModal(false)}>OK</Button></div>
      </Modal>
    </Page>
  )
}
