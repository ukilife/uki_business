import { useState, type ReactNode } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Feedback } from '@/components/ui'
import { useActivity } from '@/store/store'
import { cx } from '@/lib/utils'

// ---------- Choice question and poll ----------

export interface Choice {
  text: string
  feedback: string
  /** Leave undefined for a poll, where no answer is wrong. */
  correct?: boolean
}

export const ChoiceQuestion = ({ id, question, choices }: { id: string; question: string; choices: Choice[] }) => {
  const [picked, setPicked] = useActivity<number | null>(id, null)
  const choice = picked === null ? null : choices[picked]
  return (
    <section aria-label={question} className="space-y-3">
      <h3 className="text-base font-semibold leading-snug sm:text-lg">{question}</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {choices.map((c, i) => (
          <button
            key={c.text}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={cx(
              'min-h-12 rounded-lg border-2 px-4 py-2.5 text-left text-sm transition-colors',
              picked !== i && 'border-mist-300 bg-white text-navy-900 hover:border-navy-500',
              picked === i && c.correct === undefined && 'border-orange-500 bg-orange-50 text-navy-900',
              picked === i && c.correct === true && 'border-good-600 bg-good-50 text-navy-900',
              picked === i && c.correct === false && 'border-bad-600 bg-bad-50 text-navy-900',
            )}
          >
            {c.text}
          </button>
        ))}
      </div>
      {choice && (
        <Feedback key={picked} tone={choice.correct === undefined ? 'info' : choice.correct ? 'good' : 'bad'}>
          {choice.feedback}
        </Feedback>
      )}
    </section>
  )
}

// ---------- Sorting activity ----------

export interface SortItem {
  text: string
  answer: string
  why: string
}

/** One card at a time: choose the category, read why, move on, see the score. */
export const SortActivity = ({ id, title, items, categories }: { id: string; title: string; items: SortItem[]; categories: string[] }) => {
  const [answers, setAnswers] = useActivity<(string | null)[]>(id, [])
  const firstOpen = items.findIndex((_, i) => !answers[i])
  const [at, setAt] = useState(firstOpen === -1 ? items.length : firstOpen)
  const score = items.filter((item, i) => answers[i] === item.answer).length

  if (at >= items.length)
    return (
      <section aria-label={title} className="panel p-5 text-navy-900">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-2 text-2xl font-semibold">{score} of {items.length} correct</p>
        <p className="mt-1 text-sm text-mist-600">
          {score === items.length ? 'You can tell these apart with confidence.' : 'Review the ones you missed, then try again.'}
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((item, i) => answers[i] !== item.answer && (
            <li key={item.text} className="border-l-2 border-orange-500 pl-3">
              {item.text} <strong className="font-semibold">{item.answer}.</strong>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-outline mt-4" onClick={() => { setAnswers([]); setAt(0) }}>
          <RotateCcw className="size-4" /> Try again
        </button>
      </section>
    )

  const item = items[at]
  const answer = answers[at] ?? null
  return (
    <section aria-label={title} className="panel p-5 text-navy-900">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">{title}</h3>
        <span className="shrink-0 text-sm tabular-nums text-mist-500">{at + 1} of {items.length}</span>
      </div>
      <p key={at} className="animate-rise my-4 text-base leading-snug sm:text-lg">{item.text}</p>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            disabled={answer !== null}
            onClick={() => setAnswers(items.map((_, i) => (i === at ? c : answers[i] ?? null)))}
            className={cx(
              'min-h-11 flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors',
              answer === null && 'border-mist-300 hover:border-navy-500',
              answer !== null && c === item.answer && 'border-good-600 bg-good-50',
              answer !== null && c !== item.answer && (c === answer ? 'border-bad-600 bg-bad-50' : 'border-mist-200 text-mist-500'),
            )}
          >
            {c}
          </button>
        ))}
      </div>
      {answer !== null && (
        <div className="mt-3 space-y-3">
          <Feedback tone={answer === item.answer ? 'good' : 'bad'}>
            <strong className="font-semibold">{item.answer}.</strong> {item.why}
          </Feedback>
          <button type="button" className="btn btn-dark" onClick={() => setAt(at + 1)}>
            {at + 1 === items.length ? 'See result' : 'Next'} <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </section>
  )
}

// ---------- Tab picker with a detail panel ----------

export const Picker = <T extends { id: string; name: string }>({
  id, items, render, icon, label, layout = 'side',
}: {
  id: string
  items: T[]
  render: (item: T) => ReactNode
  icon?: (item: T) => ReactNode
  label: string
  /** `top` suits short panels: the choices sit in one row above. */
  layout?: 'side' | 'top'
}) => {
  const [active, setActive] = useActivity(id, items[0].id)
  const item = items.find((i) => i.id === active) ?? items[0]
  return (
    <div className={cx('grid gap-4', layout === 'side' && 'lg:grid-cols-[17rem_1fr]')}>
      <div role="group" aria-label={label} className={cx('grid grid-cols-2 gap-1.5', layout === 'side' ? 'lg:grid-cols-1 lg:content-start' : 'lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none')}>
        {items.map((i) => (
          <button
            key={i.id}
            type="button"
            aria-pressed={i.id === item.id}
            onClick={() => setActive(i.id)}
            className={cx(
              'flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
              i.id === item.id ? 'bg-navy-900 text-white' : 'bg-mist-100 hover:bg-mist-200',
            )}
          >
            {icon?.(i)} {i.name}
          </button>
        ))}
      </div>
      <div key={item.id} aria-live="polite" className="animate-rise panel p-5 sm:p-6">{render(item)}</div>
    </div>
  )
}
