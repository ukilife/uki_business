import { Check, CircleDashed, Download } from 'lucide-react'
import { Field } from '@/components/ui'
import { MIN_OBSERVATIONS } from '@/lib/validation'
import { buildIdeaReport } from '@/reports/ideaReport'
import { downloadReport } from '@/reports/pdf'
import { ReportPreview } from '@/reports/ReportPreview'
import { updateLab, useStore } from '@/store/store'
import type { LabStep } from './steps'

export const ReportStep = ({ goTo }: { goTo: (s: LabStep) => void }) => {
  const lab = useStore((s) => s.lab)
  const report = buildIdeaReport(lab)
  const checks: { ok: boolean; text: string; to: LabStep }[] = [
    { ok: Object.values(lab.mindset).every((v) => v.trim()), text: 'Four mindset questions answered', to: 'mindset' },
    { ok: lab.observations.length >= MIN_OBSERVATIONS, text: `At least ${MIN_OBSERVATIONS} problems recorded (${lab.observations.length} so far)`, to: 'problems' },
    { ok: Object.values(lab.aiNotes).some((n) => n.note.trim()), text: 'At least one AI opportunity explored', to: 'ai' },
    { ok: lab.ideas.length > 0, text: 'At least one idea saved', to: 'ideas' },
    { ok: Boolean(lab.strength.stronger.trim()), text: 'Stronger version of an idea written', to: 'beyond' },
  ]
  const empty = !lab.observations.length && !lab.ideas.length
  return (
    <div className="space-y-6">
      <div className="panel space-y-5 p-4 sm:p-6">
        <Field className="max-w-md" label="Student or team name" required value={lab.studentName} onChange={(studentName) => updateLab(() => ({ studentName }))} />
        <ul className="space-y-2">
          {checks.map((c) => (
            <li key={c.text} className="flex items-center gap-3 text-sm">
              {c.ok ? <Check className="size-5 shrink-0 text-good-600" aria-label="Complete" /> : <CircleDashed className="size-5 shrink-0 text-orange-700" aria-label="Incomplete" />}
              <button type="button" className="min-h-9 text-left font-medium underline decoration-mist-300 underline-offset-4 hover:decoration-navy-900" onClick={() => goTo(c.to)}>{c.text}</button>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary" disabled={!lab.studentName.trim() || empty} onClick={() => downloadReport(report)}><Download className="size-4" /> Download PDF</button>
        <p className="text-sm text-mist-600">{!lab.studentName.trim() || empty ? 'Add your name and at least one problem or idea to download.' : checks.some((c) => !c.ok) ? 'You can download now. Unfinished parts will show as “Not recorded”.' : 'Everything is complete.'}</p>
      </div>
      <ReportPreview report={report} />
    </div>
  )
}
