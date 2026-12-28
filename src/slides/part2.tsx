import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, CircleX, ClipboardList, Eye, MessageCircle, MousePointerClick, PencilRuler, RefreshCw, Store, Users } from 'lucide-react'
import { Picker, SortActivity } from '@/components/activities'
import { Disclosure } from '@/components/ui'
import { METHODS } from '@/content/methods'
import { useActivity } from '@/store/store'
import { cx } from '@/lib/utils'

// ---------- 7 ----------

const METHOD_ICON: Record<string, typeof Users> = {
  interviews: MessageCircle, surveys: ClipboardList, observation: Eye, focus: Users, market: Store, prototype: PencilRuler, behaviour: MousePointerClick,
}

const COMPARE = [
  ['Question it answers', 'Why and how?', 'How many and how often?'],
  ['Typical methods', 'Interviews, focus groups, observation', 'Surveys, behavioural tests, timings'],
  ['Sample', 'Small, explored in depth', 'Larger, compared across people'],
  ['Result', 'Quotes, stories, themes', 'Counts, averages, percentages'],
  ['Best time', 'Early, to understand the problem', 'Later, to measure how common it is'],
  ['Main risk', 'Reading too much into a few people', 'Measuring the wrong thing precisely'],
]

export const Slide7 = () => (
  <div className="space-y-4">
    <Picker
      id="methods"
      label="Data collection methods"
      items={METHODS}
      icon={(m) => {
        const Icon = METHOD_ICON[m.id]
        return <Icon className="size-4 shrink-0" aria-hidden />
      }}
      render={(m) => (
        <div>
          <h3 className="text-xl font-semibold leading-snug">{m.what}</h3>
          <p className="mt-1 text-mist-600">{m.bestFor}</p>
          <p className="mt-4 rounded-lg bg-orange-50 px-4 py-3 leading-snug">{m.example}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold">Advantages</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {m.advantages.map((a) => <li key={a} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-good-600" aria-hidden />{a}</li>)}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">Limitations</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {m.limitations.map((a) => <li key={a} className="flex gap-2"><CircleX className="mt-0.5 size-4 shrink-0 text-bad-600" aria-hidden />{a}</li>)}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">When to use it</p>
              <p className="mt-1 text-sm leading-relaxed text-mist-600">{m.suitable}</p>
            </div>
            <div>
              <p className="text-sm font-semibold">Evidence you get</p>
              <p className="mt-1 text-sm leading-relaxed text-mist-600">
                {m.evidence} ({m.type === 'Both' ? 'qualitative and quantitative' : m.type.toLowerCase()})
              </p>
            </div>
          </div>
        </div>
      )}
    />
    <Disclosure title="Compare qualitative and quantitative collection">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead>
            <tr className="border-b-2 border-navy-900">
              <th className="py-2 pr-4 font-medium text-mist-600">Aspect</th>
              <th className="py-2 pr-4 font-semibold">Qualitative</th>
              <th className="py-2 font-semibold">Quantitative</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mist-200">
            {COMPARE.map(([a, b, c]) => (
              <tr key={a}><th scope="row" className="py-2 pr-4 font-normal text-mist-600">{a}</th><td className="py-2 pr-4">{b}</td><td className="py-2">{c}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Disclosure>
  </div>
)

// ---------- 8 ----------

export const Slide8 = () => (
  <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
    <div className="grid content-start gap-4 sm:grid-cols-2">
      <div className="flex flex-col rounded-xl bg-navy-900 p-5 text-white sm:p-6">
        <h3 className="text-xl font-semibold">Qualitative</h3>
        <p className="text-navy-200">Tells you why</p>
        <blockquote className="my-6 text-lg leading-snug">“I waste time calling multiple sports grounds to check their availability.”</blockquote>
        <p className="mt-auto text-sm leading-relaxed text-navy-200">Experiences, reasons, feelings, frustrations, detailed explanations</p>
      </div>
      <div className="flex flex-col rounded-xl bg-orange-500 p-5 text-navy-950 sm:p-6">
        <h3 className="text-xl font-semibold">Quantitative</h3>
        <p>Tells you how many</p>
        <p className="my-6 text-lg leading-snug">
          <span className="block text-5xl font-semibold tracking-tight">7 of 10</span>
          interviewed players reported calling multiple grounds.
        </p>
        <p className="mt-auto text-sm leading-relaxed">Numbers, counts, percentages, frequency, duration, cost</p>
      </div>
      <p className="leading-relaxed text-mist-600 sm:col-span-2">Same problem, two views. The number shows it is common in this group. The quote shows what it feels like and where to look next.</p>
    </div>
    <SortActivity
      id="classify-data"
      title="Which type of data is this?"
      categories={['Qualitative', 'Quantitative']}
      items={[
        { text: '“I feel embarrassed when a parent asks and I have no answer.”', answer: 'Qualitative', why: 'It describes a feeling and the moment that causes it.' },
        { text: 'The average waiting time was 18 minutes.', answer: 'Quantitative', why: 'It is a measured duration.' },
        { text: 'Six of eight shop owners keep a paper credit book.', answer: 'Quantitative', why: 'It is a count, even though it came from conversations.' },
        { text: '“We stopped using the app because typing was too slow.”', answer: 'Qualitative', why: 'It gives a reason in the customer’s own words.' },
        { text: 'Owners spend between Rs. 300 and Rs. 5,000 a month.', answer: 'Quantitative', why: 'Cost is a number you can compare across people.' },
      ]}
    />
  </div>
)

// ---------- 9 ----------

const CHAIN = [
  { name: 'Assumption', text: 'Restaurant owners lose orders during busy hours.', proven: false },
  { name: 'Information needed', text: 'Actual order management difficulties.', proven: false },
  { name: 'Interview question', text: 'Can you describe how you manage orders during your busiest hours?', proven: true },
  { name: 'Follow-up question', text: 'Can you tell me about the last time an order was missed?', proven: true },
]

const TYPES = [
  { id: 'open', name: 'Open-ended', when: 'To let the customer lead and mention things you did not expect.', example: 'What is it like to run the kitchen at lunch time?' },
  { id: 'closed', name: 'Closed-ended', when: 'To confirm one fact quickly. Follow it with an open question.', example: 'Do you take orders by phone?' },
  { id: 'behaviour', name: 'Behaviour-based', when: 'To learn what people really did, instead of what they think they do.', example: 'Tell me about the last time you had to refund an order.' },
  { id: 'frequency', name: 'Frequency', when: 'To find out whether the problem is regular or rare.', example: 'How many times did that happen last month?' },
  { id: 'follow', name: 'Follow-up', when: 'When an answer is interesting but short.', example: 'What did you do next?' },
  { id: 'clarify', name: 'Clarifying', when: 'When a word could mean several things.', example: 'When you say “busy”, how many orders is that?' },
  { id: 'cost', name: 'Cost-related', when: 'To see what the problem already costs in money or time.', example: 'What do you spend on handling orders each month?' },
]

export const Slide9 = () => (
  <div className="space-y-6">
    <ol className="grid gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
      {CHAIN.map((c, i) => (
        <li key={c.name} className="contents">
          <div className={cx(c.proven ? 'proven' : 'guess', 'p-4')}>
            <p className="text-sm text-mist-600">{c.name}</p>
            <p className="mt-1 text-base font-medium leading-snug">{c.text}</p>
          </div>
          {i < CHAIN.length - 1 && (
            <span className="self-center justify-self-center text-orange-600" aria-hidden>
              <ArrowRight className="hidden size-5 lg:block" /><ArrowDown className="size-5 lg:hidden" />
            </span>
          )}
        </li>
      ))}
    </ol>
    <Picker
      id="question-types"
      label="Question types"
      layout="top"
      items={TYPES}
      render={(t) => (
        <div className="space-y-5">
          <p className="text-2xl font-semibold leading-snug">“{t.example}”</p>
          <p className="leading-relaxed text-mist-600"><span className="font-medium text-navy-900">Use it</span> {t.when.charAt(0).toLowerCase() + t.when.slice(1)}</p>
        </div>
      )}
    />
  </div>
)

// ---------- 10 ----------

const FLIPS = [
  { bad: 'Do you like my business idea?', good: 'How do you currently handle this problem?', type: 'Leading', why: 'Politeness makes “yes” the easy answer.' },
  { bad: 'Would you use my application?', good: 'When was the last time you experienced this problem?', type: 'Hypothetical', why: 'People cannot predict their own future habits.' },
  { bad: 'Would you pay Rs. 1,000 for this service?', good: 'How much do you currently spend addressing this problem?', type: 'Hypothetical', why: 'Saying yes costs nothing. Real spending does.' },
  { bad: 'Don’t you think this process is difficult?', good: 'What challenges do you experience during this process?', type: 'Leading', why: 'The question already contains your opinion.' },
  { bad: 'Wouldn’t automation save you time?', good: 'How much time does your current process take?', type: 'Biased', why: 'It sells your solution instead of asking about theirs.' },
  { bad: 'Is ordering slow and are customers unhappy?', good: 'What happens when an order takes longer than expected?', type: 'Double-barrelled', why: 'Two questions, one answer. You cannot tell which was answered.' },
]

export const Slide10 = () => {
  const [flipped, setFlipped] = useActivity<number[]>('flips', [])
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FLIPS.map((f, i) => {
          const on = flipped.includes(i)
          return (
            <button
              key={f.bad}
              type="button"
              aria-pressed={on}
              aria-label={on ? `Better question: ${f.good} ${f.type}: ${f.why}` : `Weak question: ${f.bad} Select to see a better version.`}
              className="flip block h-52 rounded-xl text-left"
              onClick={() => setFlipped(on ? flipped.filter((n) => n !== i) : [...flipped, i])}
            >
              <span className="flip-inner relative block size-full" data-flipped={on}>
                <span className="flip-face guess absolute inset-0 flex flex-col p-5">
                  <span className="text-sm font-medium text-bad-600">Weak question</span>
                  <span className="mt-2 text-lg font-medium leading-snug">{f.bad}</span>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-orange-700"><RefreshCw className="size-4" aria-hidden /> Flip to improve it</span>
                </span>
                <span className="flip-face flip-back absolute inset-0 flex flex-col rounded-xl bg-navy-900 p-5 text-white">
                  <span className="text-sm font-medium text-orange-400">Better question</span>
                  <span className="mt-2 text-lg font-medium leading-snug">{f.good}</span>
                  <span className="mt-auto text-sm leading-snug text-navy-200"><strong className="font-semibold text-white">{f.type}.</strong> {f.why}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="border-l-4 border-orange-500 pl-4 leading-relaxed">Ask about their life, not your idea. Ask about the past, not the future.</p>
    </div>
  )
}

// ---------- 11 ----------

const STAGES = [
  { id: 'intro', name: 'Introduction', lines: ['Introduce yourself.', 'Explain the purpose of the conversation.', 'Obtain permission to take notes.'], talk: [['E', 'Hi, I’m a student at Uki. I’m learning how restaurants handle orders. I’m not selling anything. May I take notes?'], ['C', 'Sure, but I have about ten minutes.']] },
  { id: 'background', name: 'Customer background', lines: ['Tell me about your role.', 'How do you currently perform this activity?'], talk: [['E', 'Thank you. How do orders reach your kitchen today?'], ['C', 'The cashier writes a slip and hands it through the window.']] },
  { id: 'problem', name: 'Problem exploration', lines: ['What challenges do you experience?', 'Tell me about the last time this happened.'], talk: [['E', 'Can you tell me about the last time something went wrong with a slip?'], ['C', 'Friday. One fell behind the counter. A family came to collect and nothing was ready.'], ['E', 'What did you do?'], ['C', 'I gave them the meal free.']] },
  { id: 'alternatives', name: 'Current alternatives', lines: ['How are you currently solving this problem?', 'What have you already tried?'], talk: [['E', 'What have you tried so far to prevent that?'], ['C', 'Coloured slips. And a tablet, but the wifi kept dropping.']] },
  { id: 'impact', name: 'Impact', lines: ['How often does this happen?', 'Does it cost you time, money or effort?'], talk: [['E', 'How often does an order get missed?'], ['C', 'Once a week, maybe. Friday’s cost me about Rs. 6,000.']] },
  { id: 'close', name: 'Conclusion', lines: ['Is there anything else I should understand?', 'Would you be comfortable with a follow-up conversation?'], talk: [['E', 'Is there anything I should have asked?'], ['C', 'Ask my cooks. They will tell you why they hated the tablet.']] },
]

export const Slide11 = () => {
  const [all, setAll] = useState(false)
  const Bubble = ({ who, text }: { who: string; text: string }) => (
    <li className={cx('flex', who === 'C' && 'justify-end')}>
      <p className={cx('max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed sm:text-base', who === 'E' ? 'bg-navy-900 text-white' : 'bg-orange-100')}>
        <span className="block text-xs opacity-80">{who === 'E' ? 'Entrepreneur' : 'Customer'}</span>
        {text}
      </p>
    </li>
  )
  return (
    <div className="space-y-4">
      <Picker
        id="stages"
        label="Interview stages"
        items={STAGES}
        render={(s) => (
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <ul className="mt-4 space-y-3 text-base">
                {s.lines.map((l) => <li key={l} className="border-l-4 border-orange-500 pl-3 leading-snug">{l}</li>)}
              </ul>
            </div>
            <ul className="space-y-3" aria-label="Simulated conversation">
              {s.talk.map(([who, text]) => <Bubble key={text} who={who} text={text} />)}
            </ul>
          </div>
        )}
      />
      <Disclosure title="Read the whole simulated conversation" open={all} onToggle={setAll}>
        <ul className="mx-auto max-w-2xl space-y-3">
          {STAGES.flatMap((s) => s.talk).map(([who, text]) => <Bubble key={text} who={who} text={text} />)}
        </ul>
      </Disclosure>
    </div>
  )
}
