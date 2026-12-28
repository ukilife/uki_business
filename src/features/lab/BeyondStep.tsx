import { Field } from '@/components/ui'
import { ADVANTAGES, WRAPPER_PROMPTS } from '@/content/ideaLab'
import { cx } from '@/lib/utils'
import { updateLab, useStore } from '@/store/store'
import type { IdeaLab } from '@/types'

const PARTS = [
  ['For', 'small tourism businesses'],
  ['Does', 'answers guests in several languages'],
  ['Connects to', 'booking information and frequently asked questions'],
]

export const BeyondStep = () => {
  const { ideas, strength } = useStore((s) => s.lab)
  const set = (p: Partial<IdeaLab['strength']>) => updateLab((l) => ({ strength: { ...l.strength, ...p } }))
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="max-w-3xl leading-relaxed text-mist-600">An AI wrapper is a basic screen around someone else’s AI model. It is quick to build and just as quick to copy. A business adds something that customers cannot get from the model alone.</p>
        <div className="grid gap-4 md:grid-cols-[1fr_1.6fr]">
          <div className="guess p-5"><p className="text-sm text-mist-600">Basic idea</p><p className="mt-2 text-xl font-semibold">An AI chatbot</p><p className="mt-3 text-sm leading-relaxed text-mist-600">For anyone, about anything. Customers already have several free ones.</p></div>
          <div className="proven p-5">
            <p className="text-sm text-mist-600">Stronger business idea</p>
            <p className="mt-2 text-xl font-semibold leading-snug">A multilingual customer support assistant for small tourism businesses</p>
            <dl className="mt-3 space-y-1.5 text-sm">{PARTS.map(([k, v]) => <div key={k} className="grid grid-cols-[6.5rem_1fr]"><dt className="text-mist-600">{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="mt-3 text-sm text-mist-600">Stronger, but it still needs customer evidence.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="adv-title">
        <h3 id="adv-title" className="text-lg font-semibold">Where could your advantage come from?</h3>
        <p className="mt-1 text-sm text-mist-600">Select the ones you could realistically build. Two or three strong ones are better than nine weak ones.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((a) => {
            const on = strength.advantages.includes(a.id)
            return (
              <li key={a.id}>
                <label className={cx('flex h-full cursor-pointer gap-3 rounded-xl border-2 p-4', on ? 'border-orange-500 bg-orange-50' : 'border-mist-300 bg-white hover:border-navy-500')}>
                  <input type="checkbox" className="mt-1 size-4 shrink-0 accent-navy-900" checked={on} onChange={() => set({ advantages: on ? strength.advantages.filter((x) => x !== a.id) : [...strength.advantages, a.id] })} />
                  <span><span className="font-semibold leading-snug">{a.name}</span><span className="mt-1 block text-sm leading-relaxed text-mist-600">{a.ask}</span></span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>
      <section aria-labelledby="strong-title">
        <h3 id="strong-title" className="text-lg font-semibold">Strengthen your own idea</h3>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <label htmlFor="strong-idea" className="mb-1.5 block text-sm font-medium">Idea to strengthen <span className="font-normal text-mist-500">(optional)</span></label>
            <select id="strong-idea" className="input" disabled={!ideas.length} value={ideas.some((i) => i.id === strength.ideaId) ? strength.ideaId : ''} onChange={(e) => set({ ideaId: e.target.value })}>
              <option value="">{ideas.length ? 'Choose a saved idea' : 'Save an idea in activity 5 first'}</option>
              {ideas.map((i) => <option key={i.id} value={i.id}>{i.name || i.statement}</option>)}
            </select>
          </div>
          {WRAPPER_PROMPTS.map((p) => <Field key={p.key} className={p.key === 'stronger' ? 'lg:col-span-2' : undefined} label={p.label} rows={3} value={strength[p.key]} onChange={(v) => set({ [p.key]: v })} />)}
        </div>
      </section>
    </div>
  )
}
