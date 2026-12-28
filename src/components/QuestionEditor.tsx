import { useState } from 'react'
import { ArrowDown, ArrowUp, Library, Plus, Trash2, TriangleAlert, X } from 'lucide-react'
import { Disclosure } from '@/components/ui'
import { OBJECTIVE_KEYS, OBJECTIVES } from '@/content/objectives'
import { QUESTION_BANK } from '@/content/questionBank'
import { CHECKLIST, checkQuestion } from '@/lib/questionCheck'
import { cx, move, newId } from '@/lib/utils'
import type { Objective, Question } from '@/types'

const WordingFeedback = ({ text }: { text: string }) => {
  const flags = checkQuestion(text)
  if (!text.trim()) return null
  if (!flags.length) return <p className="text-xs text-mist-600">No common wording problems found. Read it aloud and judge it with the checklist.</p>
  return (
    <ul className="space-y-1.5" aria-label="Wording suggestions">
      {flags.map((f) => (
        <li key={f.kind} className="flex gap-2 rounded-lg bg-orange-50 px-3 py-2 text-sm leading-relaxed">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-orange-700" aria-hidden />
          <span><strong className="font-semibold">{f.title}.</strong> {f.tip}</span>
        </li>
      ))}
    </ul>
  )
}

const ObjectiveSelect = ({ value, onChange }: { value: Objective; onChange: (o: Objective) => void }) => (
  <select aria-label="Validation objective" className="input sm:w-52" value={value} onChange={(e) => onChange(e.target.value as Objective)}>
    {OBJECTIVE_KEYS.map((o) => <option key={o} value={o}>{OBJECTIVES[o]}</option>)}
  </select>
)

const QuestionCard = ({ q, index, count, onChange, onMove, onRemove }: {
  q: Question; index: number; count: number; onChange: (q: Question) => void; onMove: (to: number) => void; onRemove: () => void
}) => {
  const done = q.checklist.filter(Boolean).length
  return (
    <li className="panel p-4">
      <div className="flex items-start gap-3">
        <span className="mt-2.5 w-5 shrink-0 text-right font-semibold tabular-nums text-orange-700">{index + 1}</span>
        <div className="min-w-0 flex-1 space-y-3">
          <textarea rows={2} aria-label={`Question ${index + 1}`} className="input font-medium" value={q.text} onChange={(e) => onChange({ ...q, text: e.target.value })} />
          <WordingFeedback text={q.text} />
          {q.followUps.map((f, i) => (
            <div key={i} className="flex items-center gap-1 border-l-2 border-orange-500 pl-3">
              <input aria-label={`Follow-up ${i + 1} for question ${index + 1}`} className="input" placeholder="Follow-up question" value={f} onChange={(e) => onChange({ ...q, followUps: q.followUps.map((x, n) => (n === i ? e.target.value : x)) })} />
              <button type="button" className="btn-icon" aria-label="Remove follow-up" onClick={() => onChange({ ...q, followUps: q.followUps.filter((_, n) => n !== i) })}><X className="size-4" /></button>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-2">
            <ObjectiveSelect value={q.objective} onChange={(objective) => onChange({ ...q, objective })} />
            <button type="button" className="btn btn-ghost" onClick={() => onChange({ ...q, followUps: [...q.followUps, ''] })}><Plus className="size-4" /> Follow-up</button>
            <div className="ml-auto flex">
              <button type="button" className="btn-icon" aria-label={`Move question ${index + 1} up`} disabled={index === 0} onClick={() => onMove(index - 1)}><ArrowUp className="size-4" /></button>
              <button type="button" className="btn-icon" aria-label={`Move question ${index + 1} down`} disabled={index === count - 1} onClick={() => onMove(index + 1)}><ArrowDown className="size-4" /></button>
              <button type="button" className="btn-icon text-bad-600" aria-label={`Remove question ${index + 1}`} onClick={onRemove}><Trash2 className="size-4" /></button>
            </div>
          </div>
          <Disclosure title={<span className="text-sm">Quality checklist: {done} of {CHECKLIST.length} checked</span>}>
            <ul className="grid gap-x-4 sm:grid-cols-2">
              {CHECKLIST.map((c, i) => (
                <li key={c}>
                  <label className="flex min-h-10 cursor-pointer items-center gap-2.5 text-sm">
                    <input type="checkbox" className="size-4 shrink-0 accent-navy-900" checked={q.checklist[i]} onChange={() => onChange({ ...q, checklist: q.checklist.map((v, n) => (n === i ? !v : v)) })} />
                    {c}
                  </label>
                </li>
              ))}
            </ul>
          </Disclosure>
        </div>
      </div>
    </li>
  )
}

export const QuestionEditor = ({ questions, onChange }: { questions: Question[]; onChange: (q: Question[]) => void }) => {
  const [text, setText] = useState('')
  const [objective, setObjective] = useState<Objective>('existence')
  const [filter, setFilter] = useState<Objective | 'all'>('all')
  const [bankOpen, setBankOpen] = useState(questions.length === 0)
  const chosen = new Set(questions.map((q) => q.text))
  const covered = new Set(questions.map((q) => q.objective))
  const missing = OBJECTIVE_KEYS.filter((o) => !covered.has(o) && !['background', 'closing'].includes(o))

  const add = (q: Pick<Question, 'text' | 'objective' | 'followUps' | 'source'>) =>
    onChange([...questions, { ...q, id: newId(), checklist: CHECKLIST.map(() => false) }])
  const addCustom = () => {
    if (!text.trim()) return
    add({ text: text.trim(), objective, followUps: [], source: 'custom' })
    setText('')
  }

  return (
    <div className="space-y-5">
      <Disclosure open={bankOpen} onToggle={setBankOpen} title={<span className="flex items-center gap-2.5"><Library className="size-4 text-orange-700" aria-hidden /> Question bank</span>}>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by objective">
          {(['all', ...OBJECTIVE_KEYS] as const).map((o) => (
            <button key={o} type="button" aria-pressed={filter === o} onClick={() => setFilter(o)} className={cx('min-h-9 rounded-lg px-3 text-xs font-medium', filter === o ? 'bg-navy-900 text-white' : 'bg-mist-100 hover:bg-mist-200')}>
              {o === 'all' ? 'All' : OBJECTIVES[o]}
            </button>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-mist-200">
          {QUESTION_BANK.filter((b) => filter === 'all' || b.objective === filter).map((b) => (
            <li key={b.text} className="flex items-center gap-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-snug">{b.text}</p>
                <p className="mt-0.5 text-xs text-mist-600">{OBJECTIVES[b.objective]}. Follow-up: {b.followUp}</p>
              </div>
              <button type="button" className="btn btn-outline shrink-0" disabled={chosen.has(b.text)} aria-label={`Add: ${b.text}`} onClick={() => add({ text: b.text, objective: b.objective, followUps: [b.followUp], source: 'bank' })}>
                {chosen.has(b.text) ? 'Added' : 'Add'}
              </button>
            </li>
          ))}
        </ul>
      </Disclosure>

      <form className="panel space-y-3 p-4" onSubmit={(e) => { e.preventDefault(); addCustom() }}>
        <label htmlFor="custom-q" className="block text-sm font-medium">Write your own question</label>
        <input id="custom-q" className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Can you tell me about the last time you…" />
        <WordingFeedback text={text} />
        <div className="flex flex-wrap gap-2">
          <ObjectiveSelect value={objective} onChange={setObjective} />
          <button type="submit" className="btn btn-dark" disabled={!text.trim()}><Plus className="size-4" /> Add question</button>
        </div>
        <p className="text-xs leading-relaxed text-mist-600">Suggestions come from simple wording rules. They can miss problems or flag a good question, so use your own judgement.</p>
      </form>

      <div>
        <h3 className="font-semibold">Your questions ({questions.length})</h3>
        {questions.length > 0 && missing.length > 0 && <p className="mt-1 text-sm text-mist-600">Not covered yet: {missing.map((m) => OBJECTIVES[m].toLowerCase()).join(', ')}.</p>}
        {questions.length ? (
          <ol className="mt-3 space-y-3">
            {questions.map((q, i) => (
              <QuestionCard
                key={q.id} q={q} index={i} count={questions.length}
                onChange={(next) => onChange(questions.map((x) => (x.id === q.id ? next : x)))}
                onMove={(to) => onChange(move(questions, i, to))}
                onRemove={() => onChange(questions.filter((x) => x.id !== q.id))}
              />
            ))}
          </ol>
        ) : (
          <p className="mt-2 text-sm text-mist-600">Add at least three questions from the bank or write your own.</p>
        )}
      </div>
    </div>
  )
}
