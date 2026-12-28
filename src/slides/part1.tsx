import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Ban, Banknote, Blocks, Check, ClipboardCheck, FileSearch, Lightbulb, PackageX, Search, ShieldCheck, Target, Users, Wrench,
} from 'lucide-react'
import { ChoiceQuestion, Picker, SortActivity } from '@/components/activities'
import { Field } from '@/components/ui'
import { IdeaToEvidence } from '@/components/Illustrations'
import { buildStatement } from '@/lib/statement'
import { cx } from '@/lib/utils'
import { setState, updateMock, updateReal, useActivity, useStore } from '@/store/store'

// ---------- 1 ----------

const JOURNEY = [
  { label: 'Business Idea', icon: Lightbulb, solid: false },
  { label: 'Customer Research', icon: Users, solid: false },
  { label: 'Evidence', icon: FileSearch, solid: true },
  { label: 'Validation', icon: ShieldCheck, solid: true },
  { label: 'Product Development', icon: Blocks, solid: true },
]

export const Slide1 = () => (
  <div className="space-y-8">
    <IdeaToEvidence className="h-24 w-auto max-w-full text-navy-200 lg:absolute lg:right-10 lg:top-8 lg:h-28" />
    <ol className="grid gap-2 sm:grid-cols-5" aria-label="From business idea to product development">
      {JOURNEY.map(({ label, icon: Icon, solid }) => (
        <li
          key={label}
          className={cx(
            'flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-sm font-medium sm:flex-col sm:items-start sm:py-4',
            solid ? 'border-orange-500 bg-orange-500 text-navy-950' : 'border-dashed border-navy-300 text-white',
          )}
        >
          <Icon className="size-5 shrink-0" aria-hidden /> {label}
        </li>
      ))}
    </ol>
    <div className="rounded-xl bg-white p-5 text-navy-900 sm:p-6">
      <p className="mb-4 text-lg font-semibold leading-snug sm:text-2xl">
        What if you spend three months building a product that nobody wants?
      </p>
      <ChoiceQuestion
        id="poll"
        question="Where are you today?"
        choices={[
          { text: 'I have already spoken to potential customers.', feedback: 'A strong start. Today, check whether your questions gave you facts about past behaviour, or only opinions about your idea.' },
          { text: 'I have only discussed my idea with friends.', feedback: 'Friends want to encourage you, so their feedback is usually kinder than the market. Your next step is to find people who have the problem and do not know you.' },
          { text: 'I am working based on my assumptions.', feedback: 'Most ideas begin this way. The risk is forgetting that they are assumptions. Today you will write them down and learn how to test each one.' },
          { text: 'I haven’t identified my customers yet.', feedback: 'Then you are asking the right question at the right time. Slides 4 and 5 will help you name one specific group to start with.' },
        ]}
      />
    </div>
  </div>
)

// ---------- 2 ----------

const LADDER = [
  { name: 'Idea', proven: false, example: 'An online platform for booking sports grounds.', explain: 'A possible solution. It says what you want to make, but nothing about whether anyone needs it.' },
  { name: 'Assumption', proven: false, example: 'People struggle to find available sports grounds.', explain: 'A belief that must be true for the idea to work. It sounds like a fact, but nobody has checked it.' },
  { name: 'Evidence', proven: true, example: 'We interviewed ten players. Seven reported difficulties checking availability before booking.', explain: 'Something you observed or were told, with a source and a count. Another person could look at the same notes and agree.' },
  { name: 'Validated finding', proven: true, example: 'Initial evidence suggests that checking availability is a meaningful problem among the interviewed players.', explain: 'A careful conclusion drawn from evidence. Notice that it stays within the group you spoke to and does not claim to describe everyone.' },
]

export const Slide2 = () => {
  const [open, setOpen] = useActivity<number[]>('ladder', [])
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {LADDER.map((s, i) => {
        const isOpen = open.includes(i)
        return (
          <button
            key={s.name}
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOpen(isOpen ? open.filter((n) => n !== i) : [...open, i])}
            className={cx(s.proven ? 'proven' : 'guess', 'flex flex-col p-5 text-left transition-colors hover:bg-mist-50')}
          >
            <span className="text-xl font-semibold">{s.name}</span>
            <span className="mt-3 text-base leading-relaxed">{s.example}</span>
            {isOpen ? (
              <span className="animate-rise mt-4 border-t border-mist-200 pt-4 text-sm leading-relaxed text-mist-600">{s.explain}</span>
            ) : (
              <span className="mt-auto pt-5 text-sm font-medium text-orange-700 underline underline-offset-4">What does this mean?</span>
            )}
          </button>
        )
      })}
      <p className="text-sm text-mist-600 md:col-span-2 xl:col-span-4">
        Dashed outline: still a guess. Solid outline: backed by something you can point to.
      </p>
    </div>
  )
}

// ---------- 3 ----------

const MISTAKES = [
  { icon: Ban, text: 'Solving a problem that does not exist' },
  { icon: Target, text: 'Targeting the wrong customer' },
  { icon: Lightbulb, text: 'Building based on assumptions' },
  { icon: Search, text: 'Ignoring competitors and alternatives' },
  { icon: Banknote, text: 'Assuming customers will pay' },
  { icon: Wrench, text: 'Developing features before understanding needs' },
]

export const Slide3 = () => (
  <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
    <ul className="grid content-start gap-3 sm:grid-cols-2">
      {MISTAKES.map(({ icon: Icon, text }) => (
        <li key={text} className="rounded-xl bg-mist-100 p-4">
          <Icon className="size-6 text-orange-700" aria-hidden />
          <p className="mt-3 text-base font-medium leading-snug">{text}</p>
        </li>
      ))}
    </ul>
    <div>
      <p className="mb-4 flex items-center gap-3 text-base leading-relaxed text-mist-600">
        <PackageX className="size-8 shrink-0 text-navy-500" aria-hidden />
        A student spends four months developing an application without interviewing any potential customers.
      </p>
      <ChoiceQuestion
        id="biggest-risk"
        question="What is the biggest risk?"
        choices={[
          { text: 'The code may contain bugs.', correct: false, feedback: 'Bugs can be fixed. A product that solves the wrong problem cannot be debugged into a useful one.' },
          { text: 'A competitor may copy the idea.', correct: false, feedback: 'Possible, but nobody copies a product that has no demand. The student does not yet know whether there is any.' },
          { text: 'The application may solve a problem nobody has.', correct: true, feedback: 'Four months of work rest on an untested belief. A few conversations in the first week could have confirmed it or changed it.' },
          { text: 'The design may look outdated.', correct: false, feedback: 'Design can be improved later. If customers do not need the product, a better design will not change that.' },
        ]}
      />
    </div>
  </div>
)

// ---------- 4 ----------

const ROLES = [
  { name: 'User', def: 'Uses the product' },
  { name: 'Customer', def: 'Is in a business relationship with you' },
  { name: 'Buyer', def: 'Pays for it' },
  { name: 'Decision-maker', def: 'Approves the purchase' },
  { name: 'Beneficiary', def: 'Gains from the result' },
]

const CASES = [
  { id: 'school', name: 'School attendance system', rows: [['User', 'Teacher'], ['Buyer', 'School'], ['Decision-maker', 'Principal or management'], ['Beneficiary', 'Students and parents']], note: 'Four different people. Interviewing only teachers would miss how the school decides to buy.' },
  { id: 'food', name: 'Online food ordering', rows: [['User', 'Customer'], ['Buyer', 'Customer'], ['Business partner', 'Restaurant']], note: 'The same person uses and pays. The restaurant is a partner, and it has its own problems to understand.' },
]

export const Slide4 = () => {
  const [active, setActive] = useActivity('role-case', 'school')
  const c = CASES.find((x) => x.id === active) ?? CASES[0]
  return (
    <div className="space-y-6">
      <ul className="grid grid-cols-2 gap-2 lg:grid-cols-5">
        {ROLES.map((r) => (
          <li key={r.name} className="border-t-4 border-orange-500 bg-mist-100 px-3 py-3">
            <p className="font-semibold">{r.name}</p>
            <p className="text-sm leading-snug text-mist-600">{r.def}</p>
          </li>
        ))}
      </ul>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an example">
            {CASES.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === c.id} onClick={() => setActive(x.id)} className={cx('btn', x.id === c.id ? 'btn-dark' : 'btn-outline')}>
                {x.name}
              </button>
            ))}
          </div>
          <dl key={c.id} className="animate-rise mt-4 divide-y divide-mist-200 border-y border-mist-200">
            {c.rows.map(([role, who]) => (
              <div key={role} className="grid grid-cols-2 gap-4 py-2.5">
                <dt className="text-mist-600">{role}</dt>
                <dd className="font-medium">{who}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm leading-relaxed text-mist-600">{c.note}</p>
        </div>
        <SortActivity
          id="match-roles"
          title="Match the role: hospital appointment system"
          categories={['User', 'Buyer', 'Decision-maker', 'Beneficiary']}
          items={[
            { text: 'The receptionist who books appointments in the system all day', answer: 'User', why: 'The receptionist works with the product directly.' },
            { text: 'The hospital, which pays the yearly subscription', answer: 'Buyer', why: 'The money comes from the hospital, not from the person using the screen.' },
            { text: 'The medical director who approves new software', answer: 'Decision-maker', why: 'Without this approval there is no sale, even if every receptionist loves the product.' },
            { text: 'Patients who spend less time waiting', answer: 'Beneficiary', why: 'Patients gain from the result without using or paying for the system.' },
          ]}
        />
      </div>
    </div>
  )
}

// ---------- 5 ----------

export const Slide5 = () => {
  const statement = useStore((s) => s.statement)
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)
  const text = buildStatement(statement)
  const set = (k: keyof typeof statement) => (v: string) => {
    setCopied(false)
    setState((s) => ({ statement: { ...s.statement, [k]: v } }))
  }
  const slot = (value: string, label: string) =>
    value.trim() ? <strong className="font-semibold text-orange-700">{value.trim()}</strong> : <span className="border-b-2 border-dashed border-mist-400 text-mist-500">{label}</span>

  const copy = () => {
    updateMock((m) => ({ setup: { ...m.setup, ideaName: m.setup.ideaName || statement.idea, targetCustomer: statement.customer, problem: text } }))
    updateReal((r) => ({ plan: { ...r.plan, ideaName: r.plan.ideaName || statement.idea, segment: r.plan.segment || statement.customer, problem: r.plan.problem || text } }))
    setCopied(true)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="grid content-start gap-3">
        <Field label="Business idea" required value={statement.idea} onChange={set('idea')} placeholder="An order management tool" />
        <Field label="Target customer" required value={statement.customer} onChange={set('customer')} placeholder="small restaurant owners" />
        <Field label="Problem" required value={statement.problem} onChange={set('problem')} placeholder="struggle to manage food orders" />
        <Field label="Situation" required value={statement.situation} onChange={set('situation')} placeholder="during peak hours" />
        <Field label="Negative impact" required value={statement.impact} onChange={set('impact')} placeholder="delayed deliveries and customer complaints" />
      </div>
      <div className="space-y-4">
        <div className={cx(text ? 'proven' : 'guess', 'p-5 sm:p-6')} aria-live="polite">
          <p className="text-sm font-medium text-mist-600">Your problem statement</p>
          <p className="mt-3 text-lg leading-relaxed sm:text-xl">
            {text || (
              <>
                We believe that {slot(statement.customer, 'target customer')} experiences {slot(statement.problem, 'specific problem')} when{' '}
                {slot(statement.situation, 'situation')}, resulting in {slot(statement.impact, 'negative impact')}.
              </>
            )}
          </p>
          {text && <p className="mt-3 text-sm text-mist-600">This is now clear enough to test. It is still an assumption until customers support it.</p>}
        </div>
        {text && !copied && (
          <button type="button" className="btn btn-primary" onClick={copy}>
            <ClipboardCheck className="size-4" /> Use this in my workspaces
          </button>
        )}
        {copied && (
          <div role="status" className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-good-600"><Check className="size-4" /> Copied to your interview workspaces.</span>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/playground')}>Open the playground</button>
          </div>
        )}
        <div className="rounded-xl bg-mist-100 p-5 text-sm leading-relaxed">
          <p className="font-medium">Example</p>
          <p className="mt-1 text-mist-600">
            We believe that small restaurant owners struggle to manage daily food orders during peak hours, resulting in delayed deliveries and customer complaints.
          </p>
        </div>
      </div>
    </div>
  )
}

// ---------- 6 ----------

const AREAS = [
  { id: 'existence', name: 'Problem existence', what: 'Whether the problem is real for the people you have in mind.', why: 'If it is not real, nothing else on this list matters.', assumption: 'Restaurant owners lose orders during busy hours.', question: 'Can you tell me about the last time an order went wrong?' },
  { id: 'frequency', name: 'Problem frequency', what: 'How often the problem happens.', why: 'People rarely change their habits for something that happens once a year.', assumption: 'Orders are missed every week.', question: 'How many times did this happen in the last month?' },
  { id: 'severity', name: 'Problem severity', what: 'How much it costs in time, money, stress or trust.', why: 'A frequent but harmless problem is often simply tolerated.', assumption: 'A missed order costs the restaurant a customer.', question: 'What happened after the order was missed?' },
  { id: 'alternatives', name: 'Current alternatives', what: 'How people deal with the problem today, including doing nothing.', why: 'You must be clearly better than what they already use.', assumption: 'Owners rely on paper slips.', question: 'How do you keep track of orders now?' },
  { id: 'payment', name: 'Willingness to pay', what: 'Whether the problem is worth money to someone.', why: 'Current spending is a better sign than a promise to pay.', assumption: 'Owners already spend money on order handling.', question: 'What do you currently spend on managing orders?' },
  { id: 'access', name: 'Accessibility of customers', what: 'Whether you can reach these people at a reasonable cost.', why: 'A good product fails if you cannot find its customers.', assumption: 'Owners belong to a local business group.', question: 'Where do you go for advice about running the restaurant?' },
]

export const Slide6 = () => (
  <div className="space-y-5">
    <Picker
      id="areas"
      label="Validation areas"
      items={AREAS}
      render={(a) => (
        <div className="space-y-5">
          <p className="text-xl font-semibold leading-snug">{a.what}</p>
          <p className="leading-relaxed text-mist-600"><span className="font-medium text-navy-900">Why it matters:</span> {a.why}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="guess p-4">
              <p className="text-sm text-mist-600">Example assumption</p>
              <p className="mt-1 font-medium leading-snug">{a.assumption}</p>
            </div>
            <div className="proven p-4">
              <p className="text-sm text-mist-600">Question that tests it</p>
              <p className="mt-1 font-medium leading-snug">{a.question}</p>
            </div>
          </div>
        </div>
      )}
    />
    <p className="border-l-4 border-orange-500 pl-4 leading-relaxed">
      Validate the problem first, then the solution. A well-tested design is wasted on a problem nobody has.
    </p>
  </div>
)
