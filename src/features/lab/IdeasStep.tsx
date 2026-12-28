import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Lock, LockOpen, Save, Shuffle, Trash2 } from 'lucide-react'
import { Chips, ConfirmButton, Feedback, Field, KindBadge } from '@/components/ui'
import { CAPABILITIES, CUSTOMERS, PROBLEMS, RATINGS } from '@/content/ideaLab'
import { buildIdeaStatement, shuffleCombo } from '@/lib/ideas'
import { cx, newId } from '@/lib/utils'
import { getState, updateLab, updateMock, updateReal, useActivity, useStore } from '@/store/store'
import type { Combo, Idea } from '@/types'
import { newHypothesis } from '@/features/real/PlanTab'
import { ObservationSelect } from './ObservationSelect'

const COLUMNS: { key: keyof Combo; title: string; options: string[] }[] = [
  { key: 'customer', title: 'Target customer', options: Object.keys(CUSTOMERS) },
  { key: 'problem', title: 'Problem', options: Object.keys(PROBLEMS) },
  { key: 'capability', title: 'Solution capability', options: Object.keys(CAPABILITIES) },
]

/** Copies an idea into both interview workspaces, filling only fields that are still empty. */
const prepareValidation = (idea: Idea) => {
  const source = getState().lab.observations.find((o) => o.id === idea.observationId)
  const customer = source?.who || idea.customer
  const problem = source?.problem || idea.problem
  const name = idea.name.trim() || `${idea.customer}: ${idea.problem.toLowerCase()}`
  updateMock((m) => ({
    setup: {
      ...m.setup,
      ideaName: m.setup.ideaName || name,
      ideaDescription: m.setup.ideaDescription || idea.statement,
      targetCustomer: m.setup.targetCustomer || customer,
      problem: m.setup.problem || problem,
      assumptions: m.setup.assumptions.some((a) => a.trim()) ? m.setup.assumptions : [`${customer} have this problem: ${problem}`],
    },
  }))
  updateReal((r) => ({
    plan: { ...r.plan, ideaName: r.plan.ideaName || name, ideaDescription: r.plan.ideaDescription || idea.statement, segment: r.plan.segment || customer, problem: r.plan.problem || problem },
    hypotheses: r.hypotheses.length ? r.hypotheses : [newHypothesis(`${customer} have this problem: ${problem}`)],
  }))
}

const IdeaCard = ({ idea, comparing, onCompare, onValidate }: { idea: Idea; comparing: boolean; onCompare: () => void; onValidate: () => void }) => {
  const set = (p: Partial<Idea>) => updateLab((l) => ({ ideas: l.ideas.map((i) => (i.id === idea.id ? { ...i, ...p } : i)) }))
  return (
    <li className="guess space-y-4 p-4 sm:p-5">
      <p className="text-sm text-mist-600">{idea.customer} + {idea.problem} + {idea.capability}</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Idea name" value={idea.name} onChange={(name) => set({ name })} />
        <ObservationSelect label="Which problem you found does it address?" value={idea.observationId} onChange={(observationId) => set({ observationId })} />
        <Field className="lg:col-span-2" label="Idea statement" required rows={2} value={idea.statement} onChange={(statement) => set({ statement })} error={idea.statement.trim() ? undefined : 'Write a statement or delete this idea.'} />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {RATINGS.map((r) => (
          <Chips<number> key={r.key} label={r.label} options={[1, 2, 3, 4, 5].map((value) => ({ value, label: String(value) }))} value={idea[r.key]} onChange={(v) => set({ [r.key]: v })} />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-medium"><input type="checkbox" className="size-5 accent-navy-900" checked={comparing} onChange={onCompare} /> Compare</label>
        <button type="button" className="btn btn-outline" onClick={onValidate}>Prepare to validate <ArrowRight className="size-4" /></button>
        <ConfirmButton className="btn-icon ml-auto text-bad-600" ariaLabel={`Delete idea: ${idea.name || idea.statement}`} title="Delete this idea?" message="It will be removed from this browser and your report. This cannot be undone." confirmLabel="Delete" onConfirm={() => updateLab((l) => ({ ideas: l.ideas.filter((i) => i.id !== idea.id) }))}><Trash2 className="size-4" /></ConfirmButton>
      </div>
    </li>
  )
}

const Comparison = ({ ideas }: { ideas: Idea[] }) => {
  const observations = useStore((s) => s.lab.observations)
  const rows: [string, (i: Idea) => string][] = [
    ['Statement', (i) => i.statement],
    ['Problem you found', (i) => observations.find((o) => o.id === i.observationId)?.problem ?? 'Not linked yet'],
    ...RATINGS.map((r): [string, (i: Idea) => string] => [r.label, (i) => (i[r.key] ? `${i[r.key]} of 5` : 'Not rated')]),
  ]
  return (
    <div className="panel overflow-x-auto p-4">
      <table className="w-full min-w-[36rem] table-fixed text-left text-sm">
        <caption className="mb-3 text-left font-semibold">Compare your ideas</caption>
        <thead><tr className="border-b-2 border-navy-900"><th className="w-40 py-2 pr-4 font-medium text-mist-600">Aspect</th>{ideas.map((i) => <th key={i.id} className="py-2 pr-4 font-semibold [overflow-wrap:anywhere]">{i.name || `${i.customer} and ${i.capability.toLowerCase()}`}</th>)}</tr></thead>
        <tbody className="divide-y divide-mist-200">{rows.map(([label, get]) => <tr key={label}><th scope="row" className="py-2.5 pr-4 align-top font-normal text-mist-600">{label}</th>{ideas.map((i) => <td key={i.id} className="py-2.5 pr-4 align-top leading-relaxed [overflow-wrap:anywhere]">{get(i)}</td>)}</tr>)}</tbody>
      </table>
      <p className="mt-3 text-xs leading-relaxed text-mist-600">These are your own ratings. They help you choose what to investigate first and do not show that an idea will work.</p>
    </div>
  )
}

export const IdeasStep = () => {
  const { combo, ideas } = useStore((s) => s.lab)
  const [locked, setLocked] = useActivity<(keyof Combo)[]>('lab-locked', [])
  const [compare, setCompare] = useActivity<string[]>('lab-compare', [])
  const [saved, setSaved] = useState(false)
  const navigate = useNavigate()
  const statement = buildIdeaStatement(combo)
  const exists = ideas.some((i) => i.customer === combo.customer && i.problem === combo.problem && i.capability === combo.capability)
  const compared = ideas.filter((i) => compare.includes(i.id))
  const setCombo = (p: Partial<Combo>) => {
    setSaved(false)
    updateLab((l) => ({ combo: { ...l.combo, ...p } }))
  }
  const save = () => {
    updateLab((l) => ({ ideas: [...l.ideas, { ...combo, id: newId(), name: '', statement, observationId: '', serious: null, reach: null, know: null }] }))
    setSaved(true)
  }

  return (
    <div className="space-y-10">
      <section aria-label="Combine an idea" className="space-y-5">
        <p className="max-w-3xl leading-relaxed text-mist-600">Choose one from each column, or shuffle. Lock a column to keep it while the others change.</p>
        <div className="grid gap-4 lg:grid-cols-3">
          {COLUMNS.map((c) => {
            const isLocked = locked.includes(c.key)
            return (
              <fieldset key={c.key} className="panel min-w-0 p-4">
                <legend className="sr-only">{c.title}</legend>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{c.title}</p>
                  <button type="button" className={cx('btn-icon', isLocked && 'bg-navy-900 text-white hover:bg-navy-700')} aria-pressed={isLocked} aria-label={`Lock ${c.title.toLowerCase()}`} onClick={() => setLocked(isLocked ? locked.filter((k) => k !== c.key) : [...locked, c.key])}>
                    {isLocked ? <Lock className="size-4" /> : <LockOpen className="size-4" />}
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.options.map((o) => (
                    <button key={o} type="button" aria-pressed={combo[c.key] === o} onClick={() => setCombo({ [c.key]: o })} className={cx('min-h-10 rounded-lg px-3 text-sm transition-colors', combo[c.key] === o ? 'bg-orange-500 font-medium text-navy-950' : 'bg-mist-100 hover:bg-mist-200')}>{o}</button>
                  ))}
                </div>
                <input className="input mt-3" aria-label={`Your own ${c.title.toLowerCase()}`} placeholder="Or write your own" value={c.options.includes(combo[c.key]) ? '' : combo[c.key]} onChange={(e) => setCombo({ [c.key]: e.target.value })} />
              </fieldset>
            )
          })}
        </div>
        <div className="guess p-5 sm:p-6">
          <KindBadge kind="idea" />
          <p aria-live="polite" className="mt-3 text-xl font-semibold leading-snug [overflow-wrap:anywhere] sm:text-2xl">{statement || 'Choose or write something in all three columns.'}</p>
          <p className="mt-3 text-sm leading-relaxed text-mist-600">This is a starting point for brainstorming. It is not a validated business idea, and some combinations will not make sense.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-dark" disabled={locked.length === 3} onClick={() => setCombo(shuffleCombo(combo, locked))}><Shuffle className="size-4" /> Shuffle</button>
            <button type="button" className="btn btn-primary" disabled={!statement || exists} onClick={save}><Save className="size-4" /> {exists ? 'Already saved' : 'Save idea'}</button>
            {saved && <span role="status" className="text-sm font-medium text-good-600">Saved below.</span>}
          </div>
        </div>
      </section>
      <section aria-labelledby="ideas-title" className="space-y-4">
        <div><h3 id="ideas-title" className="text-lg font-semibold">Your ideas ({ideas.length})</h3><p className="mt-1 text-sm text-mist-600">Edit each statement until it sounds like something a real person needs. Rate it from 1 (low) to 5 (high), then tick two or more to compare.</p></div>
        {compared.length >= 2 && <Comparison ideas={compared} />}
        {compared.length === 1 && <Feedback tone="info">Tick one more idea to compare them.</Feedback>}
        <ul className="space-y-4">
          {ideas.map((i) => (
            <IdeaCard key={i.id} idea={i} comparing={compare.includes(i.id)} onCompare={() => setCompare(compare.includes(i.id) ? compare.filter((x) => x !== i.id) : [...compare, i.id])} onValidate={() => { prepareValidation(i); navigate('/validation') }} />
          ))}
        </ul>
        {ideas.length > 0 && <p className="text-sm text-mist-600">“Prepare to validate” copies the idea into your interview workspaces. It only fills empty fields, so anything you already wrote there is kept.</p>}
      </section>
    </div>
  )
}
