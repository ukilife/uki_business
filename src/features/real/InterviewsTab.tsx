import { useEffect, useRef, useState } from 'react'
import { Pencil, Plus, Save, Trash2 } from 'lucide-react'
import { Chips, ConfirmButton, Empty, ErrorSummary, Feedback, Field, ListEditor } from '@/components/ui'
import { EXPERIENCE, FREQUENCY, SATISFACTION, SEVERITY } from '@/lib/analysis'
import { filled, formatDate } from '@/lib/utils'
import { interviewErrors } from '@/lib/validation'
import { emptyInterview } from '@/store/defaults'
import { updateReal, useStore } from '@/store/store'
import type { Experience, Frequency, RealInterview, Satisfaction } from '@/types'

const options = <T extends string>(labels: Record<T, string>) => (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }))

const InterviewForm = ({ draft }: { draft: RealInterview }) => {
  const questions = useStore((s) => s.real.questions).filter((q) => q.text.trim())
  const interviews = useStore((s) => s.real.interviews)
  const [show, setShow] = useState(false)
  const top = useRef<HTMLHeadingElement>(null)
  const existing = interviews.find((i) => i.id === draft.id)
  const errors = show ? interviewErrors(draft, interviews) : {}
  const set = (p: Partial<RealInterview>) => updateReal((r) => ({ draft: r.draft && { ...r.draft, ...p } }))

  useEffect(() => { top.current?.focus({ preventScroll: true }) }, [])

  const save = () => {
    if (Object.keys(interviewErrors(draft, interviews)).length) {
      setShow(true)
      top.current?.scrollIntoView({ block: 'start' })
      return
    }
    const record = { ...draft, participantId: draft.participantId.trim(), solutions: filled(draft.solutions) }
    updateReal((r) => ({ draft: null, interviews: existing ? r.interviews.map((i) => (i.id === record.id ? record : i)) : [...r.interviews, record] }))
  }

  return (
    <div className="space-y-7">
      <h3 ref={top} tabIndex={-1} className="scroll-mt-24 text-lg font-semibold outline-none">{existing ? `Edit interview ${existing.participantId}` : 'New customer interview'}</h3>
      <ErrorSummary errors={Object.values(errors)} />
      <Feedback tone="info">Ask permission before taking notes. Do not record names, phone numbers, addresses or anything sensitive. A code such as P01 is enough.</Feedback>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Participant identifier" required value={draft.participantId} onChange={(participantId) => set({ participantId })} error={errors.participantId} placeholder="P01" />
        <Field label="Customer segment" required value={draft.segment} onChange={(segment) => set({ segment })} error={errors.segment} />
        <Field label="Interview date" required type="date" value={draft.date} onChange={(date) => set({ date })} error={errors.date} />
      </div>

      {questions.length ? (
        <fieldset>
          <legend className="font-semibold">Questions and answers</legend>
          <p className="mt-1 text-sm text-mist-600">Tick the questions you asked, then record each answer.</p>
          <ul className="mt-3 space-y-2">
            {questions.map((q) => {
              const on = draft.questionIds.includes(q.id)
              return (
                <li key={q.id} className="rounded-lg border border-mist-200 p-3">
                  <label className="flex cursor-pointer gap-3 text-sm font-medium leading-snug">
                    <input
                      type="checkbox" className="mt-0.5 size-4 shrink-0 accent-navy-900" checked={on} disabled={on && Boolean(draft.responses[q.id]?.trim())}
                      onChange={() => set({ questionIds: on ? draft.questionIds.filter((x) => x !== q.id) : [...draft.questionIds, q.id] })}
                    />
                    {q.text}
                  </label>
                  {on && <textarea rows={2} className="input mt-3" aria-label={`Answer to: ${q.text}`} placeholder="Customer’s answer" value={draft.responses[q.id] ?? ''} onChange={(e) => set({ responses: { ...draft.responses, [q.id]: e.target.value } })} />}
                </li>
              )
            })}
          </ul>
        </fieldset>
      ) : (
        <p className="text-sm text-mist-600">Add interview questions in the plan to record answers against them. You can still record quotes and observations below.</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Direct customer quotes" rows={3} value={draft.quotes} onChange={(quotes) => set({ quotes })} hint="Their exact words." />
        <Field label="Observed behaviour" rows={3} value={draft.observed} onChange={(observed) => set({ observed })} hint="What you saw them do, not what you think it means." />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Chips<Experience> label="Does this customer experience the problem?" required options={options(EXPERIENCE)} value={draft.experiences} onChange={(experiences) => set(experiences === 'no' && !draft.frequency ? { experiences, frequency: 'never' } : { experiences })} error={errors.experiences} />
        <Chips<Frequency> label="How often does it happen?" required options={options(FREQUENCY)} value={draft.frequency} onChange={(frequency) => set({ frequency })} error={errors.frequency} />
        <Chips<number> label="How severe is it for them?" required options={SEVERITY.map((s, i) => ({ value: i + 1, label: `${i + 1} ${s}` }))} value={draft.severity} onChange={(severity) => set({ severity })} error={errors.severity} />
        <Chips<Satisfaction> label="How satisfied are they with what they use today?" required options={options(SATISFACTION)} value={draft.satisfaction} onChange={(satisfaction) => set({ satisfaction })} error={errors.satisfaction} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <ListEditor label="Existing solutions they use" items={draft.solutions} onChange={(solutions) => set({ solutions })} placeholder="Paper order slips" addLabel="Add solution" hint="Use the same wording across interviews so they are counted together." />
        <Field label="Current spending in Rs. per month" type="number" inputMode="numeric" value={draft.spending === null ? '' : String(draft.spending)} onChange={(v) => set({ spending: v.trim() === '' || !(Number(v) >= 0) ? null : Number(v) })} hint="Only if they chose to share it. Leave empty otherwise. Enter 0 if they spend nothing." />
      </div>
      <Field label="Additional observations" rows={2} value={draft.notes} onChange={(notes) => set({ notes })} />
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={save}><Save className="size-4" /> Save interview</button>
        <ConfirmButton title={existing ? 'Discard your changes?' : 'Discard this interview?'} message={existing ? 'The saved version will be kept as it was.' : 'Everything you entered for this interview will be cleared.'} confirmLabel="Discard" onConfirm={() => updateReal(() => ({ draft: null }))}>Cancel</ConfirmButton>
      </div>
    </div>
  )
}

const nextId = (list: RealInterview[]) => {
  let n = list.length + 1
  const used = new Set(list.map((i) => i.participantId.toLowerCase()))
  while (used.has(`p${String(n).padStart(2, '0')}`)) n++
  return `P${String(n).padStart(2, '0')}`
}

export const InterviewsTab = () => {
  const { interviews, draft, plan } = useStore((s) => s.real)
  if (draft) return <InterviewForm key={draft.id} draft={draft} />

  const add = () => updateReal((r) => ({ draft: emptyInterview(nextId(r.interviews), r.plan.segment) }))
  if (!interviews.length)
    return (
      <Empty title="No real customers yet" action={<button type="button" className="btn btn-primary" onClick={add}><Plus className="size-4" /> Add first interview</button>}>
        Everything about your idea is still a guess. Speak to one person in your target segment and record what they tell you.
      </Empty>
    )
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-mist-600">{interviews.length} of {plan.plannedParticipants} planned interviews recorded.</p>
        <button type="button" className="btn btn-primary" onClick={add}><Plus className="size-4" /> Add interview</button>
      </div>
      <ul className="space-y-3">
        {interviews.map((i) => (
          <li key={i.id} className="proven flex flex-wrap items-start gap-3 p-4">
            <div className="min-w-0 flex-1 basis-64">
              <p className="font-semibold">{i.participantId} <span className="font-normal text-mist-600">{i.segment}, {formatDate(i.date)}</span></p>
              <p className="mt-1 text-sm">
                Has the problem: {i.experiences ? EXPERIENCE[i.experiences].toLowerCase() : 'not recorded'}. {i.frequency && `${FREQUENCY[i.frequency]}. `}{i.severity && `Severity ${i.severity} of 5.`}
              </p>
              {i.quotes.trim() && <p className="mt-2 line-clamp-2 border-l-2 border-orange-500 pl-3 text-sm text-mist-600 [overflow-wrap:anywhere]">{i.quotes}</p>}
            </div>
            <button type="button" className="btn btn-outline" onClick={() => updateReal(() => ({ draft: structuredClone(i) }))}><Pencil className="size-4" /> Edit</button>
            <ConfirmButton className="btn-icon text-bad-600" ariaLabel={`Delete interview ${i.participantId}`} title={`Delete interview ${i.participantId}?`} message="This customer’s answers will be removed from your analysis and report. This cannot be undone." confirmLabel="Delete" onConfirm={() => updateReal((r) => ({ interviews: r.interviews.filter((x) => x.id !== i.id) }))}>
              <Trash2 className="size-4" />
            </ConfirmButton>
          </li>
        ))}
      </ul>
    </div>
  )
}
