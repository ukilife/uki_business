import { useRef, useState } from 'react'
import { Download, Trash2, Upload } from 'lucide-react'
import { ConfirmButton, Dialog, Feedback } from '@/components/ui'
import { buildExport, mergeImport, parseImport, replaceImport, type TransferFile } from '@/lib/transfer'
import { downloadBlob, formatDate, today } from '@/lib/utils'
import { emptyState } from '@/store/defaults'
import { getState, setState, useStore } from '@/store/store'

/** Export, import and clear. Everything stays on this device. */
export const DataControls = () => {
  const input = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<TransferFile | null>(null)
  const [message, setMessage] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null)
  const mocks = useStore((s) => s.mockInterviews.length)
  const reals = useStore((s) => s.real.interviews.length)
  const problems = useStore((s) => s.lab.observations.length)
  const ideas = useStore((s) => s.lab.ideas.length)

  const notes = useStore((s) => s.bmc.notes.length)
  const versions = useStore((s) => s.bmc.versions.length)

  const exportJson = () => {
    downloadBlob(new Blob([JSON.stringify(buildExport(getState()), null, 2)], { type: 'application/json' }), `uki-interview-records-${today()}.json`)
    setMessage({ tone: 'good', text: `Exported ${mocks} mock and ${reals} real interviews, ${problems} observed problems, ${ideas} ideas and a business model with ${notes} notes and ${versions} versions.` })
  }

  const read = async (file: File | undefined) => {
    if (!file) return
    try {
      setPending(parseImport(await file.text()))
      setMessage(null)
    } catch (e) {
      setMessage({ tone: 'bad', text: e instanceof Error ? e.message : 'This file could not be read.' })
    }
  }

  const finish = (mode: 'merge' | 'replace') => {
    if (!pending) return
    setState((s) => (mode === 'merge' ? mergeImport(s, pending) : replaceImport(pending)))
    setMessage({ tone: 'good', text: `Imported ${pending.mockInterviews.length} mock and ${pending.realValidation.interviews.length} real interviews${pending.ideaLab ? `, ${pending.ideaLab.observations.length} observed problems and ${pending.ideaLab.ideas.length} ideas` : ''}${pending.businessModel ? `, and a business model with ${pending.businessModel.notes.length} notes` : ''}.` })
    setPending(null)
  }

  return (
    <section aria-labelledby="data-title" className="panel p-5 sm:p-6">
      <h2 id="data-title" className="text-lg font-semibold">Your saved records</h2>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-mist-600">
        {mocks} mock interviews, {reals} real interviews, {problems} observed problems, {ideas} ideas and {notes} business model notes are saved in this browser. Export a file to move them to another device or combine your team’s interviews.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="btn btn-outline" onClick={exportJson}><Download className="size-4" /> Export JSON</button>
        <button type="button" className="btn btn-outline" onClick={() => input.current?.click()}><Upload className="size-4" /> Import JSON</button>
        <input
          ref={input}
          type="file"
          accept="application/json,.json"
          className="hidden"
          aria-label="Choose a JSON file to import"
          onChange={(e) => {
            void read(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        <ConfirmButton
          className="btn btn-ghost text-bad-600"
          title="Clear all saved data?"
          message="This deletes every answer, idea, business model, mock interview and real interview saved in this browser. It cannot be undone. Export a JSON file first if you may need them."
          confirmLabel="Clear everything"
          onConfirm={() => {
            setState((s) => ({ ...emptyState(), view: s.view }))
            setMessage({ tone: 'good', text: 'All saved data was cleared.' })
          }}
        >
          <Trash2 className="size-4" /> Clear all data
        </ConfirmButton>
      </div>
      {message && <div className="mt-4"><Feedback tone={message.tone}>{message.text}</Feedback></div>}
      {pending && (
        <Dialog
          title="How should we import this file?"
          onClose={() => setPending(null)}
          actions={
            <>
              <button type="button" className="btn btn-outline" onClick={() => setPending(null)}>Cancel</button>
              <button type="button" className="btn btn-danger" onClick={() => finish('replace')}>Replace my records</button>
              <button type="button" className="btn btn-primary" onClick={() => finish('merge')}>Combine with mine</button>
            </>
          }
        >
          The file{pending.exportedAt && ` from ${formatDate(pending.exportedAt)}`} contains {pending.mockInterviews.length} mock and {pending.realValidation.interviews.length} real
          interviews{pending.ideaLab && `, ${pending.ideaLab.observations.length} observed problems and ${pending.ideaLab.ideas.length} ideas`}{pending.businessModel && `, and a business model with ${pending.businessModel.notes.length} notes`}. Combining keeps your records and adds the new ones. If the same record is in both, the imported copy is used. If you both have a business model, the imported one is added as a version. Replacing deletes your current records.
        </Dialog>
      )}
    </section>
  )
}
