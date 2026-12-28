import { useEffect, useRef, useState } from 'react'
import { Pencil, Plus, Save, Trash2 } from 'lucide-react'
import { Picker } from '@/components/activities'
import { PeopleGrid } from '@/components/charts'
import { Chips, ConfirmButton, ErrorSummary, Field, KindBadge } from '@/components/ui'
import { ENVIRONMENTS, LENSES, SOURCES } from '@/content/ideaLab'
import { cx } from '@/lib/utils'
import { MIN_OBSERVATIONS, observationErrors } from '@/lib/validation'
import { emptyObservation } from '@/store/defaults'
import { updateLab, useActivity, useStore } from '@/store/store'
import type { Observation } from '@/types'

const ObservationForm = ({ draft }: { draft: Observation }) => {
  const existing = useStore((s) => s.lab.observations.some((o) => o.id === draft.id))
  const [show, setShow] = useState(false)
  const top = useRef<HTMLHeadingElement>(null)
  const errors = show ? observationErrors(draft) : {}
  const set = (p: Partial<Observation>) => updateLab((l) => ({ draft: l.draft && { ...l.draft, ...p } }))

  useEffect(() => {
    top.current?.focus({ preventScroll: true })
    top.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [])

  const save = () => {
    if (Object.keys(observationErrors(draft)).length) return setShow(true)
    updateLab((l) => ({ draft: null, observations: existing ? l.observations.map((o) => (o.id === draft.id ? draft : o)) : [...l.observations, draft] }))
  }

  return (
    <div className="panel space-y-5 p-4 sm:p-6">
      <h4 ref={top} tabIndex={-1} className="text-lg font-semibold outline-none">{existing ? 'Edit this problem' : 'Record a problem'}</h4>
      <ErrorSummary errors={Object.values(errors)} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="obs-env" className="mb-1.5 block text-sm font-medium">Environment<span className="text-bad-600"> *</span></label>
          <select id="obs-env" className="input" aria-invalid={Boolean(errors.environment)} value={draft.environment} onChange={(e) => set({ environment: e.target.value })}>
            <option value="">Choose one</option>
            {ENVIRONMENTS.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}
          </select>
        </div>
        <Field label="Who experiences the problem?" required value={draft.who} onChange={(who) => set({ who })} error={errors.who} placeholder="Owners of small grocery shops" hint="Describe a group. Do not name a person." />
        <Field className="sm:col-span-2" label="Observed problem" required rows={2} value={draft.problem} onChange={(problem) => set({ problem })} error={errors.problem} hint="Describe what goes wrong, without mentioning an app or a solution." />
        <Field label="Current solution" required rows={2} value={draft.current} onChange={(current) => set({ current })} error={errors.current} hint="What do they do about it today? “Nothing” is also an answer." />
        <Field label="Negative impact" required rows={2} value={draft.impact} onChange={(impact) => set({ impact })} error={errors.impact} hint="What does it cost in time, money or stress?" />
      </div>
      <Chips label="Source of observation" required options={SOURCES.map((s) => ({ value: s, label: s }))} value={draft.source} onChange={(source) => set({ source })} error={errors.source} />
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={save}><Save className="size-4" /> Save problem</button>
        <ConfirmButton title={existing ? 'Discard your changes?' : 'Discard this problem?'} message={existing ? 'The saved version is kept as it was.' : 'What you typed here will be cleared.'} confirmLabel="Discard" onConfirm={() => updateLab(() => ({ draft: null }))}>Cancel</ConfirmButton>
      </div>
    </div>
  )
}

export const ProblemsStep = () => {
  const { observations, draft } = useStore((s) => s.lab)
  const [lens, setLens] = useActivity('lab-lens', LENSES[0].id)
  const activeLens = LENSES.find((l) => l.id === lens) ?? LENSES[0]
  const add = (environment = '') => updateLab(() => ({ draft: emptyObservation(environment) }))
  const missing = MIN_OBSERVATIONS - observations.length

  return (
    <div className="space-y-10">
      <section aria-labelledby="explore-title">
        <h3 id="explore-title" className="text-lg font-semibold">Choose a place to investigate</h3>
        <div className="mt-4">
          <Picker
            id="lab-environment"
            label="Environments"
            items={ENVIRONMENTS}
            render={(e) => (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3"><h4 className="text-xl font-semibold">{e.name}</h4><KindBadge kind="demo" /></div>
                <dl className="space-y-3">
                  {[['Observation', e.observation], ['Problem', e.problem]].map(([k, v]) => <div key={k}><dt className="text-sm text-mist-600">{k}</dt><dd className="leading-relaxed">{v}</dd></div>)}
                  <div className="guess p-4"><dt className="text-sm text-mist-600">Potential opportunity, still a guess</dt><dd className="mt-1 font-medium leading-relaxed">{e.opportunity}</dd></div>
                </dl>
                <div>
                  <p className="text-sm font-semibold">What to look for here</p>
                  <div role="group" aria-label="Problem types" className="mt-2 flex flex-wrap gap-1.5">
                    {LENSES.map((l) => (
                      <button key={l.id} type="button" aria-pressed={l.id === activeLens.id} onClick={() => setLens(l.id)} className={cx('min-h-9 rounded-lg px-3 text-xs font-medium', l.id === activeLens.id ? 'bg-navy-900 text-white' : 'bg-mist-100 hover:bg-mist-200')}>{l.name}</button>
                    ))}
                  </div>
                  <p key={activeLens.id} role="status" className="animate-rise mt-3 border-l-4 border-orange-500 pl-4 text-lg leading-snug">{activeLens.ask}</p>
                </div>
                {!draft && <button type="button" className="btn btn-primary" onClick={() => add(e.name)}><Plus className="size-4" /> Record a problem here</button>}
              </div>
            )}
          />
        </div>
      </section>

      {draft && <ObservationForm key={draft.id} draft={draft} />}

      <section aria-labelledby="board-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 id="board-title" className="text-lg font-semibold">Your problem board</h3>
            <p className="mb-2 mt-1 text-sm text-mist-600">{missing > 0 ? `${observations.length} of ${MIN_OBSERVATIONS} recorded. Find ${missing} more.` : `${observations.length} recorded. You have enough to start combining ideas.`}</p>
            <PeopleGrid total={Math.max(MIN_OBSERVATIONS, observations.length)} filled={observations.length} label="problems recorded" />
          </div>
          {!draft && <button type="button" className="btn btn-outline" onClick={() => add()}><Plus className="size-4" /> Add a problem</button>}
        </div>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {observations.map((o) => (
            <li key={o.id} className="panel flex flex-col p-4 [overflow-wrap:anywhere]">
              <p className="text-sm text-orange-700">{o.environment}</p>
              <p className="mt-1 font-semibold leading-snug">{o.problem}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-600">{o.who}. Today: {o.current}. Impact: {o.impact}.</p>
              <div className="mt-auto flex items-center gap-1 pt-3">
                <span className="mr-auto text-xs text-mist-600">{o.source}</span>
                <button type="button" className="btn-icon" aria-label={`Edit problem: ${o.problem}`} disabled={Boolean(draft)} onClick={() => updateLab(() => ({ draft: { ...o } }))}><Pencil className="size-4" /></button>
                <ConfirmButton className="btn-icon text-bad-600" ariaLabel={`Delete problem: ${o.problem}`} title="Delete this problem?" message="It will be removed from your board and report. This cannot be undone." confirmLabel="Delete" onConfirm={() => updateLab((l) => ({ observations: l.observations.filter((x) => x.id !== o.id), draft: l.draft?.id === o.id ? null : l.draft }))}><Trash2 className="size-4" /></ConfirmButton>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
