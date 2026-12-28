import type { ReactNode } from 'react'
import { ArrowDown, ArrowRight, Plus, Trash2 } from 'lucide-react'
import { Chips, ConfirmButton, Field, NumberField, SelectField } from '@/components/ui'
import { ACTIVITY_GROUPS, ACTIVITY_LEVELS, PARTNER_STATUS, PRIORITIES, RESOURCE_GROUPS, RESOURCE_STATUS, STAGES } from '@/content/bmc'
import { cx } from '@/lib/utils'
import { emptyActivity, emptyPartner, emptyResource } from '@/store/defaults'
import { updateBmc, useStore } from '@/store/store'
import type { BmcActivity, BmcPartner, BmcResource } from '@/types'

const options = (list: string[]) => list.map((value) => ({ value, label: value }))

interface BoardProps<T> { title: string; text: string; noun: string; rows: T[]; name: (r: T) => string; save: (rows: T[]) => void; make: () => T; children: (row: T, set: (p: Partial<T>) => void) => ReactNode }

const Board = <T extends { id: string }>({ title, text, noun, rows, name, save, make, children }: BoardProps<T>) => (
  <section aria-label={title} className="space-y-4">
    <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 max-w-2xl text-sm leading-relaxed text-mist-600">{text}</p></div>
    <ul className="space-y-4">
      {rows.map((r, i) => (
        <li key={r.id} aria-label={`${noun} ${i + 1}`} className="panel p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-semibold [overflow-wrap:anywhere]">{name(r).trim() || `New ${noun}`}</p>
            {name(r).trim()
              ? <ConfirmButton className="btn-icon text-bad-600" ariaLabel={`Delete ${noun} ${i + 1}`} title={`Delete this ${noun}?`} message="It is removed from the lesson. Its note leaves the canvas the next time you save this block to the canvas." confirmLabel="Delete" onConfirm={() => save(rows.filter((x) => x.id !== r.id))}><Trash2 className="size-4" /></ConfirmButton>
              : <button type="button" className="btn-icon text-bad-600" aria-label={`Delete ${noun} ${i + 1}`} onClick={() => save(rows.filter((x) => x.id !== r.id))}><Trash2 className="size-4" /></button>}
          </div>
          {children(r, (p) => save(rows.map((x) => (x.id === r.id ? { ...x, ...p } : x))))}
        </li>
      ))}
    </ul>
    <button type="button" className="btn btn-outline" onClick={() => save([...rows, make()])}><Plus className="size-4" /> Add {/^[aeiou]/.test(noun) ? 'an' : 'a'} {noun}</button>
  </section>
)

export const ActivityBoard = () => (
  <Board<BmcActivity> title="Your key activities" noun="activity" text="List the work your business must do. Try to cover each area, then decide what is truly essential." rows={useStore((s) => s.bmc.activities)} name={(r) => r.text} make={emptyActivity} save={(activities) => updateBmc(() => ({ activities }))}>
    {(r, set) => (
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Activity" required value={r.text} onChange={(text) => set({ text })} />
        <SelectField label="Area" value={r.group} options={ACTIVITY_GROUPS} onChange={(group) => set({ group })} />
        <Chips label="How important is it?" options={options(ACTIVITY_LEVELS)} value={r.level} onChange={(level) => set({ level })} />
      </div>
    )}
  </Board>
)

export const PartnerBoard = () => (
  <Board<BmcPartner> title="Partner map" noun="partner" text="Use organisation names or types. Leave out personal names and phone numbers." rows={useStore((s) => s.bmc.partners)} name={(r) => r.name} make={emptyPartner} save={(partners) => updateBmc(() => ({ partners }))}>
    {(r, set) => (
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Partner name or type" required value={r.name} onChange={(name) => set({ name })} />
        <Chips label="Status" options={options(PARTNER_STATUS)} value={r.status} onChange={(status) => set({ status })} />
        <Field label="What they provide" value={r.gives} onChange={(gives) => set({ gives })} />
        <Field label="What we provide in return" value={r.gets} onChange={(gets) => set({ gets })} />
        <Field label="Why the partnership is important" value={r.why} onChange={(why) => set({ why })} />
        <Field label="Risks and dependency" value={r.risk} onChange={(risk) => set({ risk })} />
        <Field label="Alternative partner" value={r.alternative} onChange={(alternative) => set({ alternative })} />
      </div>
    )}
  </Board>
)

export const ResourceBoard = () => {
  const currency = useStore((s) => s.bmc.currency)
  return (
    <Board<BmcResource> title="Your key resources" noun="resource" text="Start from your key activities. What does each one need?" rows={useStore((s) => s.bmc.resources)} name={(r) => r.name} make={emptyResource} save={(resources) => updateBmc(() => ({ resources }))}>
      {(r, set) => (
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Required resource" required value={r.name} onChange={(name) => set({ name })} />
          <SelectField label="Category" value={r.category} options={RESOURCE_GROUPS} onChange={(category) => set({ category })} />
          <Field label="Purpose" hint="Which activity needs it?" value={r.purpose} onChange={(purpose) => set({ purpose })} />
          <Field label="How will you get it?" hint="Buy, rent, hire, borrow, build or partner" value={r.method} onChange={(method) => set({ method })} />
          <Chips label="Current availability" options={options(RESOURCE_STATUS)} value={r.status} onChange={(status) => set({ status })} />
          <Chips label="Priority" options={options(PRIORITIES)} value={r.priority} onChange={(priority) => set({ priority })} />
          <NumberField label={`Estimated cost (${currency})`} hint="Decide later if it is monthly or paid once, and add it to the cost calculator." value={r.cost} onChange={(cost) => set({ cost })} />
        </div>
      )}
    </Board>
  )
}

export const JourneyBuilder = () => {
  const journey = useStore((s) => s.bmc.journey)
  const set = (id: string, list: string[]) => updateBmc((b) => ({ journey: { ...b.journey, [id]: list } }))
  return (
    <section aria-labelledby="journey-b" className="space-y-6">
      <div><h3 id="journey-b" className="text-lg font-semibold">Build your customer journey</h3><p className="mt-1 max-w-2xl text-sm leading-relaxed text-mist-600">Choose at least one channel for each of the five stages, or write your own.</p></div>
      <div className="divide-y divide-mist-200 border-y border-mist-200">
        {STAGES.map((s, i) => {
          const list = journey[s.id] ?? []
          const own = list.filter((c) => !s.options.includes(c))
          return (
            <fieldset key={s.id} className="grid min-w-0 gap-x-6 gap-y-3 py-4 lg:grid-cols-[15rem_1fr]">
              <legend className="sr-only">{s.name}</legend>
              <div><p className="font-semibold">{i + 1}. {s.name}</p><p className="text-sm text-mist-600">{s.ask}</p></div>
              <div className="flex flex-wrap items-center gap-2">
                {[...s.options, ...own].map((o) => (
                  <button key={o} type="button" aria-pressed={list.includes(o)} onClick={() => set(s.id, list.includes(o) ? list.filter((x) => x !== o) : [...list, o])} className={cx('min-h-10 rounded-lg border px-3 text-sm', list.includes(o) ? 'border-orange-500 bg-orange-500 font-medium text-navy-950' : 'border-mist-300 bg-white hover:border-navy-500')}>{o}</button>
                ))}
                <form
                  className="flex min-w-48 flex-1 gap-1"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const input = e.currentTarget.elements.namedItem('own') as HTMLInputElement
                    const v = input.value.trim()
                    if (v && !list.includes(v)) set(s.id, [...list, v])
                    input.value = ''
                  }}
                >
                  <input name="own" className="input" aria-label={`Your own channel for ${s.name.toLowerCase()}`} placeholder="Your own" />
                  <button type="submit" className="btn-icon" aria-label={`Add your own channel for ${s.name.toLowerCase()}`}><Plus className="size-4" /></button>
                </form>
              </div>
            </fieldset>
          )
        })}
      </div>
      <figure>
        <figcaption className="mb-3 text-sm font-semibold">Your customer’s path</figcaption>
        <ol className="flex flex-col lg:flex-row">
          {STAGES.map((s, i) => {
            const list = journey[s.id] ?? []
            return (
              <li key={s.id} className="flex min-w-0 flex-1 flex-col items-center lg:flex-row">
                <div className={cx('w-full min-w-0 self-stretch p-3', list.length ? 'rounded-xl border-2 border-orange-500 bg-orange-50' : 'guess')}>
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="mt-1 text-sm leading-snug text-mist-600 [overflow-wrap:anywhere]">{list.join(', ') || 'No channel yet'}</p>
                </div>
                {i < STAGES.length - 1 && <><ArrowRight className="hidden size-5 shrink-0 text-orange-700 lg:block" aria-hidden /><ArrowDown className="my-1 size-5 shrink-0 text-orange-700 lg:hidden" aria-hidden /></>}
              </li>
            )
          })}
        </ol>
      </figure>
    </section>
  )
}
