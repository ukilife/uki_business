import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Trash2 } from 'lucide-react'
import { ConfirmButton, ErrorSummary, PageHeader } from '@/components/ui'
import { AnalysisTab } from '@/features/real/AnalysisTab'
import { DecisionTab } from '@/features/real/DecisionTab'
import { InterviewsTab } from '@/features/real/InterviewsTab'
import { PlanTab } from '@/features/real/PlanTab'
import { cx } from '@/lib/utils'
import { conclusionErrors, planErrors } from '@/lib/validation'
import { emptyReal } from '@/store/defaults'
import { setState, useStore } from '@/store/store'

const TABS = [
  { id: 'plan', label: '1. Plan', title: 'Research planning' },
  { id: 'interviews', label: '2. Interviews', title: 'Customer evidence' },
  { id: 'analysis', label: '3. Analysis', title: 'Validation analysis' },
  { id: 'decision', label: '4. Decision', title: 'Your decision' },
] as const
type Tab = (typeof TABS)[number]['id']

export const RealValidation = () => {
  const real = useStore((s) => s.real)
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const index = Math.max(0, TABS.findIndex((t) => t.id === params.get('tab')))
  const tab = TABS[index]
  const [checked, setChecked] = useState<Tab | null>(null)
  const live = tab.id === 'plan' ? planErrors(real) : tab.id === 'decision' ? conclusionErrors(real) : {}
  const errors = checked === tab.id ? live : {}

  const goTo = (id: Tab) => {
    setParams({ tab: id }, { replace: true })
    setChecked(null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  const next = () => {
    if (Object.keys(live).length) {
      setChecked(tab.id)
      requestAnimationFrame(() => document.querySelector('[role="alert"]')?.scrollIntoView({ block: 'center' }))
    } else if (index === TABS.length - 1) navigate('/report?type=real')
    else goTo(TABS[index + 1].id)
  }

  return (
    <div>
      <PageHeader title="Real Customer Validation" kind="real">
        Record conversations with actual potential customers here. Mock interviews stay in the playground and never appear in these results.
      </PageHeader>
      <nav aria-label="Validation sections" className="mb-6 flex gap-1 overflow-x-auto border-b border-mist-300">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-current={t.id === tab.id ? 'page' : undefined} onClick={() => goTo(t.id)} className={cx('min-h-12 shrink-0 border-b-4 px-3 text-sm font-medium sm:px-5', t.id === tab.id ? 'border-orange-500' : 'border-transparent text-mist-600 hover:text-navy-900')}>
            {t.label}
          </button>
        ))}
      </nav>
      <h2 className="mb-5 text-xl font-semibold sm:text-2xl">{tab.title}</h2>
      <div className={cx(tab.id !== 'analysis' && 'panel p-4 sm:p-7')}>
        {Object.keys(errors).length > 0 && <div className="mb-6"><ErrorSummary errors={Object.values(errors)} /></div>}
        {tab.id === 'plan' && <PlanTab errors={errors} />}
        {tab.id === 'interviews' && <InterviewsTab />}
        {tab.id === 'analysis' && <AnalysisTab goTo={goTo} />}
        {tab.id === 'decision' && <DecisionTab errors={errors} />}
      </div>
      {!(tab.id === 'interviews' && real.draft) && (
        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <ConfirmButton className="btn btn-ghost text-bad-600" title="Clear this validation project?" message="This deletes the plan, every real interview, the analysis and the decision. Mock interviews are kept. It cannot be undone." confirmLabel="Clear project" onConfirm={() => { setState({ real: emptyReal() }); goTo('plan') }}>
            <Trash2 className="size-4" /> Clear project
          </ConfirmButton>
          <button type="button" className="btn btn-dark" onClick={next}>{index === TABS.length - 1 ? 'Go to report' : `Continue to ${TABS[index + 1].id}`} <ArrowRight className="size-4" /></button>
        </div>
      )}
    </div>
  )
}
