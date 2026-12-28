import { ArrowDown, ArrowRight, Check, CircleHelp, TriangleAlert } from 'lucide-react'
import { Chips } from '@/components/ui'
import { BLOCKS, REVIEW_ANSWERS, REVIEW_QUESTIONS } from '@/content/bmc'
import { checkModel, type Finding } from '@/lib/bmc'
import { cx } from '@/lib/utils'
import { updateBmc, useStore } from '@/store/store'
import { BlockTitle, NotesView, partStyle } from './CanvasGrid'
import type { Go } from './steps'

const LEVEL = {
  fix: { title: 'Fix these first', icon: TriangleAlert, style: 'text-bad-600' },
  look: { title: 'Look into these', icon: CircleHelp, style: 'text-orange-700' },
  ok: { title: 'These fit together', icon: Check, style: 'text-good-600' },
} as const

const Findings = ({ items, go }: { items: Finding[]; go: Go }) => (
  <div className="space-y-8">
    {(['fix', 'look', 'ok'] as const).map((level) => {
      const list = items.filter((f) => f.level === level)
      const { title, icon: Icon, style } = LEVEL[level]
      return list.length > 0 && (
        <section key={level} aria-label={title}>
          <h3 className="flex items-center gap-2 text-lg font-semibold"><Icon className={cx('size-5', style)} aria-hidden /> {title} ({list.length})</h3>
          <ul className="mt-3 divide-y divide-mist-200 border-y border-mist-200">
            {list.map((f) => (
              <li key={f.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
                <div className="min-w-0 flex-1 basis-72"><p className="font-semibold [overflow-wrap:anywhere]">{f.title}</p><p className="text-sm leading-relaxed text-mist-600">{f.text}</p></div>
                {level !== 'ok' && <button type="button" className="btn btn-ghost" onClick={() => go(f.block)}>{BLOCKS.find((b) => b.id === f.block)!.name} <ArrowRight className="size-4" /></button>}
              </li>
            ))}
          </ul>
        </section>
      )
    })}
  </div>
)

export const Checker = ({ go }: { go: Go }) => {
  const findings = checkModel(useStore((s) => s.bmc))
  return (
    <div className="space-y-8">
      <p className="max-w-3xl leading-relaxed text-mist-600">These checks compare your blocks with each other using fixed rules. This is not AI, and it cannot tell you if the business will succeed. Only customers can do that.</p>
      <Findings items={findings} go={go} />
    </div>
  )
}

export const OuterReview = ({ go }: { go: Go }) => {
  const bmc = useStore((s) => s.bmc)
  const outer = BLOCKS.slice(0, 5)
  const issues = checkModel(bmc).filter((f) => f.level !== 'ok' && outer.some((b) => b.id === f.block))
  const guesses = bmc.notes.filter((n) => outer.some((b) => b.id === n.block) && n.status !== 'supported').length
  return (
    <div className="space-y-12">
      <section>
        <p className="max-w-3xl leading-relaxed text-mist-600">Read the five blocks as one story. A customer has a problem, you offer value, you reach them, you keep them, and they pay.</p>
        <ol className="mt-5 flex flex-col lg:flex-row">
          {outer.map((b, i) => (
            <li key={b.id} className="flex min-w-0 flex-1 flex-col items-center lg:flex-row">
              <div className={cx('w-full min-w-0 space-y-3 self-stretch rounded-xl border p-3 text-sm', partStyle(b.part))}>
                <button type="button" className="text-left underline-offset-4 hover:underline" onClick={() => go(b.id)}><BlockTitle block={b} /></button>
                <NotesView notes={bmc.notes} block={b.id} empty="No notes yet" />
              </div>
              {i < 4 && <><ArrowRight className="hidden size-5 shrink-0 text-orange-700 lg:block" aria-hidden /><ArrowDown className="my-1 size-5 shrink-0 text-orange-700 lg:hidden" aria-hidden /></>}
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="rq-title">
        <h3 id="rq-title" className="text-lg font-semibold">Answer honestly</h3>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          {REVIEW_QUESTIONS.map((q, i) => <Chips key={q} label={q} options={REVIEW_ANSWERS.map((value) => ({ value, label: value }))} value={bmc.answers[`review.${i}`] ?? ''} onChange={(v) => updateBmc((x) => ({ answers: { ...x.answers, [`review.${i}`]: v } }))} />)}
        </div>
      </section>
      <section aria-labelledby="inv-title">
        <h3 id="inv-title" className="text-2xl font-semibold">Areas to investigate</h3>
        <p className="mb-5 mt-1 text-mist-600">{guesses ? `${guesses} of your customer-facing notes are not yet supported by evidence.` : bmc.notes.length ? 'Every customer-facing note is marked as supported.' : 'Save your lesson answers to the canvas to review them here.'}</p>
        <Findings items={issues} go={go} />
      </section>
    </div>
  )
}
