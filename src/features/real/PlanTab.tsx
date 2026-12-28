import { QuestionEditor } from '@/components/QuestionEditor'
import { Feedback, Field, ListEditor } from '@/components/ui'
import { METHODS } from '@/content/methods'
import { cx, newId } from '@/lib/utils'
import type { Errors } from '@/lib/validation'
import { getState, updateReal, useStore } from '@/store/store'
import type { Hypothesis, RealPlan } from '@/types'

export const newHypothesis = (statement = ''): Hypothesis => ({ id: newId(), statement, evidence: '', supporting: '', contradictory: '', status: 'insufficient', nextAction: '' })

export const PlanTab = ({ errors }: { errors: Errors }) => {
  const { plan, hypotheses, questions } = useStore((s) => s.real)
  const mock = useStore((s) => s.mock)
  const set = <K extends keyof RealPlan>(k: K) => (v: RealPlan[K]) => updateReal((r) => ({ plan: { ...r.plan, [k]: v } }))
  const canCopy = mock.setup.ideaName.trim() && !plan.ideaName.trim()

  const copyMock = () => {
    const { setup, questions: qs } = getState().mock
    updateReal((r) => ({
      plan: { ...r.plan, teamName: r.plan.teamName || setup.studentName, ideaName: setup.ideaName, ideaDescription: r.plan.ideaDescription || setup.ideaDescription, segment: r.plan.segment || setup.targetCustomer, problem: r.plan.problem || setup.problem },
      hypotheses: r.hypotheses.length ? r.hypotheses : setup.assumptions.filter((a) => a.trim()).map(newHypothesis),
      questions: r.questions.length ? r.questions : structuredClone(qs),
    }))
  }

  // Editing the list by position keeps each hypothesis attached to its evidence.
  const setStatements = (list: string[]) =>
    updateReal((r) => {
      if (list.length >= r.hypotheses.length) return { hypotheses: list.map((s, i) => (r.hypotheses[i] ? { ...r.hypotheses[i], statement: s } : newHypothesis(s))) }
      const removed = r.hypotheses.findIndex((h, i) => h.statement !== list[i])
      return { hypotheses: r.hypotheses.filter((_, i) => i !== removed) }
    })

  return (
    <div className="space-y-8">
      {canCopy && (
        <div className="flex flex-wrap items-center gap-4 rounded-lg bg-navy-50 p-4">
          <p className="flex-1 basis-64 text-sm leading-relaxed">You prepared “{mock.setup.ideaName}” in the playground. Copy the idea, assumptions and questions here? The mock answers are not copied.</p>
          <button type="button" className="btn btn-dark" onClick={copyMock}>Copy my preparation</button>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Team name" required value={plan.teamName} onChange={set('teamName')} error={errors.teamName} />
        <Field label="Business idea" required value={plan.ideaName} onChange={set('ideaName')} error={errors.ideaName} />
        <Field className="sm:col-span-2" label="Business idea description" rows={2} value={plan.ideaDescription} onChange={set('ideaDescription')} />
        <Field className="sm:col-span-2" label="Target customer segment" required value={plan.segment} onChange={set('segment')} error={errors.segment} hint="Who has this problem most often? Include details that help you find them." />
        <Field className="sm:col-span-2" label="Problem statement" required rows={2} value={plan.problem} onChange={set('problem')} error={errors.problem} />
        <Field className="sm:col-span-2" label="Research objectives" required rows={3} value={plan.objectives} onChange={set('objectives')} error={errors.objectives} placeholder="Find out how often orders are missed and what owners do about it today" />
      </div>
      <ListEditor label="Hypotheses" required items={hypotheses.map((h) => h.statement)} onChange={setStatements} placeholder="Owners miss at least one order a week" addLabel="Add hypothesis" error={errors.hypotheses} hint="Write each one so that an answer could prove it wrong. You will track evidence for these in the analysis." />
      <fieldset>
        <legend className="text-sm font-medium">Data collection methods<span className="text-bad-600"> *</span></legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {METHODS.map((m) => {
            const on = plan.methods.includes(m.id)
            return (
              <label key={m.id} className={cx('flex cursor-pointer gap-3 rounded-lg border p-3', on ? 'border-navy-900 bg-navy-50' : 'border-mist-300 bg-white hover:border-navy-500')}>
                <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-navy-900" checked={on} onChange={() => set('methods')(on ? plan.methods.filter((x) => x !== m.id) : [...plan.methods, m.id])} />
                <span className="text-sm"><span className="font-medium">{m.name}</span><span className="block leading-snug text-mist-600">{m.bestFor}</span></span>
              </label>
            )
          })}
        </div>
        {errors.methods && <p className="mt-1.5 text-xs font-medium text-bad-600">{errors.methods}</p>}
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-[1fr_14rem]">
        <Field label="How you will carry this out" rows={2} value={plan.methodNotes} onChange={set('methodNotes')} placeholder="In-person interviews on weekday afternoons, plus one lunch-hour observation" />
        <Field label="Planned participants" required type="number" inputMode="numeric" value={plan.plannedParticipants ? String(plan.plannedParticipants) : ''} onChange={(v) => set('plannedParticipants')(Math.min(500, Math.max(0, Math.floor(Number(v) || 0))))} hint="Aim for at least 5 to 10." />
      </div>
      <div>
        <h3 className="mb-3 text-lg font-semibold">Interview questions</h3>
        {errors.questions && <div className="mb-3"><Feedback tone="bad">{errors.questions}</Feedback></div>}
        <QuestionEditor questions={questions} onChange={(q) => updateReal(() => ({ questions: q }))} />
      </div>
    </div>
  )
}
