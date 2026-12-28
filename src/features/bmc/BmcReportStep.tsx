import { Check, CircleDashed, Download } from 'lucide-react'
import { Field } from '@/components/ui'
import { BLOCKS } from '@/content/bmc'
import { checkModel, valueStatement } from '@/lib/bmc'
import { buildBmcReport } from '@/reports/bmcReport'
import { downloadReport } from '@/reports/pdf'
import { ReportPreview } from '@/reports/ReportPreview'
import { updateBmc, useStore } from '@/store/store'
import type { Go } from './steps'

export const BmcReportStep = ({ go }: { go: Go }) => {
  const bmc = useStore((s) => s.bmc)
  const report = buildBmcReport(bmc)
  const count = BLOCKS.filter((b) => bmc.notes.some((n) => n.block === b.id)).length
  const fixes = checkModel(bmc).filter((f) => f.level === 'fix').length
  const checks = [
    { ok: count === 9, text: `Notes in all nine blocks (${count} so far)`, to: 'canvas' },
    { ok: Boolean(valueStatement(bmc)), text: 'Value proposition statement complete', to: 'value' },
    { ok: bmc.money.fixed + bmc.money.variable + bmc.money.annual > 0, text: 'Cost calculator filled in', to: 'costs' },
    { ok: fixes === 0, text: fixes ? `Consistency problems to fix: ${fixes}` : 'No consistency problems to fix', to: 'check' },
    { ok: bmc.versions.length > 0, text: 'At least one version saved', to: 'versions' },
  ]
  const blocked = !bmc.studentName.trim() || !bmc.name.trim() || !bmc.notes.length
  return (
    <div className="space-y-6">
      <div className="panel space-y-5 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Student or team name" required value={bmc.studentName} onChange={(studentName) => updateBmc(() => ({ studentName }))} />
          <Field label="Business name" required value={bmc.name} onChange={(name) => updateBmc(() => ({ name }))} />
        </div>
        <ul className="space-y-1">
          {checks.map((c) => (
            <li key={c.to} className="flex items-center gap-3 text-sm">
              {c.ok ? <Check className="size-5 shrink-0 text-good-600" aria-label="Complete" /> : <CircleDashed className="size-5 shrink-0 text-orange-700" aria-label="Incomplete" />}
              <button type="button" className="min-h-9 text-left font-medium underline decoration-mist-300 underline-offset-4 hover:decoration-navy-900" onClick={() => go(c.to)}>{c.text}</button>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary" disabled={blocked} onClick={() => downloadReport(report)}><Download className="size-4" /> Download PDF</button>
        <p className="text-sm text-mist-600">{blocked ? 'Add both names and at least one canvas note to download.' : 'You can download at any time. Unfinished parts are shown as “Not recorded”.'}</p>
      </div>
      <ReportPreview report={report} />
    </div>
  )
}
