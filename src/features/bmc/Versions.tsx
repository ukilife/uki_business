import { useState } from 'react'
import { Eye, EyeOff, RotateCcw, Save, Trash2 } from 'lucide-react'
import { ConfirmButton, Empty, Feedback, Field, SelectField } from '@/components/ui'
import { BLOCKS, STATUSES } from '@/content/bmc'
import { compareNotes, contentOf, hasContent } from '@/lib/bmc'
import { formatDate, newId } from '@/lib/utils'
import { updateBmc, useStore } from '@/store/store'
import type { BmcVersion, NoteStatus } from '@/types'
import { BlockTitle, CanvasGrid, NotesView } from './CanvasGrid'

const when = (iso: string) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? 'Unknown date' : `${formatDate(iso)}, ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` }
const statusName = (s: NoteStatus) => STATUSES.find((x) => x.id === s)!.name.toLowerCase()

const Compare = ({ versions }: { versions: BmcVersion[] }) => {
  const current = useStore((s) => s.bmc.notes)
  const [from, setFrom] = useState(versions[0].id)
  const [to, setTo] = useState('now')
  const notesOf = (id: string) => (id === 'now' ? current : versions.find((v) => v.id === id)?.content.notes ?? [])
  const options = [...versions.map((v) => ({ value: v.id, label: v.name })), { value: 'now', label: 'Current canvas' }]
  const valid = (id: string) => (options.some((o) => o.value === id) ? id : 'now')
  const rows = BLOCKS.map((b) => ({ b, ...compareNotes(notesOf(valid(from)), notesOf(valid(to)), b.id) })).filter((r) => r.added.length || r.removed.length || r.restated.length)
  return (
    <section aria-labelledby="cmp-title" className="space-y-4">
      <h3 id="cmp-title" className="text-lg font-semibold">Compare two versions</h3>
      <div className="grid max-w-2xl gap-4 sm:grid-cols-2"><SelectField label="Before" value={valid(from)} options={options} onChange={setFrom} /><SelectField label="After" value={valid(to)} options={options} onChange={setTo} /></div>
      {!rows.length && <p role="status" className="text-mist-600">These two have the same canvas notes.</p>}
      <ul className="divide-y divide-mist-200 border-mist-200 empty:hidden">
        {rows.map((r) => (
          <li key={r.b.id} className="grid gap-x-6 gap-y-2 py-4 md:grid-cols-[14rem_1fr]">
            <BlockTitle block={r.b} />
            <ul className="space-y-1.5 text-sm leading-relaxed [overflow-wrap:anywhere]">
              {r.added.map((n) => <li key={n.id}><strong className="font-semibold text-good-600">Added:</strong> {n.text}</li>)}
              {r.removed.map((n) => <li key={n.id}><strong className="font-semibold text-bad-600">Removed:</strong> <span className="line-through">{n.text}</span></li>)}
              {r.restated.map((n, i) => <li key={i}><strong className="font-semibold text-orange-700">Relabelled:</strong> {n.text} (from {statusName(n.from)} to {statusName(n.to)})</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

export const Versions = () => {
  const bmc = useStore((s) => s.bmc)
  const [name, setName] = useState('')
  const [reason, setReason] = useState('')
  const [view, setView] = useState('')
  const [message, setMessage] = useState('')
  const next = `Version ${bmc.versions.length + 1}`
  const make = (label: string, why: string): BmcVersion => ({ id: newId(), name: label, reason: why, savedAt: new Date().toISOString(), content: contentOf(bmc) })
  const last = bmc.versions.at(-1)
  const unchanged = Boolean(last && JSON.stringify(last.content) === JSON.stringify(contentOf(bmc)))

  const save = () => {
    updateBmc((b) => ({ versions: [...b.versions, make(name.trim() || next, reason.trim())] }))
    setMessage(`Saved “${name.trim() || next}”.`)
    setName('')
    setReason('')
  }
  const restore = (v: BmcVersion) => {
    const saved = bmc.versions.some((x) => JSON.stringify(x.content) === JSON.stringify(contentOf(bmc)))
    updateBmc((b) => ({ ...contentOf(v.content), versions: saved ? b.versions : [...b.versions, make(`Before restoring ${v.name}`, 'Saved automatically.')] }))
    setMessage(`Restored “${v.name}”.${saved ? '' : ' Your previous work was saved as a version first.'}`)
  }

  return (
    <div className="space-y-10">
      <section aria-labelledby="save-title" className="panel space-y-4 p-4 sm:p-6">
        <div><h3 id="save-title" className="text-lg font-semibold">Save your business model as it is now</h3><p className="mt-1 max-w-2xl text-sm leading-relaxed text-mist-600">A version keeps your canvas, lesson answers and calculator numbers. Save one before each big change and after each round of customer interviews.</p></div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Version name" value={name} onChange={setName} placeholder={next} />
          <Field label="What changed, and why?" value={reason} onChange={setReason} placeholder="Owners said they would pay monthly, not per booking" />
        </div>
        <button type="button" className="btn btn-primary" disabled={!hasContent(bmc) || unchanged} onClick={save}><Save className="size-4" /> Save version</button>
        {unchanged && <p className="text-sm text-mist-600">Nothing has changed since “{last!.name}”.</p>}
        {message && <Feedback key={message} tone="good">{message}</Feedback>}
      </section>

      {!bmc.versions.length ? <Empty title="No versions yet">Save your first version, even if it is mostly guesses. You will want to look back at it.</Empty> : (
        <>
          <section aria-labelledby="hist-title">
            <h3 id="hist-title" className="text-lg font-semibold">History</h3>
            <ol className="mt-3 divide-y divide-mist-200 border-y border-mist-200">
              {[...bmc.versions].reverse().map((v) => (
                <li key={v.id} className="py-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <div className="min-w-0 flex-1 basis-64 [overflow-wrap:anywhere]"><p className="font-semibold">{v.name}</p><p className="text-sm text-mist-600">{when(v.savedAt)}. {v.content.notes.length} notes, {v.content.notes.filter((n) => n.status === 'supported').length} supported.</p>{v.reason && <p className="mt-1 text-sm leading-relaxed">{v.reason}</p>}</div>
                    <button type="button" className="btn btn-ghost" aria-expanded={view === v.id} onClick={() => setView(view === v.id ? '' : v.id)}>{view === v.id ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {view === v.id ? 'Hide' : 'View'}</button>
                    <ConfirmButton title={`Restore “${v.name}”?`} message="Your canvas, answers and numbers will change back to this version. Your current work is saved as a version first." confirmLabel="Restore" onConfirm={() => restore(v)}><RotateCcw className="size-4" /> Restore</ConfirmButton>
                    <ConfirmButton className="btn-icon text-bad-600" ariaLabel={`Delete version ${v.name}`} title={`Delete “${v.name}”?`} message="This version is removed from this browser. It cannot be undone. Your current canvas is not affected." confirmLabel="Delete" onConfirm={() => updateBmc((b) => ({ versions: b.versions.filter((x) => x.id !== v.id) }))}><Trash2 className="size-4" /></ConfirmButton>
                  </div>
                  {view === v.id && <CanvasGrid className="mt-4 text-sm" render={(b) => <><BlockTitle block={b} /><NotesView notes={v.content.notes} block={b.id} /></>} />}
                </li>
              ))}
            </ol>
          </section>
          <Compare versions={bmc.versions} />
        </>
      )}
    </div>
  )
}
