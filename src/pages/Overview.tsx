import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { DataControls } from '@/components/DataControls'
import { IdeaToEvidence } from '@/components/Illustrations'
import { KindBadge } from '@/components/ui'
import { SESSION_MINUTES, SLIDES } from '@/slides'
import { cx } from '@/lib/utils'
import { useStore } from '@/store/store'

const OUTCOMES = [
  'Separate what you know from what you assume',
  'Name one specific customer and problem',
  'Choose a suitable way to collect data',
  'Ask questions that do not lead the answer',
  'Use evidence to continue, refine or pivot',
]

const FACILITATION = [
  'Open the presentation in fullscreen (F) and move with the arrow keys.',
  'Start the session timer under the slides. It shows whether you are ahead or behind.',
  'Presenter notes open with N. Each slide has a question to ask the class.',
  'At slide 14, students open the mock interview on their own devices.',
]

export const Overview = () => {
  const view = useStore((s) => s.view)
  const slide = useStore((s) => s.slide)
  const mocks = useStore((s) => s.mockInterviews.length)
  const reals = useStore((s) => s.real.interviews.length)
  const planned = useStore((s) => s.real.plan.plannedParticipants)

  const pages = [
    { to: '/presentation', title: 'Interactive presentation', text: 'Fifteen short slides with polls, sorting activities and examples.', status: slide > 0 ? `Continue from slide ${slide + 1}` : '15 slides', style: 'panel' },
    { to: '/playground', title: 'Customer interview playground', text: 'Prepare questions, run a three-minute mock interview and reflect on it.', status: `${mocks} submitted`, style: 'guess', kind: 'mock' as const },
    { to: '/validation', title: 'Real customer validation', text: 'Plan your research, record actual interviews and see the results.', status: `${reals} of ${planned} interviews`, style: 'proven', kind: 'real' as const },
    { to: '/report', title: 'Validation report', text: 'Check what is complete, preview and download your PDF.', status: 'Two report types', style: 'panel' },
  ]

  return (
    <div className="space-y-14">
      <section className="grid items-center gap-8 rounded-2xl bg-navy-900 p-6 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:p-14">
        <div>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Validate Before You Build</h1>
          <p className="mt-4 text-lg text-navy-200 sm:text-xl">Testing business ideas with real customers. A {SESSION_MINUTES}-minute session.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/presentation" className="btn btn-primary min-h-12 px-6 text-base">
              {slide > 0 ? 'Continue the session' : 'Start the session'} <ArrowRight className="size-5" />
            </Link>
            <Link to="/playground" className="btn min-h-12 border border-navy-300 px-6 text-base hover:bg-navy-800">Go to the mock interview</Link>
          </div>
        </div>
        <IdeaToEvidence className="w-full text-navy-200" />
      </section>

      <section aria-labelledby="pages-title">
        <h2 id="pages-title" className="text-2xl font-semibold tracking-tight">Where would you like to go?</h2>
        <p className="mt-1 text-mist-600">You can open any activity directly. The slides are not required first.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {pages.map((p) => (
            <Link key={p.to} to={p.to} className={cx(p.style, 'group flex flex-col p-5 transition-colors hover:bg-navy-50 sm:p-6')}>
              {p.kind && <span className="mb-3"><KindBadge kind={p.kind} /></span>}
              <span className="text-lg font-semibold">{p.title}</span>
              <span className="mt-1 leading-relaxed text-mist-600">{p.text}</span>
              <span className="mt-auto flex items-center justify-between pt-5 text-sm font-medium">
                {p.status} <ArrowRight className="size-5 text-orange-700 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-mist-600">
          Dashed outlines mark guesses and practice. Solid outlines mark real evidence. The two are never mixed in a report.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">{view === 'instructor' ? 'Running the session' : 'What you will be able to do'}</h2>
        <ul className="mt-5 grid gap-x-10 gap-y-3 lg:grid-cols-2">
          {(view === 'instructor' ? FACILITATION : OUTCOMES).map((o) => <li key={o} className="border-l-4 border-orange-500 pl-4 leading-relaxed">{o}</li>)}
        </ul>
      </section>

      {view === 'instructor' && (
        <section aria-labelledby="plan-title">
          <h2 id="plan-title" className="text-2xl font-semibold tracking-tight">Slide plan</h2>
          <div className="panel mt-5 overflow-x-auto">
            <table className="w-full min-w-[38rem] text-left text-sm">
              <thead className="bg-mist-100"><tr><th className="px-4 py-3 font-medium">Slide</th><th className="px-4 py-3 font-medium">Time</th><th className="px-4 py-3 font-medium">Ask the class</th></tr></thead>
              <tbody className="divide-y divide-mist-200">
                {SLIDES.map((s, i) => (
                  <tr key={s.title}><td className="px-4 py-3 font-medium">{i + 1}. {s.title}</td><td className="whitespace-nowrap px-4 py-3">{s.minutes} min</td><td className="px-4 py-3 text-mist-600">{s.ask}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <DataControls />
    </div>
  )
}
