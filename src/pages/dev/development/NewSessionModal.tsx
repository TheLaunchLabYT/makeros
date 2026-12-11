import { useState } from 'react'
import { Button, Input, Modal, Select, SimulatedTag, TextArea } from '@/ui'
import { useNotify } from '@/store/notify'
import { claudeModels, recentProjects } from '../mock/dev'

export function NewSessionModal({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (title: string, project: string) => void }) {
  const notify = useNotify((s) => s.push)
  const [project, setProject] = useState(recentProjects[0].name)
  const [model, setModel] = useState('sonnet')
  const [prompt, setPrompt] = useState('')
  const [branch, setBranch] = useState('')
  const submit = () => {
    const title = prompt.trim().slice(0, 40) || 'Untitled session'
    onCreate(title, project)
    notify({ title: 'Session started (simulated)', body: 'No real Claude Code process was launched.' })
    setPrompt(''); setBranch(''); onClose()
  }
  return (
    <Modal open={open} onClose={onClose} title="New Claude Code session" width="md">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-text-2"><SimulatedTag /> Starts a mock session only.</div>
        <label className="block space-y-1.5 text-sm"><span className="text-text-2">Project</span>
          <Select label="Project" className="block" value={project} onChange={setProject} options={recentProjects.map((p) => ({ value: p.name, label: p.name }))} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1.5 text-sm"><span className="text-text-2">Model</span>
            <Select label="Model" className="block" value={model} onChange={setModel} options={claudeModels} />
          </label>
          <label className="block space-y-1.5 text-sm"><span className="text-text-2">Branch (optional)</span>
            <Input value={branch} onChange={(e) => setBranch(e.target.value)} placeholder="main" />
          </label>
        </div>
        <label className="block space-y-1.5 text-sm"><span className="text-text-2">What should Claude work on?</span>
          <TextArea rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe the task..." />
        </label>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={submit}>Start session</Button>
        </div>
      </div>
    </Modal>
  )
}
