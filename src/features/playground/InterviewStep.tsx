import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, CircleCheck, Flag, MessageSquareQuote, Pause, Play, RotateCcw, UserRound } from 'lucide-react'
import { ConfirmButton, ErrorSummary, Feedback, Field } from '@/components/ui'
import { OBJECTIVES, PROBES } from '@/content/objectives'
import { PERSONAS } from '@/content/personas'
import { pauseClock, startClock, useElapsed, zeroClock } from '@/lib/clock'
import { cx, formatClock } from '@/lib/utils'
import { sessionErrors, type Errors } from '@/lib/validation'
import { updateMock, useStore } from '@/store/store'
import type { MockSession } from '@/types'

const LIMIT = 3 * 60_000
const patch = (p: Partial<MockSession>) => updateMock((m) => ({ session: { ...m.session, ...p } }))

const Countdown = () => {
  const clock = useStore((s) => s.mock.session.clock)
  const ms = useElapsed(clock)
  const left = Math.max(0, LIMIT - ms)
  const running = clock.startedAt !== null
  const over = left === 0

  useEffect(() => {
    if (over && running) patch({ clock: { accumulatedMs: LIMIT, startedAt: null } })
  }, [over, running])

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p role="timer" aria-label="Time left" className={cx('min-w-24 text-4xl font-semibold tabular-nums tracking-tight', left <= 30_000 && 'text-orange-400')}>{formatClock(left)}</p>
      <button type="button" className="btn bg-white text-navy-900 hover:bg-navy-100" disabled={over} onClick={() => patch({ clock: running ? pauseClock(clock) : startClock(clock) })}>
        {running ? <><Pause className="size-4" /> Pause</> : <><Play className="size-4" /> {ms ? 'Resume' : 'Start timer'}</>}
      </button>
      <button type="button" className="btn border border-navy-300 hover:bg-navy-800" onClick={() => patch({ clock: zeroClock() })}><RotateCcw className="size-4" /> Reset</button>
      <p role="status" className="text-sm text-navy-200">{over ? 'Time is up. Finish your note, then swap roles.' : running && left <= 30_000 ? 'Last 30 seconds.' : ''}</p>
    </div>
  )
}

/** Step 3: details first, then one question at a time. */
export const InterviewStep = ({ errors }: { errors: Errors }) => {
  const { session, questions } = useStore((s) => s.mock)
  const [startErrors, setStartErrors] = useState<Errors>({})
  const [replyFor, setReplyFor] = useState('')
  const persona = PERSONAS.find((p) => p.id === session.personaId)
  const shown = Object.keys(startErrors).length ? sessionErrors({ session }) : errors

  if (!questions.length) return <Feedback tone="info">Prepare your questions in step 2 first. They will appear here one at a time.</Feedback>

  if (!session.started)
    return (
      <div className="space-y-6">
        <ErrorSummary errors={Object.values(shown)} />
        <div role="group" aria-label="Interview type" className="grid gap-3 sm:grid-cols-2">
          {([
            ['peer', 'With another student', 'Your partner plays the customer. Swap roles after three minutes.'],
            ['persona', 'With a fictional customer', 'Practise alone. Replies are scripted and simulated.'],
          ] as const).map(([mode, title, text]) => (
            <button key={mode} type="button" aria-pressed={session.mode === mode} onClick={() => session.mode !== mode && patch({ mode, personaId: '', participant: '', role: '' })} className={cx('rounded-xl border-2 p-4 text-left', session.mode === mode ? 'border-orange-500 bg-orange-50' : 'border-mist-300 bg-white hover:border-navy-500')}>
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-mist-600">{text}</span>
            </button>
          ))}
        </div>
        {session.mode === 'persona' && (
          <div>
            <p className="mb-2 text-sm font-medium">Choose a fictional customer<span className="text-bad-600"> *</span></p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PERSONAS.map((p) => (
                <button key={p.id} type="button" aria-pressed={session.personaId === p.id} onClick={() => patch({ personaId: p.id, participant: `${p.name} (fictional)`, role: p.role })} className={cx('rounded-xl border-2 border-dashed p-4 text-left', session.personaId === p.id ? 'border-orange-600 bg-orange-50' : 'border-mist-400 bg-white hover:border-navy-500')}>
                  <span className="block font-semibold">{p.role}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-mist-600">{p.name}. {p.summary}</span>
                </button>
              ))}
            </div>
            <div className="mt-3"><Feedback tone="info">These people are invented. Their replies help you practise asking questions and must never be treated as market validation.</Feedback></div>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Interviewer name" required value={session.interviewer} onChange={(interviewer) => patch({ interviewer })} error={shown.interviewer} />
          {session.mode === 'peer' && <Field label="Participant name or identifier" required value={session.participant} onChange={(participant) => patch({ participant })} error={shown.participant} />}
          {session.mode === 'peer' && <Field label="Customer role" required value={session.role} onChange={(role) => patch({ role })} placeholder="Restaurant owner" error={shown.role} />}
          <Field label="Interview date" required type="date" value={session.date} onChange={(date) => patch({ date })} error={shown.date} />
        </div>
        <button
          type="button"
          className="btn btn-primary min-h-12 px-6 text-base"
          onClick={() => {
            const e = sessionErrors({ session })
            setStartErrors(e)
            if (!Object.keys(e).length) patch({ started: true, index: 0, clock: startClock(zeroClock()) })
          }}
        >
          <Play className="size-5" /> Begin interview
        </button>
      </div>
    )

  const index = Math.min(session.index, questions.length - 1)
  const q = questions[index]
  const a = session.answers[q.id] ?? { answer: '', followUp: '' }
  const answered = questions.filter((x) => session.answers[x.id]?.answer.trim()).length
  const setAnswer = (p: Partial<typeof a>) => patch({ answers: { ...session.answers, [q.id]: { ...a, ...p } } })
  // Two questions with the same objective get different scripted replies.
  const nth = questions.slice(0, index).filter((x) => x.objective === q.objective).length
  const replies = persona?.replies[q.objective]
  const reply = replies?.[nth % replies.length]

  return (
    <div className="space-y-5">
      <ErrorSummary errors={Object.values(errors)} />
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-navy-900 p-4 text-white sm:p-5">
        <Countdown />
        <p className="text-sm text-navy-200">{session.interviewer} interviewing {session.participant}, {session.role}</p>
      </div>
      <div>
        <div className="flex gap-1" role="group" aria-label="Questions">
          {questions.map((x, i) => (
            <button key={x.id} type="button" className="h-6 flex-1" aria-label={`Question ${i + 1}${session.answers[x.id]?.answer.trim() ? ', answered' : ''}`} aria-current={i === index ? 'step' : undefined} onClick={() => patch({ index: i })}>
              <span className={cx('block h-2 rounded-full', i === index ? 'bg-orange-500' : session.answers[x.id]?.answer.trim() ? 'bg-navy-900' : 'bg-mist-300')} />
            </button>
          ))}
        </div>
        <p className="text-sm text-mist-600">Question {index + 1} of {questions.length}. {answered} answered.</p>
      </div>
      <div key={q.id} className="animate-rise space-y-5">
        <div>
          <p className="text-sm font-medium text-orange-700">{OBJECTIVES[q.objective]}</p>
          <h3 className="mt-1 text-2xl font-semibold leading-snug">{q.text}</h3>
          <ul className="mt-3 space-y-1 text-sm text-mist-600">
            {q.followUps.filter((f) => f.trim()).map((f) => <li key={f} className="border-l-2 border-orange-500 pl-3">{f}</li>)}
            <li className="border-l-2 border-mist-300 pl-3">{PROBES[q.objective]}</li>
          </ul>
        </div>
        {reply && (
          <div className="rounded-xl border-2 border-dashed border-orange-600 bg-orange-50 p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-orange-700"><UserRound className="size-4" aria-hidden /> Simulated customer. Not real evidence.</p>
            {replyFor === q.id ? (
              <>
                <p role="status" className="mt-2 text-lg leading-relaxed">“{reply}”</p>
                <button type="button" className="btn btn-outline mt-3" onClick={() => setAnswer({ answer: a.answer.trim() ? `${a.answer.trim()}\n${reply}` : reply })}>Copy into my notes</button>
              </>
            ) : (
              <div className="mt-3"><button type="button" className="btn btn-dark" onClick={() => setReplyFor(q.id)}><MessageSquareQuote className="size-4" /> Ask {persona!.name} this question</button></div>
            )}
          </div>
        )}
        <Field label="Answer" required rows={5} value={a.answer} onChange={(answer) => setAnswer({ answer })} hint="Write what the customer says, in their own words where possible." />
        <Field label="Follow-up notes" rows={2} value={a.followUp} onChange={(followUp) => setAnswer({ followUp })} />
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-outline" disabled={index === 0} onClick={() => patch({ index: index - 1 })}><ChevronLeft className="size-4" /> Previous question</button>
        <button type="button" className="btn btn-dark" disabled={index === questions.length - 1} onClick={() => patch({ index: index + 1 })}>Next question <ChevronRight className="size-4" /></button>
        {session.completed ? (
          <p role="status" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-good-50 px-4 text-sm font-medium text-good-600"><CircleCheck className="size-4" /> Interview complete, {answered} of {questions.length} answered</p>
        ) : (
          <button type="button" className={cx('btn', index === questions.length - 1 ? 'btn-primary' : 'btn-outline')} disabled={!answered} onClick={() => patch({ completed: true, clock: pauseClock(session.clock) })}><Flag className="size-4" /> Finish interview</button>
        )}
        <ConfirmButton className="btn btn-ghost sm:ml-auto" title="Restart this interview?" message="This clears the recorded answers and the timer. Your business idea and questions are kept." confirmLabel="Clear and restart" onConfirm={() => patch({ started: false, completed: false, index: 0, answers: {}, clock: zeroClock() })}>
          <RotateCcw className="size-4" /> Restart
        </ConfirmButton>
      </div>
    </div>
  )
}
