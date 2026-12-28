import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Feedback, Field } from '@/components/ui'
import { BIG_QUESTIONS, DIFFERENCES, HISTORY, VERSION_STEPS, WHY, WITHOUT } from '@/content/bmc'
import { updateBmc, useStore } from '@/store/store'
import type { Go } from './steps'

/** Copies earlier work into empty lesson answers only. */
const EarlierWork = () => {
  const ideas = useStore((s) => s.lab.ideas)
  const observations = useStore((s) => s.lab.observations)
  const plan = useStore((s) => s.real.plan)
  const interviews = useStore((s) => s.real.interviews.length)
  const [pick, setPick] = useState('')
  const [message, setMessage] = useState('')
  const hasPlan = Boolean(plan.ideaName.trim() || plan.segment.trim() || plan.problem.trim())
  if (!ideas.length && !hasPlan) return null

  const bring = () => {
    const idea = ideas.find((i) => i.id === pick)
    const seen = observations.find((o) => o.id === idea?.observationId)
    const from = idea
      ? { name: idea.name, about: idea.statement, who: seen?.who || idea.customer, problem: seen?.problem || idea.problem, today: seen?.current ?? '' }
      : { name: plan.ideaName, about: plan.ideaDescription, who: plan.segment, problem: plan.problem, today: '' }
    let count = 0
    updateBmc((b) => {
      const answers = { ...b.answers }
      const fill = (key: string, v: string) => { if (v.trim() && !answers[key]?.trim()) { answers[key] = v.trim(); count++ } }
      fill('segments.primary', from.who)
      fill('segments.problems', from.problem)
      fill('value.problem', from.problem)
      fill('value.alternatives', from.today)
      if (!b.name.trim() && from.name.trim()) count++
      if (!b.about.trim() && from.about.trim()) count++
      return { answers, name: b.name.trim() ? b.name : from.name, about: b.about.trim() ? b.about : from.about }
    })
    setMessage(count ? `Filled ${count} empty answers. Read each one and correct it in the lessons.` : 'Nothing was copied, because those answers are already filled in.')
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <label htmlFor="earlier" className="block text-sm font-medium">Start from your earlier work</label>
      <div className="flex flex-wrap gap-3">
        <select id="earlier" className="input min-w-0 flex-1 basis-64" value={pick} onChange={(e) => setPick(e.target.value)}>
          <option value="">Choose one</option>
          {hasPlan && <option value="plan">Real validation: {plan.ideaName || plan.segment || 'my plan'} ({interviews} interviews)</option>}
          {ideas.map((i) => <option key={i.id} value={i.id}>Idea lab: {i.name || i.statement}</option>)}
        </select>
        <button type="button" className="btn btn-outline" disabled={!pick} onClick={bring}>Copy into empty answers</button>
      </div>
      {message && <Feedback tone="info">{message}</Feedback>}
    </div>
  )
}

export const IntroLesson = () => {
  const { name, about, studentName } = useStore((s) => s.bmc)
  return (
    <div className="space-y-12">
      <p className="max-w-4xl text-2xl font-semibold leading-snug sm:text-3xl">You have identified a real customer problem. But how will you turn your solution into a business that can survive and grow?</p>
      <section aria-labelledby="diff-title">
        <h3 id="diff-title" className="text-lg font-semibold">Four things people mix up</h3>
        <dl className="mt-4 divide-y divide-mist-200 border-y border-mist-200">
          {DIFFERENCES.map(([term, text, example]) => (
            <div key={term} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[11rem_1fr_1fr]"><dt className="font-semibold">{term}</dt><dd className="leading-relaxed">{text}</dd><dd className="leading-relaxed text-mist-600">{example}</dd></div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="three-title">
        <h3 id="three-title" className="text-lg font-semibold">Every business model answers three questions</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">{BIG_QUESTIONS.map((q) => <li key={q} className="border-l-4 border-orange-500 pl-4 text-xl font-semibold leading-snug">{q}</li>)}</ul>
      </section>
      <section aria-labelledby="yours-title" className="panel p-4 sm:p-6">
        <h3 id="yours-title" className="text-lg font-semibold">The business you will work on</h3>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          <EarlierWork />
          <Field label="Business name" value={name} onChange={(v) => updateBmc(() => ({ name: v }))} placeholder="A working name is fine" />
          <Field label="Student or team name" value={studentName} onChange={(v) => updateBmc(() => ({ studentName: v }))} />
          <Field className="lg:col-span-2" label="The idea in one or two sentences" rows={2} value={about} onChange={(v) => updateBmc(() => ({ about: v }))} />
        </div>
      </section>
    </div>
  )
}

export const WhyLesson = ({ go }: { go: Go }) => (
  <div className="space-y-12">
    <section>
      <p className="max-w-3xl text-xl leading-relaxed">A Business Model Canvas is a one-page picture of how a business works. It helps you plan the whole business, see what depends on what, and change your mind while changes are still cheap.</p>
      <dl className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">{WHY.map(([title, text]) => <div key={title}><dt className="font-semibold">{title}</dt><dd className="mt-1 leading-relaxed text-mist-600">{text}</dd></div>)}</dl>
    </section>
    <section aria-labelledby="without-title">
      <h3 id="without-title" className="text-lg font-semibold">What goes wrong without one</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {WITHOUT.map(([plan, result]) => <li key={plan} className="guess p-4"><p className="text-sm text-mist-600">The plan</p><p className="font-semibold">{plan}</p><p className="mt-3 text-sm text-mist-600">What nobody noticed</p><p className="leading-relaxed">{result}</p></li>)}
      </ul>
    </section>
    <section aria-labelledby="history-title">
      <h3 id="history-title" className="text-lg font-semibold">Where it came from</h3>
      <ol className="mt-4 grid gap-6 md:grid-cols-4 md:gap-0">
        {HISTORY.map((h) => <li key={h.year} className="border-l-4 border-navy-900 pl-4 md:border-l-0 md:border-t-4 md:pl-0 md:pr-6 md:pt-4"><p className="text-xl font-semibold text-orange-700">{h.year}</p><p className="mt-1 font-semibold">{h.title}</p><p className="mt-1 text-sm leading-relaxed text-mist-600">{h.text}</p></li>)}
      </ol>
    </section>
    <section aria-labelledby="version-title">
      <h3 id="version-title" className="text-lg font-semibold">Your first canvas will be wrong, so keep versions</h3>
      <p className="mt-1 max-w-3xl leading-relaxed text-mist-600">A canvas is a living document. Saved versions show what you believed, what you learned and why you changed. That story is also what mentors and investors ask about.</p>
      <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VERSION_STEPS.map(([title, text], i) => <li key={title} className="rounded-xl bg-mist-100 p-4"><p className="font-semibold">{i + 1}. {title}</p><p className="mt-1 text-sm leading-relaxed text-mist-600">{text}</p></li>)}
      </ol>
      <button type="button" className="btn btn-outline mt-5" onClick={() => go('versions')}>Open versions <ArrowRight className="size-4" /></button>
    </section>
    <section className="border-l-4 border-orange-500 pl-4"><p className="max-w-3xl leading-relaxed">We teach the nine blocks from the customer inwards, not from left to right. First decide who you serve and what they value. Only then decide what must happen behind the scenes.</p></section>
  </div>
)
