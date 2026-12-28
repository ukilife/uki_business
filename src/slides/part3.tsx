import { useNavigate } from 'react-router-dom'
import { ArrowRight, Compass, Play, Repeat, SlidersHorizontal, TrendingUp } from 'lucide-react'
import { SortActivity } from '@/components/activities'
import { BarList, PeopleGrid, Stat } from '@/components/charts'
import { KindBadge } from '@/components/ui'
import { DEMO_INTERVIEWS } from '@/content/demoData'
import { analyse } from '@/lib/analysis'
import { cx, rupees } from '@/lib/utils'
import { useActivity } from '@/store/store'

// ---------- 12 ----------

const TABS = {
  numbers: 'The numbers',
  findings: 'Findings',
  activity: 'Observation or interpretation?',
}

const FINDINGS = [
  { title: 'Common frustrations', items: ['Calling several grounds before finding a free slot', 'Not knowing the price until arrival'] },
  { title: 'Contradictory findings', items: ['Two players with a fixed weekly slot do not have the problem', 'One player gets quick answers in a WhatsApp group'] },
  { title: 'Possible opportunities to explore', items: ['Show free slots for several grounds in one place', 'Start with teams that do not have a fixed slot'] },
]

export const Slide12 = () => {
  const [tab, setTab] = useActivity<keyof typeof TABS>('demo-tab', 'numbers')
  const a = analyse(DEMO_INTERVIEWS)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <KindBadge kind="demo" />
        <p className="text-sm text-mist-600">Fictional answers from ten players about booking sports grounds.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Dashboard view">
        {(Object.keys(TABS) as (keyof typeof TABS)[]).map((k) => (
          <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={cx('btn', tab === k ? 'btn-dark' : 'btn-outline')}>{TABS[k]}</button>
        ))}
      </div>
      {tab === 'numbers' && (
        <div className="animate-rise space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Customers interviewed" value={a.total} />
            <div className="panel p-4">
              <p className="text-xs text-mist-600 sm:text-sm">Experience the problem</p>
              <p className="mb-2 mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{a.experiencing} of {a.total}</p>
              <PeopleGrid total={a.total} filled={a.experiencing} label="players experience the problem" />
            </div>
            <Stat label="Average monthly spending on finding a ground" value={rupees(a.spending!.average)} sub={`${a.spending!.count} of ${a.total} shared this. Range ${rupees(a.spending!.min)} to ${rupees(a.spending!.max)}.`} />
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            <BarList title="How often it happens (players)" data={a.frequency} />
            <BarList title="What they use today (players)" data={a.solutions} note="One player can use more than one." />
          </div>
        </div>
      )}
      {tab === 'findings' && (
        <div className="animate-rise grid gap-4 lg:grid-cols-3">
          {FINDINGS.map((f, i) => (
            <div key={f.title} className={cx(i === 2 ? 'guess' : 'proven', 'p-5')}>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <ul className="mt-3 space-y-3">{f.items.map((x) => <li key={x} className="leading-snug">{x}</li>)}</ul>
              {i === 2 && <p className="mt-4 text-sm text-mist-600">Still guesses. These need their own test.</p>}
            </div>
          ))}
        </div>
      )}
      {tab === 'activity' && (
        <SortActivity
          id="obs-int"
          title="Observation or interpretation?"
          categories={['Observation', 'Interpretation']}
          items={[
            { text: 'Five of ten players said they phone grounds to check for a free slot.', answer: 'Observation', why: 'It reports what people said, with a count.' },
            { text: 'Players would switch to an app immediately.', answer: 'Interpretation', why: 'Nobody did this. It is a prediction built on top of the data.' },
            { text: 'Player 8 has a fixed weekly slot and reports no problem.', answer: 'Observation', why: 'It is a direct record of one interview.' },
            { text: 'Phone booking is outdated.', answer: 'Interpretation', why: 'It is a judgement. Two people could look at the same data and disagree.' },
          ]}
        />
      )}
      <p className="border-l-4 border-orange-500 pl-4 text-sm leading-relaxed sm:text-base">
        Ten interviews give initial evidence. They do not prove that the whole market has the same needs.
      </p>
    </div>
  )
}

// ---------- 13 ----------

const DECISIONS = [
  { name: 'Continue', icon: TrendingUp, text: 'The collected evidence supports the main customer and problem assumptions.', next: 'Next: test the solution with a prototype.' },
  { name: 'Refine', icon: SlidersHorizontal, text: 'The problem exists, but the target customer or proposed solution requires changes.', next: 'Next: adjust, then interview the new segment.' },
  { name: 'Pivot', icon: Compass, text: 'The original assumptions are not supported, and a significantly different direction should be explored.', next: 'Next: follow the stronger problem you heard about.' },
]

export const Slide13 = () => (
  <div className="space-y-6">
    <div className="grid gap-4 md:grid-cols-3">
      {DECISIONS.map(({ name, icon: Icon, text, next }) => (
        <div key={name} className="proven p-5">
          <Icon className="size-7 text-orange-700" aria-hidden />
          <h3 className="mt-3 text-2xl font-semibold">{name}</h3>
          <p className="mt-2 leading-relaxed">{text}</p>
          <p className="mt-3 text-sm text-mist-600">{next}</p>
        </div>
      ))}
    </div>
    <SortActivity
      id="decide"
      title="What should this team do?"
      categories={['Continue', 'Refine', 'Pivot']}
      items={[
        { text: 'A team planned a stock app for small shops. Nine owners were interviewed. Eight said stock is easy to manage by eye, and none could recall a recent stock problem. Seven raised customer credit instead.', answer: 'Pivot', why: 'The stock assumption is not supported at all, and a different problem came up again and again. Credit is a new direction that needs its own interviews.' },
        { text: 'A team believes freelancers struggle with late payments. Eight of ten described a late payment in the last month, and six already pay for a tool or take advances to deal with it.', answer: 'Continue', why: 'The right people have the problem often and already spend effort on it. The next step is to test a solution.' },
        { text: 'A team built its idea for all university students. Of ten interviewed, only the four who travel from outside the city have serious bus problems, and they have them every week.', answer: 'Refine', why: 'The problem is real, but the segment is too wide. Focus on students who commute long distances.' },
      ]}
    />
  </div>
)

// ---------- 14 ----------

const STEPS = ['Pair with another student.', 'Select one business idea.', 'Identify the target customer.', 'Prepare interview questions.', 'One student acts as the entrepreneur, the other as the potential customer.', 'Swap roles after three minutes.', 'Record answers in the interview workspace.']

export const Slide14 = () => {
  const navigate = useNavigate()
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-baseline gap-4 text-lg leading-snug">
            <span className="w-6 shrink-0 text-right font-semibold tabular-nums text-orange-700">{i + 1}</span> {s}
          </li>
        ))}
      </ol>
      <div className="flex flex-col justify-center rounded-xl bg-navy-900 p-6 text-white sm:p-8">
        <div className="flex items-center justify-center gap-4 text-center sm:gap-6">
          <div><p className="text-4xl font-semibold sm:text-5xl">3:00</p><p className="mt-1 text-sm text-navy-200">First interviewer</p></div>
          <Repeat className="size-7 shrink-0 text-orange-500" aria-label="then swap" />
          <div><p className="text-4xl font-semibold sm:text-5xl">3:00</p><p className="mt-1 text-sm text-navy-200">Swap roles</p></div>
        </div>
        <button type="button" className="btn btn-primary mt-8 min-h-14 text-lg" onClick={() => navigate('/playground')}>
          <Play className="size-5" /> Start Mock Interview
        </button>
        <p className="mt-4 text-center text-sm leading-relaxed text-navy-200">No partner? Choose a fictional customer inside the workspace.</p>
      </div>
    </div>
  )
}

// ---------- 15 ----------

const TASKS = [
  'Identify your target customer', 'Document your assumptions', 'Select suitable data collection methods', 'Prepare unbiased interview questions',
  'Interview at least 5–10 actual potential customers', 'Collect and analyse the responses', 'Identify which assumptions are supported or challenged',
  'Decide whether to continue, refine or pivot', 'Submit a customer validation report',
]

export const Slide15 = () => {
  const navigate = useNavigate()
  const [done, setDone] = useActivity<number[]>('assignment', [])
  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="mb-4 text-navy-200">Mock interviews are for practice only. Now find the real evidence. Tick each task as your team completes it.</p>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {TASKS.map((t, i) => (
            <li key={t}>
              <label className="flex min-h-12 cursor-pointer items-center gap-3 py-1.5 leading-snug">
                <input type="checkbox" className="size-5 shrink-0 accent-orange-500" checked={done.includes(i)} onChange={() => setDone(done.includes(i) ? done.filter((n) => n !== i) : [...done, i])} />
                <span className={cx(done.includes(i) && 'text-navy-300 line-through')}>{t}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-navy-200" role="status">{done.length} of {TASKS.length} done</p>
      </div>
      <div className="flex flex-col justify-center rounded-xl bg-orange-500 p-6 text-navy-950 sm:p-8">
        <p className="text-xl font-medium leading-snug sm:text-2xl">Your business idea is a hypothesis. Your customers provide the evidence.</p>
        <p className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Validate before you build.</p>
        <button type="button" className="btn btn-dark mt-8 w-fit" onClick={() => navigate('/validation')}>
          Start real validation <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
