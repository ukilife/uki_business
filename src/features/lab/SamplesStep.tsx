import { useId } from 'react'
import { ArrowRight, Check, ExternalLink, RotateCcw, Save } from 'lucide-react'
import { Picker } from '@/components/activities'
import { KindBadge } from '@/components/ui'
import { CROWDED, SAMPLE_IDEAS, SAMPLES_CHECKED, type SampleIdea } from '@/content/sampleIdeas'
import { customersNeeded } from '@/lib/ideas'
import { newId } from '@/lib/utils'
import { updateLab, useActivity, useStore } from '@/store/store'
import type { LabStep } from './steps'

const SourceLink = ({ name, url }: { name: string; url: string }) => (
  <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium underline decoration-mist-300 underline-offset-4 hover:decoration-navy-900">{name} <ExternalLink className="size-3.5" aria-label="opens in a new tab" /></a>
)

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div><dt className="text-sm font-semibold">{label}</dt><dd className="mt-1 leading-relaxed text-mist-600">{children}</dd></div>
)

const AmountField = ({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) => {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} type="number" min={0} step={500} inputMode="numeric" className="input" value={value || ''} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} />
    </div>
  )
}

const BreakEven = ({ idea }: { idea: SampleIdea }) => {
  const { unit, ...start } = idea.money
  const [m, setM] = useActivity(`lab-money-${idea.id}`, start)
  const needed = customersNeeded(m)
  return (
    <section aria-label="Break-even calculator" className="space-y-4 rounded-xl bg-mist-100 p-4">
      <div><h4 className="font-semibold">Could it pay for itself?</h4><p className="mt-1 text-sm text-mist-600">Rupees per month. These starting numbers are invented for practice. Replace them with what you learn from real people.</p></div>
      <div className="grid items-end gap-4 sm:grid-cols-3">
        <AmountField label="Income from each" value={m.price} onChange={(price) => setM({ ...m, price })} />
        <AmountField label="Cost to serve each" value={m.cost} onChange={(cost) => setM({ ...m, cost })} />
        <AmountField label="Fixed costs, including pay" value={m.fixed} onChange={(fixed) => setM({ ...m, fixed })} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-lg font-semibold">{needed === null ? 'Each one costs as much as it earns, so this can never break even.' : `Break even at ${needed.toLocaleString('en')} ${unit}.`}</p>
        <button type="button" className="btn btn-ghost" onClick={() => setM(start)}><RotateCcw className="size-4" /> Reset numbers</button>
      </div>
    </section>
  )
}

export const SamplesStep = ({ goTo }: { goTo: (s: LabStep) => void }) => {
  const ideas = useStore((s) => s.lab.ideas)
  const isSaved = (x: SampleIdea) => ideas.some((i) => i.customer === x.customer && i.problem === x.problem && i.capability === x.capability)
  const save = ({ name, statement, customer, problem, capability }: SampleIdea) =>
    updateLab((l) => ({ ideas: [...l.ideas, { id: newId(), name, statement, customer, problem, capability, observationId: '', serious: null, reach: null, know: null }] }))

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="max-w-3xl leading-relaxed text-mist-600">Eight ideas shaped around Sri Lankan customers. Each has someone who could pay, a reason to use AI and a cheap first test. None has been validated. Use them to learn the pattern, then change them or challenge them.</p>
        <Picker
          id="lab-sample"
          label="Sample ideas"
          items={SAMPLE_IDEAS}
          icon={(x) => (isSaved(x) ? <Check className="size-4 shrink-0" aria-label="Saved" /> : null)}
          render={(x) => (
            <div className="space-y-6">
              <div><KindBadge kind="idea" /><h3 className="mt-3 text-2xl font-semibold">{x.name}</h3><p className="mt-1 max-w-2xl text-lg leading-snug">{x.pitch}</p></div>
              <p className="max-w-2xl border-l-4 border-orange-500 pl-4 leading-relaxed">{x.scene}</p>
              <dl className="grid gap-5 sm:grid-cols-2">
                <Fact label="Who pays">{x.payer}</Fact>
                <Fact label="What AI does">{x.ai}</Fact>
                <Fact label="What already exists">{x.exists} <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-navy-900">{x.sources.map((s) => <SourceLink key={s.url} {...s} />)}</span></Fact>
                <Fact label="What makes it different">{x.different}</Fact>
                <Fact label="What could be hard to copy">{x.advantage}</Fact>
                <Fact label="Main risk">{x.risk}</Fact>
              </dl>
              <BreakEven key={x.id} idea={x} />
              <dl className="guess grid gap-5 p-4 sm:grid-cols-2">
                <Fact label="This must be true">{x.mustBeTrue}</Fact>
                <Fact label="Test it first without AI">{x.firstTest}</Fact>
              </dl>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" disabled={isSaved(x)} onClick={() => save(x)}><Save className="size-4" /> {isSaved(x) ? 'Saved to your ideas' : 'Save to my ideas'}</button>
                {isSaved(x) && <button type="button" className="btn btn-outline" onClick={() => goTo('ideas')}>Edit and compare <ArrowRight className="size-4" /></button>}
              </div>
            </div>
          )}
        />
        <p className="text-sm text-mist-600">“What already exists” comes from a short web search in {SAMPLES_CHECKED}. Search again before you rely on it.</p>
      </div>
      <section aria-labelledby="crowded-title">
        <h3 id="crowded-title" className="text-lg font-semibold">Popular ideas that are already taken</h3>
        <p className="mt-1 text-sm text-mist-600">You can still enter these markets, but you need a clear reason for customers to switch.</p>
        <ul className="mt-4 divide-y divide-mist-200 border-y border-mist-200">
          {CROWDED.map((c) => (
            <li key={c.name} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[17rem_1fr_auto]"><p className="font-semibold">{c.name}</p><p className="leading-relaxed text-mist-600">{c.text}</p><p className="text-sm"><SourceLink {...c.source} /></p></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
