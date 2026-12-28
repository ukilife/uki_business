import { useState, type ReactNode } from 'react'
import { ArrowRight, Check, StickyNote as NoteIcon } from 'lucide-react'
import { ChoiceQuestion, SortActivity } from '@/components/activities'
import { Feedback, Field } from '@/components/ui'
import { ACTIVITY_OR_RESOURCE, CHANNEL_OR_RELATIONSHIP, FEATURES, GET_KEEP_GROW, PARTS, REVENUE_MODELS, VPC, WHY_PARTNERS, blockOf } from '@/content/bmc'
import { lessonNotes, syncBlock, valueStatement } from '@/lib/bmc'
import { cx } from '@/lib/utils'
import { updateBmc, useStore } from '@/store/store'
import type { BlockId } from '@/types'
import { ActivityBoard, JourneyBuilder, PartnerBoard, ResourceBoard } from './Boards'
import { BLOCK_ICONS, partInk, partStyle } from './CanvasGrid'
import { CostCalculator, RevenueCalculator } from './Money'
import type { Go } from './steps'

const AnswerField = ({ block, field, rows = 2 }: { block: BlockId; field: { key: string; label: string; hint?: string }; rows?: number }) => {
  const key = `${block}.${field.key}`
  const value = useStore((s) => s.bmc.answers[key] ?? '')
  return <Field label={field.label} hint={field.hint} rows={rows} value={value} onChange={(v) => updateBmc((b) => ({ answers: { ...b.answers, [key]: v } }))} />
}

const Compare = ({ rows }: { rows: [string, string, string][] }) => (
  <dl className="grid gap-4 md:grid-cols-2">{rows.map(([term, text, example]) => <div key={term} className="rounded-xl bg-mist-100 p-4"><dt className="font-semibold">{term}</dt><dd className="mt-1 leading-relaxed">{text}</dd><dd className="mt-2 text-sm text-mist-600">{example}</dd></div>)}</dl>
)

/** Teaching material that only one block needs. */
const EXTRA: Partial<Record<BlockId, ReactNode>> = {
  value: (
    <table className="w-full text-left">
      <caption className="mb-3 text-left text-lg font-semibold">Turn features into benefits</caption>
      <thead><tr className="border-b-2 border-navy-900 text-sm"><th className="py-2 pr-4 font-medium text-mist-600">Feature: what it has</th><th className="py-2 font-medium text-mist-600">Benefit: what changes for the customer</th></tr></thead>
      <tbody className="divide-y divide-mist-200">{FEATURES.map(([f, b]) => <tr key={f}><td className="py-3 pr-4 align-top">{f}</td><td className="py-3 align-top font-medium">{b}</td></tr>)}</tbody>
    </table>
  ),
  relationships: (
    <div className="space-y-6">
      <dl className="grid gap-4 md:grid-cols-3">{GET_KEEP_GROW.map(([n, text, ex]) => <div key={n} className="border-t-4 border-orange-500 bg-mist-100 p-4"><dt className="text-xl font-semibold">{n}</dt><dd>{text}</dd><dd className="mt-2 text-sm text-mist-600">{ex}</dd></div>)}</dl>
      <div><h3 className="mb-3 text-lg font-semibold">Channels and relationships are different</h3><Compare rows={[['Channels', 'How the business reaches and delivers value to customers.', 'The booking app'], ['Customer relationships', 'The type of interaction maintained with them.', 'Helping a new owner set up the app']]} /></div>
      <SortActivity id="bmc-sort-relationship" title="Channel or relationship?" items={CHANNEL_OR_RELATIONSHIP} categories={['Channel', 'Relationship']} />
    </div>
  ),
  partners: (
    <div><h3 className="text-lg font-semibold">Why work with partners?</h3><ul className="mt-3 grid list-disc gap-x-8 gap-y-1.5 pl-5 marker:text-navy-500 sm:grid-cols-2">{WHY_PARTNERS.map((w) => <li key={w}>{w}</li>)}</ul></div>
  ),
  resources: (
    <div className="space-y-6">
      <div><h3 className="mb-3 text-lg font-semibold">Activities and resources are different</h3><Compare rows={[['Key activities', 'What the business does.', 'Testing the booking software'], ['Key resources', 'What the business needs to perform those activities.', 'A developer and test devices']]} /></div>
      <SortActivity id="bmc-sort-resource" title="Activity or resource?" items={ACTIVITY_OR_RESOURCE} categories={['Activity', 'Resource']} />
    </div>
  ),
}

const ValueTools = () => {
  const statement = useStore((s) => valueStatement(s.bmc))
  return (
    <>
      <div className="guess p-5" aria-live="polite">
        <p className="text-sm text-mist-600">Your value proposition statement</p>
        <p className="mt-2 text-xl font-semibold leading-snug [overflow-wrap:anywhere]">{statement || 'For [customer segment] who experiences [problem], our [product or service] provides [main benefit], unlike [existing alternative].'}</p>
        {!statement && <p className="mt-2 text-sm text-mist-600">It appears when your primary customer segment and the first four answers above are filled in.</p>}
      </div>
      <section aria-labelledby="vpc-title" className="space-y-4">
        <div><h3 id="vpc-title" className="text-lg font-semibold">Check the fit</h3><p className="mt-1 max-w-2xl text-sm leading-relaxed text-mist-600">Fill in the customer side first, using what customers told you. Each pain reliever should match a real pain. Based on the Value Proposition Canvas by Strategyzer.</p></div>
        <div className="grid gap-4 lg:grid-cols-2">
          {VPC.map((side) => <div key={side.title} className="panel space-y-4 p-4 sm:p-5"><h4 className="font-semibold">{side.title}</h4>{side.fields.map((f) => <AnswerField key={f.key} block="value" field={f} />)}</div>)}
        </div>
      </section>
    </>
  )
}

const RevenueModels = () => {
  const picked = useStore((s) => s.bmc.revenueModels)
  return (
    <section aria-labelledby="models-title">
      <h3 id="models-title" className="text-lg font-semibold">Which revenue models could you use?</h3>
      <p className="mt-1 text-sm text-mist-600">Select one or two to begin with.</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {REVENUE_MODELS.map((m) => {
          const on = picked.includes(m.id)
          return (
            <li key={m.id}>
              <label className={cx('flex h-full cursor-pointer gap-3 rounded-xl border-2 p-4', on ? 'border-orange-500 bg-orange-50' : 'border-mist-300 bg-white hover:border-navy-500')}>
                <input type="checkbox" className="mt-1 size-4 shrink-0 accent-navy-900" checked={on} onChange={() => updateBmc(() => ({ revenueModels: on ? picked.filter((x) => x !== m.id) : [...picked, m.id] }))} />
                <span><span className="font-semibold">{m.name}</span><span className="mt-1 block text-sm leading-relaxed">{m.example}</span><span className="mt-1 block text-sm leading-relaxed text-mist-600">Suits: {m.suits.charAt(0).toLowerCase() + m.suits.slice(1)}</span></span>
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const BOARD: Partial<Record<BlockId, ReactNode>> = {
  channels: <JourneyBuilder />, activities: <ActivityBoard />, partners: <PartnerBoard />, resources: <ResourceBoard />,
}

const SaveBar = ({ block, go }: { block: BlockId; go: Go }) => {
  const bmc = useStore((s) => s.bmc)
  const [message, setMessage] = useState('')
  const sync = syncBlock(bmc, block)
  const ready = lessonNotes(bmc, block).length
  const save = () => {
    updateBmc((b) => ({ notes: syncBlock(b, block).notes }))
    const parts = [sync.added && `${sync.added} added`, sync.updated && `${sync.updated} updated`, sync.removed && `${sync.removed} removed`].filter(Boolean).join(', ')
    setMessage(`Canvas notes: ${parts}.${sync.kept ? ` ${sync.kept} kept as you edited ${sync.kept === 1 ? 'it' : 'them'} on the canvas.` : ''}`)
  }
  return (
    <div className="proven flex flex-wrap items-center gap-3 p-4">
      <p className="min-w-0 flex-1 basis-60 text-sm leading-relaxed">
        {sync.changed ? 'Your answers are saved here. Send them to your canvas as sticky notes when you are ready.' : ready ? <span className="flex items-center gap-2 font-medium"><Check className="size-4 text-good-600" aria-hidden /> This block is up to date on your canvas.</span> : 'Answer at least one question to create canvas notes.'}
      </p>
      <button type="button" className="btn btn-primary" disabled={!sync.changed} onClick={save}><NoteIcon className="size-4" /> Save to my canvas</button>
      <button type="button" className="btn btn-outline" onClick={() => go('canvas')}>View canvas <ArrowRight className="size-4" /></button>
      {message && <div className="w-full"><Feedback key={message} tone="good">{message}</Feedback></div>}
    </div>
  )
}

export const BlockLesson = ({ id, go }: { id: BlockId; go: Go }) => {
  const b = blockOf(id)
  const Icon = BLOCK_ICONS[id]
  const first = b.n === 1 || b.n === 6
  return (
    <div className="space-y-12">
      {first && <p className={cx('rounded-xl border-l-4 p-5', b.part === 'outer' ? 'border-orange-500 bg-orange-50' : 'border-navy-600 bg-navy-100')}><span className="text-sm font-medium">{PARTS[b.part].name}</span><span className="mt-1 block text-xl font-semibold leading-snug">{PARTS[b.part].question}</span></p>}
      <section className="space-y-5">
        <div className="flex gap-4">
          <span className={cx('flex size-14 shrink-0 items-center justify-center rounded-xl border', partStyle(b.part), partInk(b.part))}><Icon className="size-7" aria-hidden /></span>
          <div><p className="text-2xl font-semibold leading-snug sm:text-3xl">{b.question}</p><p className="mt-2 max-w-3xl text-lg leading-relaxed text-mist-600">{b.explain}</p></div>
        </div>
        <p className={cx('max-w-4xl rounded-xl border p-4 leading-relaxed', partStyle(b.part))}><strong className="font-semibold">Example.</strong> {b.example}</p>
      </section>
      <section aria-labelledby="topics-title">
        <h3 id="topics-title" className="text-lg font-semibold">{b.topicsTitle}</h3>
        <dl className="mt-3 grid gap-x-10 md:grid-cols-2">{b.topics.map(([name, text]) => <div key={name} className="border-t border-mist-200 py-3"><dt className="font-semibold">{name}</dt><dd className="mt-0.5 text-sm leading-relaxed text-mist-600">{text}</dd></div>)}</dl>
      </section>
      {EXTRA[id]}
      <ChoiceQuestion key={id} id={`bmc-check-${id}`} question={b.check.question} choices={b.check.choices} />
      <section aria-label="Your turn" className="space-y-8 border-t-4 border-navy-900 pt-6">
        <h3 className="text-2xl font-semibold">Your turn</h3>
        {id === 'revenue' && <RevenueModels />}
        {b.fields.length > 0 && <div className="grid gap-5 lg:grid-cols-2">{b.fields.map((f) => <AnswerField key={f.key} block={id} field={f} />)}</div>}
        {b.fields.some((f) => f.key === 'evidence') && <p className="text-sm text-mist-600">Evidence stays with your lesson answers and report. On the canvas, use the note labels to show which notes it supports.</p>}
        {id === 'value' && <ValueTools />}
        {BOARD[id]}
        {id === 'revenue' && <RevenueCalculator />}
        {id === 'costs' && <CostCalculator />}
        <SaveBar key={id} block={id} go={go} />
      </section>
    </div>
  )
}
