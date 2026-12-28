import { CircleHelp, ThumbsDown, ThumbsUp } from 'lucide-react'
import { BarList, Stat } from '@/components/charts'
import { Chips, Empty, Field, ListEditor } from '@/components/ui'
import { analyse } from '@/lib/analysis'
import { cx, rupees } from '@/lib/utils'
import { STATUS } from '@/reports/realReport'
import { updateReal, useStore } from '@/store/store'
import type { Hypothesis, HypothesisStatus, RealConclusion } from '@/types'

const STATUS_STYLE = {
  supported: { icon: ThumbsUp, style: 'bg-good-50 text-good-600' },
  challenged: { icon: ThumbsDown, style: 'bg-bad-50 text-bad-600' },
  insufficient: { icon: CircleHelp, style: 'bg-mist-100 text-mist-600' },
}

const HypothesisRow = ({ h, index }: { h: Hypothesis; index: number }) => {
  const set = (p: Partial<Hypothesis>) => updateReal((r) => ({ hypotheses: r.hypotheses.map((x) => (x.id === h.id ? { ...x, ...p } : x)) }))
  const { icon: Icon, style } = STATUS_STYLE[h.status]
  return (
    <li className={cx(h.status === 'insufficient' ? 'guess' : 'proven', 'p-4 sm:p-5')}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="min-w-0 flex-1 basis-64 font-semibold leading-snug [overflow-wrap:anywhere]">{index + 1}. {h.statement}</p>
        <span className={cx('inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium', style)}><Icon className="size-3.5" aria-hidden /> {STATUS[h.status]}</span>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field className="sm:col-span-2" label="Evidence collected" rows={2} value={h.evidence} onChange={(evidence) => set({ evidence })} placeholder="Six of eight owners described a missed order in the last month" />
        <Field label="Supporting observations" rows={2} value={h.supporting} onChange={(supporting) => set({ supporting })} />
        <Field label="Contradictory observations" rows={2} value={h.contradictory} onChange={(contradictory) => set({ contradictory })} />
        <Chips<HypothesisStatus> label="Status" options={(Object.keys(STATUS) as HypothesisStatus[]).map((value) => ({ value, label: STATUS[value] }))} value={h.status} onChange={(status) => set({ status })} hint="Your judgement. The website does not decide this for you." />
        <Field label="Next action" value={h.nextAction} onChange={(nextAction) => set({ nextAction })} />
      </div>
    </li>
  )
}

export const AnalysisTab = ({ goTo }: { goTo: (tab: 'plan' | 'interviews') => void }) => {
  const { interviews, hypotheses, plan, conclusion } = useStore((s) => s.real)
  const a = analyse(interviews)
  const planned = Math.max(1, plan.plannedParticipants)
  const setList = (k: 'themes' | 'findings' | 'insights') => (v: string[]) => updateReal((r) => ({ conclusion: { ...r.conclusion, [k]: v } as RealConclusion }))
  const named = hypotheses.filter((h) => h.statement.trim())

  return (
    <div className="space-y-10">
      {a.total ? (
        <section aria-label="Results" className="space-y-3">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="panel p-4">
              <p className="text-xs text-mist-600 sm:text-sm">Interviews completed</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{a.total} of {plan.plannedParticipants}</p>
              <div role="progressbar" aria-label="Interview progress" aria-valuenow={Math.min(a.total, planned)} aria-valuemax={planned} className="mt-3 h-2 rounded bg-mist-200"><div className="h-full rounded bg-orange-500" style={{ width: `${Math.min(100, (a.total / planned) * 100)}%` }} /></div>
            </div>
            <Stat label="Experience the problem" value={`${a.experiencing} of ${a.total}`} sub={a.partly ? `${a.partly} more said partly` : undefined} />
            <Stat label="Dissatisfied with current solution" value={a.satisfactionKnown ? `${a.dissatisfied} of ${a.satisfactionKnown}` : 'No data'} sub={a.satisfactionKnown ? 'Counts only people who use a solution' : undefined} />
            <Stat label="Average monthly spending" value={a.spending ? rupees(a.spending.average) : 'No data'} sub={a.spending ? `Shared by ${a.spending.count} of ${a.total}` : 'Nobody shared a figure'} />
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            <BarList title="How often it happens (customers)" data={a.frequency} />
            <BarList title="How severe it is (customers)" data={a.severity} />
            <BarList title="Current solutions used (customers)" data={a.solutions} empty="No current solutions recorded." note="One customer can use more than one." />
            <BarList title="Satisfaction today (customers)" data={a.satisfaction} />
          </div>
          <p className="border-l-4 border-orange-500 pl-4 text-sm leading-relaxed">
            Based on {a.total} {a.total === 1 ? 'interview' : 'interviews'}. {a.total < 5 && 'Fewer than five interviews is very early evidence, so keep going before you decide. '}These counts describe the people you spoke to, not the whole market. Hover or focus a bar to see which interviews it came from.
          </p>
        </section>
      ) : (
        <Empty title="Nothing to analyse yet" action={<button type="button" className="btn btn-dark" onClick={() => goTo('interviews')}>Record an interview</button>}>
          Charts appear here once you save your first real customer interview. Mock interviews are never counted.
        </Empty>
      )}

      <section aria-labelledby="hyp-title">
        <h3 id="hyp-title" className="text-lg font-semibold">Hypothesis tracking</h3>
        <p className="mt-1 text-sm text-mist-600">Look for evidence against each hypothesis as carefully as evidence for it.</p>
        {named.length ? (
          <ol className="mt-4 space-y-4">{named.map((h, i) => <HypothesisRow key={h.id} h={h} index={i} />)}</ol>
        ) : (
          <div className="mt-4"><button type="button" className="btn btn-outline" onClick={() => goTo('plan')}>Add hypotheses in the plan</button></div>
        )}
      </section>

      <section aria-labelledby="themes-title">
        <h3 id="themes-title" className="text-lg font-semibold">What you noticed</h3>
        <p className="mt-1 text-sm text-mist-600">Write these yourself after reading all your notes. They go into your report as written.</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-3">
          <ListEditor label="Recurring themes" items={conclusion.themes} onChange={setList('themes')} placeholder="Slips get lost at lunch" />
          <ListEditor label="Key findings" items={conclusion.findings} onChange={setList('findings')} placeholder="Missed orders happen weekly" />
          <ListEditor label="Customer insights" items={conclusion.insights} onChange={setList('insights')} placeholder="Cooks decide which tools survive" />
        </div>
      </section>
    </div>
  )
}
