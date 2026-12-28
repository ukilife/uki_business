import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, CircleDashed, Download } from 'lucide-react'
import { DataControls } from '@/components/DataControls'
import { Empty, Feedback, KindBadge, PageHeader } from '@/components/ui'
import { cx, formatDate } from '@/lib/utils'
import { conclusionErrors, planErrors } from '@/lib/validation'
import { buildBmcReport } from '@/reports/bmcReport'
import { buildIdeaReport } from '@/reports/ideaReport'
import { buildMockReport } from '@/reports/mockReport'
import { downloadReport } from '@/reports/pdf'
import { buildRealReport } from '@/reports/realReport'
import { ReportPreview } from '@/reports/ReportPreview'
import { useStore } from '@/store/store'

const RealPanel = () => {
  const real = useStore((s) => s.real)
  const plan = Object.values(planErrors(real))
  const rest = Object.values(conclusionErrors(real))
  const untested = real.hypotheses.filter((h) => h.statement.trim() && !h.evidence.trim() && !h.supporting.trim() && !h.contradictory.trim()).length
  const checks = [
    { ok: !plan.length, text: 'Research plan', missing: plan, to: 'plan' },
    { ok: real.interviews.length >= 5, text: `At least 5 real interviews (${real.interviews.length} recorded)`, missing: [], to: 'interviews' },
    { ok: !untested && real.hypotheses.length > 0, text: 'Evidence noted for every hypothesis', missing: untested ? [`${untested} without evidence`] : [], to: 'analysis' },
    { ok: !rest.length, text: 'Decision and next steps', missing: rest, to: 'decision' },
  ]
  const blocked = plan.length > 0 || rest.length > 0
  const report = buildRealReport(real)
  return (
    <div className="space-y-6">
      <div className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2 className="text-lg font-semibold">Ready to submit?</h2>
          <button type="button" className="btn btn-primary" disabled={blocked} onClick={() => downloadReport(report)}><Download className="size-4" /> Download PDF</button>
        </div>
        <ul className="mt-4 space-y-3">
          {checks.map((c) => (
            <li key={c.text} className="flex gap-3">
              {c.ok ? <Check className="mt-0.5 size-5 shrink-0 text-good-600" aria-label="Complete" /> : <CircleDashed className="mt-0.5 size-5 shrink-0 text-orange-700" aria-label="Incomplete" />}
              <div className="text-sm leading-relaxed">
                <Link to={`/validation?tab=${c.to}`} className="font-medium underline decoration-mist-300 underline-offset-4 hover:decoration-navy-900">{c.text}</Link>
                {!c.ok && c.missing.length > 0 && <p className="text-mist-600">{c.missing.join(' ')}</p>}
              </div>
            </li>
          ))}
        </ul>
        {blocked && <p className="mt-4 text-sm text-mist-600">The download becomes available when the plan, at least one interview and the decision are complete.</p>}
        {!blocked && real.interviews.length < 5 && <div className="mt-4"><Feedback tone="info">You can download this as a draft. The assignment asks for at least 5 to 10 real interviews.</Feedback></div>}
      </div>
      <ReportPreview report={report} />
    </div>
  )
}

const IdeaPanel = () => {
  const lab = useStore((s) => s.lab)
  if (!lab.observations.length && !lab.ideas.length)
    return (
      <Empty title="No ideas saved yet" action={<Link to="/idea-lab" className="btn btn-primary">Open the idea lab</Link>}>
        Record problems and save ideas in the lab. Your summary will appear here.
      </Empty>
    )
  const report = buildIdeaReport(lab)
  return (
    <div className="space-y-6">
      <div className="panel flex flex-wrap items-center justify-between gap-4 p-5">
        <p className="text-sm text-mist-600">{lab.studentName.trim() ? `Prepared by ${lab.studentName}.` : 'Add your name in the idea lab before you download.'}</p>
        <button type="button" className="btn btn-primary" disabled={!lab.studentName.trim()} onClick={() => downloadReport(report)}><Download className="size-4" /> Download PDF</button>
      </div>
      <ReportPreview report={report} />
    </div>
  )
}

const ModelPanel = () => {
  const bmc = useStore((s) => s.bmc)
  if (!bmc.notes.length)
    return (
      <Empty title="No canvas notes yet" action={<Link to="/business-model" className="btn btn-primary">Open the business model lab</Link>}>
        Add notes to your Business Model Canvas. Your report will appear here.
      </Empty>
    )
  const ready = Boolean(bmc.studentName.trim() && bmc.name.trim())
  const report = buildBmcReport(bmc)
  return (
    <div className="space-y-6">
      <div className="panel flex flex-wrap items-center justify-between gap-4 p-5">
        <p className="text-sm text-mist-600">{ready ? `Prepared by ${bmc.studentName}.` : 'Add your name and a business name in the business model lab before you download.'}</p>
        <button type="button" className="btn btn-primary" disabled={!ready} onClick={() => downloadReport(report)}><Download className="size-4" /> Download PDF</button>
      </div>
      <ReportPreview report={report} />
    </div>
  )
}

const MockPanel = () => {
  const list = useStore((s) => s.mockInterviews)
  const [id, setId] = useState('')
  const m = list.find((x) => x.id === id) ?? list.at(-1)
  if (!m)
    return (
      <Empty title="No submitted mock interviews" action={<Link to="/playground" className="btn btn-primary">Open the playground</Link>}>
        Complete and submit a mock interview. Its report will appear here.
      </Empty>
    )
  const report = buildMockReport(m)
  return (
    <div className="space-y-6">
      <div className="panel flex flex-wrap items-end gap-4 p-5">
        <label className="min-w-0 flex-1 basis-64 text-sm font-medium">
          Mock interview
          <select className="input mt-1.5" value={m.id} onChange={(e) => setId(e.target.value)}>
            {list.map((x) => <option key={x.id} value={x.id}>{x.setup.ideaName}: {x.session.participant}, {formatDate(x.session.date)}</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-primary" onClick={() => downloadReport(report)}><Download className="size-4" /> Download PDF</button>
      </div>
      <ReportPreview report={report} />
    </div>
  )
}

export const Report = () => {
  const [params, setParams] = useSearchParams()
  const type = (['mock', 'idea', 'model'] as const).find((t) => t === params.get('type')) ?? 'real'
  return (
    <div>
      <PageHeader title="Validation Report">Preview and download your reports. Ideas, practice, business models and real evidence are always kept in separate documents.</PageHeader>
      <div role="group" aria-label="Report type" className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {([['real', 'Real customer validation report', 'For your assignment submission.'], ['mock', 'Mock customer interview report', 'A record of your practice.'], ['idea', 'Idea lab report', 'Observed problems and early ideas.'], ['model', 'Business model report', 'Your canvas, numbers and versions.']] as const).map(([id, title, text]) => (
          <button key={id} type="button" aria-pressed={type === id} onClick={() => setParams({ type: id }, { replace: true })} className={cx('rounded-xl border-2 p-4 text-left', type === id ? 'border-orange-500 bg-orange-50' : 'border-mist-300 bg-white hover:border-navy-500')}>
            <KindBadge kind={id} />
            <span className="mt-3 block font-semibold">{title}</span>
            <span className="block text-sm text-mist-600">{text}</span>
          </button>
        ))}
      </div>
      {type === 'real' ? <RealPanel /> : type === 'mock' ? <MockPanel /> : type === 'model' ? <ModelPanel /> : <IdeaPanel />}
      <div className="mt-10"><DataControls /></div>
    </div>
  )
}
