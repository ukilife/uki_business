import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Download, Eye, FilePlus2, Pencil, Send, Trash2 } from 'lucide-react'
import { QuestionEditor } from '@/components/QuestionEditor'
import { ConfirmButton, Dialog, ErrorSummary, Feedback, Field, ListEditor, PageHeader } from '@/components/ui'
import { InterviewStep } from '@/features/playground/InterviewStep'
import { pauseClock } from '@/lib/clock'
import { cx, formatDate } from '@/lib/utils'
import { mockErrors, type Errors } from '@/lib/validation'
import { buildMockReport } from '@/reports/mockReport'
import { downloadReport } from '@/reports/pdf'
import { ReportPreview } from '@/reports/ReportPreview'
import { emptyMock } from '@/store/defaults'
import { getState, setState, updateMock, useStore } from '@/store/store'
import type { MockInterview, MockReflection, MockSetup } from '@/types'

const STEPS = ['Business idea', 'Questions', 'Mock interview', 'Reflection', 'Submit and export']

const SetupStep = ({ errors }: { errors: Errors }) => {
  const setup = useStore((s) => s.mock.setup)
  const set = (k: keyof MockSetup) => (v: string) => updateMock((m) => ({ setup: { ...m.setup, [k]: v } }))
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Student or team name" required value={setup.studentName} onChange={set('studentName')} error={errors.studentName} />
      <Field label="Business idea name" required value={setup.ideaName} onChange={set('ideaName')} error={errors.ideaName} />
      <Field className="sm:col-span-2" label="Business idea description" required rows={3} value={setup.ideaDescription} onChange={set('ideaDescription')} error={errors.ideaDescription} hint="Two or three sentences are enough." />
      <Field className="sm:col-span-2" label="Target customer" required value={setup.targetCustomer} onChange={set('targetCustomer')} placeholder="Owners of small restaurants with fewer than five staff" error={errors.targetCustomer} hint="Be specific. “Everyone” is not a customer you can interview." />
      <Field className="sm:col-span-2" label="Problem statement" required rows={3} value={setup.problem} onChange={set('problem')} placeholder="We believe that … experience … when …, resulting in …" error={errors.problem} hint="Slide 5 can build this sentence for you." />
      <div className="sm:col-span-2">
        <ListEditor label="Assumptions to validate" required items={setup.assumptions} onChange={(assumptions) => updateMock((m) => ({ setup: { ...m.setup, assumptions } }))} placeholder="Owners miss orders during busy hours" addLabel="Add assumption" error={errors.assumptions} />
      </div>
    </div>
  )
}

const REFLECTION: [keyof MockReflection, string][] = [
  ['learned', 'What did you learn?'],
  ['challenged', 'Which assumptions were challenged?'],
  ['usefulQuestions', 'What questions generated useful answers?'],
  ['improveQuestions', 'Which questions should be improved?'],
  ['unexpected', 'What unexpected findings did you discover?'],
  ['changes', 'What will you change before interviewing real customers?'],
]

const ReflectionStep = ({ errors }: { errors: Errors }) => {
  const reflection = useStore((s) => s.mock.reflection)
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {REFLECTION.map(([k, label]) => (
        <Field key={k} label={label} required rows={3} value={reflection[k]} error={errors[k]} onChange={(v) => updateMock((m) => ({ reflection: { ...m.reflection, [k]: v } }))} />
      ))}
    </div>
  )
}

const content = (m: MockInterview) => JSON.stringify([m.setup, m.questions, m.session.answers, m.session.interviewer, m.session.participant, m.session.date, m.session.role, m.reflection])

const NewInterviewButton = ({ className = 'btn btn-outline' }: { className?: string }) => {
  const [open, setOpen] = useState(false)
  const start = (keep: boolean) => {
    const old = getState().mock
    const next = emptyMock()
    setState({ mock: keep ? { ...next, step: 2, setup: old.setup, questions: old.questions } : next })
    setOpen(false)
  }
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}><FilePlus2 className="size-4" /> Start new interview</button>
      {open && (
        <Dialog
          title="Start a new mock interview?"
          onClose={() => setOpen(false)}
          actions={
            <>
              <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>Cancel</button>
              <button type="button" className="btn btn-outline" onClick={() => start(false)}>Start blank</button>
              <button type="button" className="btn btn-primary" onClick={() => start(true)}>Keep idea and questions</button>
            </>
          }
        >
          Submitted interviews stay saved. Anything in the current workspace that you have not submitted will be cleared.
        </Dialog>
      )}
    </>
  )
}

const SubmitStep = ({ goTo }: { goTo: (step: number) => void }) => {
  const mock = useStore((s) => s.mock)
  const saved = useStore((s) => s.mockInterviews.find((m) => m.id === s.mock.id))
  const [preview, setPreview] = useState(false)
  const [errors, setErrors] = useState<{ step: number; list: string[] }[]>([])
  const changed = Boolean(saved && content(saved) !== content(mock))

  const submit = () => {
    const found = [0, 1, 2, 3].map((step) => ({ step, list: Object.values(mockErrors(mock, step)) })).filter((x) => x.list.length)
    setErrors(found)
    if (found.length) return
    const record: MockInterview = { ...mock, submittedAt: new Date().toISOString(), session: { ...mock.session, clock: pauseClock(mock.session.clock) } }
    setState((s) => ({
      mock: record,
      mockInterviews: s.mockInterviews.some((m) => m.id === record.id) ? s.mockInterviews.map((m) => (m.id === record.id ? record : m)) : [...s.mockInterviews, record],
    }))
  }

  return (
    <div className="space-y-6">
      {errors.length > 0 && (
        <div role="alert" className="space-y-4 rounded-lg border border-bad-600 bg-bad-50 p-4 text-sm">
          <p className="font-semibold text-bad-600">Some required parts are missing.</p>
          {errors.map((e) => (
            <div key={e.step}>
              <button type="button" className="font-medium underline underline-offset-4" onClick={() => goTo(e.step)}>Go to step {e.step + 1}: {STEPS[e.step]}</button>
              <ul className="mt-1 list-disc pl-5">{e.list.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {saved && !changed && <Feedback tone="good">Mock interview submitted and saved in this browser. Nothing was sent to a server.</Feedback>}
      {changed && <Feedback tone="info">You have edited this interview since submitting it. Submit again to update the saved copy and the PDF.</Feedback>}
      {!saved && <p className="leading-relaxed text-mist-600">Submitting saves this interview in your browser only. You can then download it as a PDF.</p>}
      <div className="flex flex-wrap gap-3">
        {(!saved || changed) && <button type="button" className="btn btn-primary" onClick={submit}><Send className="size-4" /> {changed ? 'Submit changes' : 'Submit mock interview'}</button>}
        <button type="button" className="btn btn-outline" aria-expanded={preview} onClick={() => setPreview(!preview)}><Eye className="size-4" /> {preview ? 'Hide preview' : 'Preview report'}</button>
        <button type="button" className={cx('btn', saved && !changed ? 'btn-primary' : 'btn-outline')} disabled={!saved || changed} onClick={() => saved && downloadReport(buildMockReport(saved))}><Download className="size-4" /> Download PDF</button>
        <button type="button" className="btn btn-outline" onClick={() => goTo(0)}><Pencil className="size-4" /> Edit responses</button>
        <NewInterviewButton />
      </div>
      {(!saved || changed) && <p className="text-sm text-mist-600">The PDF download becomes available once your latest answers are submitted.</p>}
      {preview && <ReportPreview report={buildMockReport(mock)} />}
    </div>
  )
}

const SavedList = () => {
  const list = useStore((s) => s.mockInterviews)
  const current = useStore((s) => s.mock)
  const navigate = useNavigate()
  if (!list.length) return null
  const currentSaved = list.find((m) => m.id === current.id)
  const unsaved = currentSaved ? content(currentSaved) !== content(current) : content(current) !== content({ ...emptyMock(), session: { ...emptyMock().session, date: current.session.date } })
  const open = (m: MockInterview) => {
    setState({ mock: { ...structuredClone(m), step: 0 } })
    navigate('/playground')
    window.scrollTo({ top: 0 })
  }
  return (
    <section className="mt-12" aria-labelledby="saved-title">
      <h2 id="saved-title" className="text-xl font-semibold">Submitted mock interviews</h2>
      <ul className="mt-4 space-y-2">
        {list.map((m) => (
          <li key={m.id} className="guess flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1 basis-60">
              <p className="font-medium">{m.setup.ideaName}</p>
              <p className="text-sm text-mist-600">{m.session.interviewer} with {m.session.participant}, {formatDate(m.session.date)}</p>
            </div>
            <button type="button" className="btn btn-outline" onClick={() => downloadReport(buildMockReport(m))}><Download className="size-4" /> PDF</button>
            {unsaved && m.id !== current.id ? (
              <ConfirmButton title="Open this interview?" message="Your current workspace has answers you have not submitted. Opening another interview will replace them." confirmLabel="Open anyway" onConfirm={() => open(m)}><Pencil className="size-4" /> Edit</ConfirmButton>
            ) : (
              <button type="button" className="btn btn-outline" onClick={() => open(m)}><Pencil className="size-4" /> Edit</button>
            )}
            <ConfirmButton className="btn-icon text-bad-600" ariaLabel={`Delete interview with ${m.session.participant}`} title="Delete this mock interview?" message={`The interview with ${m.session.participant} will be removed from this browser. This cannot be undone.`} confirmLabel="Delete" onConfirm={() => setState((s) => ({ mockInterviews: s.mockInterviews.filter((x) => x.id !== m.id) }))}>
              <Trash2 className="size-4" />
            </ConfirmButton>
          </li>
        ))}
      </ul>
    </section>
  )
}

export const Playground = () => {
  const mock = useStore((s) => s.mock)
  const step = mock.step
  const [showErrors, setShowErrors] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)
  const live = mockErrors(mock, step)
  const errors = showErrors ? live : {}

  useEffect(() => {
    setShowErrors(false)
    if (first.current) { first.current = false; return }
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [step, mock.id])

  const goTo = (to: number) => updateMock(() => ({ step: to }))
  const next = () => {
    if (Object.keys(live).length) {
      setShowErrors(true)
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.scrollIntoView({ block: 'center' }))
    } else goTo(step + 1)
  }

  return (
    <div>
      <PageHeader title="Customer Interview Playground" kind="mock">
        Practise an interview before you meet a real customer. The answers here test your questions, not your business idea.
      </PageHeader>
      <ol className="mb-6 grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Interview steps">
        {STEPS.map((s, i) => {
          const complete = i < 4 ? !Object.keys(mockErrors(mock, i)).length : Boolean(mock.submittedAt)
          return (
            <li key={s}>
              <button type="button" aria-current={i === step ? 'step' : undefined} aria-label={`Step ${i + 1}: ${s}${complete ? ', complete' : ''}`} onClick={() => goTo(i)} className={cx('w-full border-t-4 pt-2 text-left text-sm', i === step ? 'border-orange-500 font-semibold' : complete ? 'border-navy-900' : 'border-mist-300 text-mist-600')}>
                <span className="flex items-center gap-1.5">{i + 1} {complete && <Check className="size-4 text-good-600" aria-hidden />}</span>
                <span className="hidden leading-tight sm:block">{s}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <section className="panel p-4 sm:p-7">
        <h2 ref={title} tabIndex={-1} className="mb-5 text-xl font-semibold outline-none sm:text-2xl">{STEPS[step]}</h2>
        {step === 0 && <SetupStep errors={errors} />}
        {step === 1 && (
          <div className="space-y-5">
            <ErrorSummary errors={Object.values(errors)} />
            <QuestionEditor questions={mock.questions} onChange={(questions) => updateMock(() => ({ questions }))} />
          </div>
        )}
        {step === 2 && <InterviewStep key={mock.id} errors={errors} />}
        {step === 3 && <ReflectionStep errors={errors} />}
        {step === 4 && <SubmitStep goTo={goTo} />}
        {step < 4 && (
          <div className="mt-8 flex justify-between gap-3 border-t border-mist-200 pt-5">
            <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => goTo(step - 1)}><ArrowLeft className="size-4" /> Back</button>
            <button type="button" className="btn btn-dark" onClick={next}>Continue to {STEPS[step + 1].toLowerCase()} <ArrowRight className="size-4" /></button>
          </div>
        )}
      </section>
      <SavedList />
    </div>
  )
}
