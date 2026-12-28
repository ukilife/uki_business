import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { ChoiceQuestion } from '@/components/activities'
import { APPROACHES, QUIZ } from '@/content/ideaLab'
import { cx } from '@/lib/utils'
import { setState, useStore } from '@/store/store'

const answerId = (i: number) => `lab-quiz-${i}`
const FIT = { best: 'Strong choice. ', partly: 'Partly. ', weak: 'Look again. ' }

export const ChooseStep = () => {
  const activities = useStore((s) => s.activities)
  const picks = QUIZ.map((_, i) => activities[answerId(i)] as number | null | undefined)
  const [at, setAt] = useState(() => Math.max(0, picks.findIndex((p) => p == null)))
  const done = picks.filter((p) => p != null).length
  const q = QUIZ[at]
  const reset = () => {
    setState((s) => ({ activities: { ...s.activities, ...Object.fromEntries(QUIZ.map((_, i) => [answerId(i), null])) } }))
    setAt(0)
  }
  return (
    <div className="space-y-8">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {APPROACHES.map((a) => (
          <li key={a.name} className="border-t-4 border-orange-500 bg-mist-100 p-4">
            <p className="font-semibold">{a.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-mist-600">{a.text}</p>
            <p className="mt-3 text-sm font-medium">{a.example}</p>
          </li>
        ))}
      </ul>
      <section aria-label="Choose an approach" className="panel space-y-4 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4 text-sm text-mist-600"><p>Scenario {at + 1} of {QUIZ.length}</p><p>{done} answered</p></div>
        <ChoiceQuestion
          key={at}
          id={answerId(at)}
          question={q.scenario}
          choices={q.options.map((o) => ({ text: o.text, feedback: FIT[o.fit] + o.why, correct: o.fit === 'partly' ? undefined : o.fit === 'best' }))}
        />
        <p className="text-sm text-mist-600">Try the other options too. Each one has its own explanation.</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-outline" disabled={at === 0} onClick={() => setAt(at - 1)}><ArrowLeft className="size-4" /> Previous scenario</button>
          <button type="button" className="btn btn-dark" disabled={at === QUIZ.length - 1 || picks[at] == null} onClick={() => setAt(at + 1)}>Next scenario <ArrowRight className="size-4" /></button>
          {done > 0 && <button type="button" className={cx('btn btn-ghost')} onClick={reset}><RotateCcw className="size-4" /> Start again</button>}
        </div>
      </section>
      <p className="border-l-4 border-orange-500 pl-4 text-2xl font-semibold leading-snug">Start with the problem. Choose the technology later.</p>
    </div>
  )
}
