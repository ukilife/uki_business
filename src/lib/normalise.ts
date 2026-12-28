/**
 * Coerces unknown JSON (localStorage or an imported file) into the shapes the app expects.
 * Unknown keys are dropped; wrong types fall back to safe defaults.
 */
import type {
  AppState, BlockId, BmcContent, BusinessModel, CanvasNote, Clock, Hypothesis, Idea, IdeaLab, MockInterview, Objective, Observation, Question, RealInterview, RealProject,
} from '@/types'
import { emptyActivity, emptyContent, emptyPartner, emptyResource, emptyInterview, emptyLab, emptyMock, emptyObservation, emptyReal, emptyState } from '@/store/defaults'
import { newId } from './utils'

type Obj = Record<string, unknown>
const obj = (v: unknown): Obj => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Obj) : {})
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
const str = (v: unknown, d = '') => (typeof v === 'string' ? v : d)
const num = (v: unknown, d: number, min = 0, max = Number.MAX_SAFE_INTEGER) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d
const strs = (v: unknown) => arr(v).filter((x): x is string => typeof x === 'string')
const oneOf = <T extends string>(v: unknown, options: readonly T[], d: T): T =>
  options.includes(v as T) ? (v as T) : d
/** Overwrites each string field of `base` with the matching string from `v`. */
const strFields = <T extends object>(base: T, v: unknown): T => {
  const src = obj(v)
  const out = { ...base } as Obj
  for (const k of Object.keys(base)) if (typeof out[k] === 'string') out[k] = str(src[k], out[k] as string)
  return out as T
}

const OBJECTIVES: readonly Objective[] = [
  'background', 'existence', 'frequency', 'severity', 'alternatives', 'payment', 'access', 'closing',
]

const clock = (v: unknown): Clock => {
  const c = obj(v)
  return {
    accumulatedMs: num(c.accumulatedMs, 0),
    startedAt: typeof c.startedAt === 'number' && c.startedAt <= Date.now() ? c.startedAt : null,
  }
}

const question = (v: unknown): Question => {
  const q = obj(v)
  return {
    id: str(q.id) || newId(),
    text: str(q.text),
    objective: oneOf(q.objective, OBJECTIVES, 'existence'),
    followUps: strs(q.followUps),
    source: oneOf(q.source, ['bank', 'custom'] as const, 'custom'),
    checklist: Array.from({ length: 6 }, (_, i) => arr(q.checklist)[i] === true),
  }
}

export const normaliseMock = (v: unknown): MockInterview => {
  const m = obj(v)
  const base = emptyMock()
  const s = obj(m.session)
  const questions = arr(m.questions).map(question)
  const assumptions = strs(obj(m.setup).assumptions)
  return {
    id: str(m.id) || base.id,
    step: num(m.step, 0, 0, 4),
    setup: { ...strFields(base.setup, m.setup), assumptions: assumptions.length ? assumptions : [''] },
    questions,
    session: {
      ...strFields(base.session, s),
      mode: oneOf(s.mode, ['peer', 'persona'] as const, 'peer'),
      index: num(s.index, 0, 0, Math.max(0, questions.length - 1)),
      started: s.started === true,
      completed: s.completed === true,
      clock: clock(s.clock),
      answers: Object.fromEntries(
        Object.entries(obj(s.answers)).map(([k, a]) => [k, { answer: str(obj(a).answer), followUp: str(obj(a).followUp) }]),
      ),
    },
    reflection: strFields(base.reflection, m.reflection),
    submittedAt: str(m.submittedAt) || null,
  }
}

export const normaliseInterview = (v: unknown): RealInterview => {
  const r = obj(v)
  const base = emptyInterview()
  return {
    ...strFields(base, r),
    id: str(r.id) || base.id,
    questionIds: strs(r.questionIds),
    responses: Object.fromEntries(Object.entries(obj(r.responses)).map(([k, a]) => [k, str(a)])),
    experiences: oneOf(r.experiences, ['yes', 'partly', 'no', ''] as const, ''),
    frequency: oneOf(r.frequency, ['daily', 'weekly', 'monthly', 'rarely', 'never', ''] as const, ''),
    severity: typeof r.severity === 'number' ? Math.round(num(r.severity, 3, 1, 5)) : null,
    solutions: strs(r.solutions),
    satisfaction: oneOf(r.satisfaction, ['satisfied', 'neutral', 'dissatisfied', 'none', ''] as const, ''),
    spending: typeof r.spending === 'number' ? num(r.spending, 0) : null,
  }
}

const hypothesis = (v: unknown): Hypothesis => {
  const h = obj(v)
  return {
    id: str(h.id) || newId(),
    statement: str(h.statement),
    evidence: str(h.evidence),
    supporting: str(h.supporting),
    contradictory: str(h.contradictory),
    status: oneOf(h.status, ['supported', 'challenged', 'insufficient'] as const, 'insufficient'),
    nextAction: str(h.nextAction),
  }
}

export const normaliseReal = (v: unknown): RealProject => {
  const r = obj(v)
  const base = emptyReal()
  const plan = obj(r.plan)
  const c = obj(r.conclusion)
  return {
    plan: {
      ...strFields(base.plan, plan),
      methods: Array.isArray(plan.methods) ? strs(plan.methods) : base.plan.methods,
      plannedParticipants: Math.round(num(plan.plannedParticipants, 5, 1, 500)),
    },
    questions: arr(r.questions).map(question),
    hypotheses: arr(r.hypotheses).map(hypothesis),
    interviews: arr(r.interviews).map(normaliseInterview),
    draft: r.draft ? normaliseInterview(r.draft) : null,
    conclusion: {
      ...strFields(base.conclusion, c),
      themes: strs(c.themes),
      findings: strs(c.findings),
      insights: strs(c.insights),
      decision: oneOf(c.decision, ['continue', 'refine', 'pivot', ''] as const, ''),
    },
  }
}

const observation = (v: unknown): Observation => {
  const base = strFields(emptyObservation(), v)
  return { ...base, id: base.id || newId() }
}

const rating = (v: unknown) => (typeof v === 'number' ? Math.round(num(v, 3, 1, 5)) : null)

const idea = (v: unknown): Idea => {
  const i = obj(v)
  return {
    ...strFields({ id: newId(), name: '', customer: '', problem: '', capability: '', statement: '', observationId: '' }, i),
    serious: rating(i.serious),
    reach: rating(i.reach),
    know: rating(i.know),
  }
}

export const normaliseLab = (v: unknown): IdeaLab => {
  const l = obj(v)
  const base = emptyLab()
  return {
    studentName: str(l.studentName),
    mindset: strFields(base.mindset, l.mindset),
    observations: arr(l.observations).map(observation),
    draft: l.draft ? observation(l.draft) : null,
    aiNotes: Object.fromEntries(Object.entries(obj(l.aiNotes)).map(([k, n]) => [k, { observationId: str(obj(n).observationId), note: str(obj(n).note) }])),
    combo: strFields(base.combo, l.combo),
    ideas: arr(l.ideas).map(idea),
    strength: { ...strFields(base.strength, l.strength), advantages: strs(obj(l.strength).advantages) },
  }
}

const BLOCK_IDS: readonly BlockId[] = ['segments', 'value', 'channels', 'relationships', 'revenue', 'activities', 'partners', 'resources', 'costs']

const canvasNote = (v: unknown): CanvasNote[] => {
  const n = obj(v)
  const block = BLOCK_IDS.find((b) => b === n.block)
  if (!block || !str(n.text).trim()) return []
  return [{
    id: str(n.id) || newId(),
    block,
    text: str(n.text),
    colour: oneOf(n.colour, ['yellow', 'orange', 'blue', 'green', 'pink'] as const, 'yellow'),
    status: oneOf(n.status, ['assumption', 'supported', 'challenged', 'needs'] as const, 'assumption'),
    source: str(n.source),
    edited: n.edited === true,
  }]
}

const bmcContent = (v: unknown): BmcContent => {
  const b = obj(v)
  const base = emptyContent()
  const money = obj(b.money)
  const row = <T extends { id: string }>(empty: T) => (x: unknown): T => {
    const r = strFields(empty, x)
    return { ...r, id: r.id || newId() }
  }
  return {
    ...strFields({ name: '', about: '', currency: base.currency }, b),
    notes: arr(b.notes).flatMap(canvasNote),
    answers: Object.fromEntries(Object.entries(obj(b.answers)).map(([k, a]) => [k, str(a)])),
    journey: Object.fromEntries(Object.entries(obj(b.journey)).map(([k, a]) => [k, strs(a)])),
    revenueModels: strs(b.revenueModels),
    activities: arr(b.activities).map((x) => row(emptyActivity())(x)),
    partners: arr(b.partners).map((x) => row(emptyPartner())(x)),
    resources: arr(b.resources).map((x) => ({ ...row(emptyResource())(x), cost: num(obj(x).cost, 0) })),
    money: Object.fromEntries(Object.entries(base.money).map(([k, d]) => [k, typeof d === 'boolean' ? money[k] === true : num(money[k], d as number)])) as unknown as BmcContent['money'],
  }
}

export const normaliseBmc = (v: unknown): BusinessModel => {
  const b = obj(v)
  return {
    ...bmcContent(b),
    studentName: str(b.studentName),
    versions: arr(b.versions).map((x) => {
      const r = obj(x)
      return { ...strFields({ id: newId(), name: 'Version', reason: '', savedAt: '' }, r), content: bmcContent(r.content) }
    }),
  }
}

export const normaliseState = (v: unknown): AppState => {
  const s = obj(v)
  const base = emptyState()
  return {
    view: oneOf(s.view, ['student', 'instructor'] as const, 'student'),
    slide: Math.round(num(s.slide, 0, 0, 14)),
    activities: obj(s.activities),
    statement: strFields(base.statement, s.statement),
    sessionClock: clock(s.sessionClock),
    mock: s.mock ? normaliseMock(s.mock) : base.mock,
    mockInterviews: arr(s.mockInterviews).map(normaliseMock),
    real: normaliseReal(s.real),
    lab: normaliseLab(s.lab),
    bmc: normaliseBmc(s.bmc),
  }
}
