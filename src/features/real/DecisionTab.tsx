import { Compass, SlidersHorizontal, TrendingUp } from 'lucide-react'
import { Feedback, Field } from '@/components/ui'
import { cx } from '@/lib/utils'
import type { Errors } from '@/lib/validation'
import { updateReal, useStore } from '@/store/store'
import type { Decision, RealConclusion } from '@/types'

const OPTIONS: { id: Decision; name: string; icon: typeof Compass; text: string }[] = [
  { id: 'continue', name: 'Continue', icon: TrendingUp, text: 'The evidence supports our main customer and problem assumptions.' },
  { id: 'refine', name: 'Refine', icon: SlidersHorizontal, text: 'The problem exists, but the customer or solution needs to change.' },
  { id: 'pivot', name: 'Pivot', icon: Compass, text: 'Our assumptions are not supported. We need a different direction.' },
]

export const DecisionTab = ({ errors }: { errors: Errors }) => {
  const { conclusion: c, interviews } = useStore((s) => s.real)
  const set = (p: Partial<RealConclusion>) => updateReal((r) => ({ conclusion: { ...r.conclusion, ...p } }))
  return (
    <div className="space-y-6">
      {interviews.length < 5 && <Feedback tone="info">You have recorded {interviews.length} of the recommended minimum of 5 interviews. You can still draft a decision, but treat it as provisional.</Feedback>}
      <div role="group" aria-label="Final decision" className="grid gap-3 md:grid-cols-3">
        {OPTIONS.map(({ id, name, icon: Icon, text }) => (
          <button key={id} type="button" aria-pressed={c.decision === id} onClick={() => set({ decision: id })} className={cx('rounded-xl border-2 p-5 text-left transition-colors', c.decision === id ? 'border-navy-900 bg-navy-900 text-white' : 'border-mist-300 bg-white hover:border-navy-500')}>
            <Icon className={cx('size-6', c.decision === id ? 'text-orange-500' : 'text-orange-700')} aria-hidden />
            <span className="mt-2 block text-lg font-semibold">{name}</span>
            <span className={cx('mt-1 block text-sm leading-relaxed', c.decision === id ? 'text-navy-100' : 'text-mist-600')}>{text}</span>
          </button>
        ))}
      </div>
      {errors.decision && <p className="text-sm font-medium text-bad-600">{errors.decision}</p>}
      <Field label="What evidence led to this decision?" required rows={3} value={c.rationale} onChange={(rationale) => set({ rationale })} error={errors.rationale} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Limitations of your research" rows={3} value={c.limitations} onChange={(limitations) => set({ limitations })} hint="Who did you not speak to? What might have influenced the answers?" />
        <Field label="Recommended improvements" rows={3} value={c.improvements} onChange={(improvements) => set({ improvements })} />
      </div>
      <Field label="Next steps" required rows={3} value={c.nextSteps} onChange={(nextSteps) => set({ nextSteps })} error={errors.nextSteps} />
    </div>
  )
}
