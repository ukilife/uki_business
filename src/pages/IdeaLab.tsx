import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/ui'
import { AiStep } from '@/features/lab/AiStep'
import { BeyondStep } from '@/features/lab/BeyondStep'
import { ChooseStep } from '@/features/lab/ChooseStep'
import { IdeasStep } from '@/features/lab/IdeasStep'
import { IntroStep } from '@/features/lab/IntroStep'
import { MindsetStep } from '@/features/lab/MindsetStep'
import { ProblemsStep } from '@/features/lab/ProblemsStep'
import { ReportStep } from '@/features/lab/ReportStep'
import { SamplesStep } from '@/features/lab/SamplesStep'
import { LAB_STEPS, type LabStep } from '@/features/lab/steps'
import { cx } from '@/lib/utils'
import { useStore } from '@/store/store'

export const IdeaLab = () => {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const instructor = useStore((s) => s.view === 'instructor')
  const index = Math.max(0, LAB_STEPS.findIndex((s) => s.id === params.get('step')))
  const step = LAB_STEPS[index]
  const nav = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Keep the current tab in view on narrow screens.
    const tab = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (tab && nav.current) nav.current.scrollLeft = tab.offsetLeft - nav.current.offsetLeft - 16
  }, [step.id])

  const goTo = (id: LabStep) => {
    setParams({ step: id })
    window.scrollTo({ top: 0, behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
  }

  return (
    <div>
      <PageHeader title="Think Like an Entrepreneur in the AI Era" kind="idea">Discover problems. Explore opportunities. Create value.</PageHeader>
      <nav ref={nav} aria-label="Idea lab activities" className="mb-6 flex gap-1 overflow-x-auto border-b border-mist-300">
        {LAB_STEPS.map((s) => (
          <button key={s.id} type="button" aria-current={s.id === step.id ? 'step' : undefined} onClick={() => goTo(s.id)} className={cx('min-h-12 shrink-0 whitespace-nowrap border-b-4 px-3 text-sm font-medium', s.id === step.id ? 'border-orange-500' : 'border-transparent text-mist-600 hover:text-navy-900')}>{s.short}</button>
        ))}
      </nav>
      <h2 ref={title} tabIndex={-1} className="mb-5 text-2xl font-semibold tracking-tight outline-none sm:text-3xl">{step.title}</h2>
      {instructor && <p className="mb-6 rounded-lg bg-orange-50 px-4 py-3 text-sm leading-relaxed"><strong className="font-semibold">Presenter note.</strong> {step.note}</p>}
      {step.id === 'start' && <IntroStep goTo={goTo} onValidate={() => navigate('/validation')} />}
      {step.id === 'mindset' && <MindsetStep />}
      {step.id === 'problems' && <ProblemsStep />}
      {step.id === 'ai' && <AiStep />}
      {step.id === 'choose' && <ChooseStep />}
      {step.id === 'samples' && <SamplesStep goTo={goTo} />}
      {step.id === 'ideas' && <IdeasStep />}
      {step.id === 'beyond' && <BeyondStep />}
      {step.id === 'report' && <ReportStep goTo={goTo} />}
      <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-mist-200 pt-5">
        <button type="button" className="btn btn-ghost" disabled={index === 0} onClick={() => goTo(LAB_STEPS[index - 1].id)}><ArrowLeft className="size-4" /> Back</button>
        {index < LAB_STEPS.length - 1
          ? <button type="button" className="btn btn-dark" onClick={() => goTo(LAB_STEPS[index + 1].id)}>Next: {LAB_STEPS[index + 1].title} <ArrowRight className="size-4" /></button>
          : <button type="button" className="btn btn-dark" onClick={() => navigate('/validation')}>Validate with real customers <ArrowRight className="size-4" /></button>}
      </div>
    </div>
  )
}
