export type ViewMode = 'student' | 'instructor'

/** Where a piece of data came from. Shown everywhere data is shown. */
export type DataKind = 'demo' | 'idea' | 'model' | 'mock' | 'real'

export type Objective =
  | 'background'
  | 'existence'
  | 'frequency'
  | 'severity'
  | 'alternatives'
  | 'payment'
  | 'access'
  | 'closing'

/** A pausable clock stored as timestamps, so it survives refreshes and throttled tabs. */
export interface Clock {
  accumulatedMs: number
  startedAt: number | null
}

export interface Question {
  id: string
  text: string
  objective: Objective
  followUps: string[]
  source: 'bank' | 'custom'
  /** Student's own answers to the six-point quality checklist. */
  checklist: boolean[]
}

// ---------- Mock interview (practice) ----------

export interface MockSetup {
  studentName: string
  ideaName: string
  ideaDescription: string
  targetCustomer: string
  problem: string
  assumptions: string[]
}

export interface MockAnswer {
  answer: string
  followUp: string
}

export interface MockSession {
  interviewer: string
  participant: string
  date: string
  role: string
  mode: 'peer' | 'persona'
  personaId: string
  index: number
  started: boolean
  completed: boolean
  clock: Clock
  answers: Record<string, MockAnswer>
}

export interface MockReflection {
  learned: string
  challenged: string
  usefulQuestions: string
  improveQuestions: string
  unexpected: string
  changes: string
}

export interface MockInterview {
  id: string
  step: number
  setup: MockSetup
  questions: Question[]
  session: MockSession
  reflection: MockReflection
  submittedAt: string | null
}

// ---------- Real customer validation ----------

export type Experience = 'yes' | 'partly' | 'no'
export type Frequency = 'daily' | 'weekly' | 'monthly' | 'rarely' | 'never'
export type Satisfaction = 'satisfied' | 'neutral' | 'dissatisfied' | 'none'

export interface RealInterview {
  id: string
  participantId: string
  segment: string
  date: string
  questionIds: string[]
  responses: Record<string, string>
  quotes: string
  observed: string
  experiences: Experience | ''
  frequency: Frequency | ''
  severity: number | null
  solutions: string[]
  satisfaction: Satisfaction | ''
  /** Rs. per month, only when the participant volunteered it. */
  spending: number | null
  notes: string
}

export type HypothesisStatus = 'supported' | 'challenged' | 'insufficient'

export interface Hypothesis {
  id: string
  statement: string
  evidence: string
  supporting: string
  contradictory: string
  status: HypothesisStatus
  nextAction: string
}

export interface RealPlan {
  teamName: string
  ideaName: string
  ideaDescription: string
  problem: string
  objectives: string
  segment: string
  methods: string[]
  methodNotes: string
  plannedParticipants: number
}

export type Decision = 'continue' | 'refine' | 'pivot'

export interface RealConclusion {
  themes: string[]
  findings: string[]
  insights: string[]
  limitations: string
  improvements: string
  decision: Decision | ''
  rationale: string
  nextSteps: string
}

export interface RealProject {
  plan: RealPlan
  questions: Question[]
  hypotheses: Hypothesis[]
  interviews: RealInterview[]
  /** Interview currently being written, kept so a refresh never loses it. */
  draft: RealInterview | null
  conclusion: RealConclusion
}

// ---------- Idea lab (brainstorming) ----------

export interface Observation {
  id: string
  environment: string
  problem: string
  who: string
  current: string
  impact: string
  source: string
}

export interface Combo {
  customer: string
  problem: string
  capability: string
}

export interface Idea extends Combo {
  id: string
  name: string
  statement: string
  /** Observation that inspired the idea, if any. */
  observationId: string
  serious: number | null
  reach: number | null
  know: number | null
}

export interface AiNote {
  observationId: string
  note: string
}

export interface IdeaLab {
  studentName: string
  mindset: { skills: string; industries: string; problems: string; reach: string }
  observations: Observation[]
  /** Observation being written, kept so a refresh never loses it. */
  draft: Observation | null
  aiNotes: Record<string, AiNote>
  combo: Combo
  ideas: Idea[]
  strength: {
    ideaId: string
    advantages: string[]
    specific: string
    difference: string
    hardToCopy: string
    withoutAi: string
    stronger: string
  }
}

// ---------- Business model lab ----------

export type BlockId = 'segments' | 'value' | 'channels' | 'relationships' | 'revenue' | 'activities' | 'partners' | 'resources' | 'costs'
export type NoteStatus = 'assumption' | 'supported' | 'challenged' | 'needs'
export type NoteColour = 'yellow' | 'orange' | 'blue' | 'green' | 'pink'

export interface CanvasNote {
  id: string
  block: BlockId
  text: string
  colour: NoteColour
  status: NoteStatus
  /** Lesson answer this note came from. Empty for notes written on the canvas. */
  source: string
  /** True once changed on the canvas, so the lesson no longer overwrites it. */
  edited: boolean
}

export interface BmcActivity { id: string; text: string; group: string; level: string }
export interface BmcPartner { id: string; name: string; gives: string; gets: string; why: string; risk: string; alternative: string; status: string }
export interface BmcResource { id: string; name: string; category: string; purpose: string; status: string; method: string; cost: number; priority: string }

/** Monthly estimates unless named otherwise. A revenue row counts only when it is switched on. */
export interface BmcMoney {
  useSales: boolean
  customers: number
  price: number
  frequency: number
  useSubscriptions: boolean
  subscribers: number
  fee: number
  useCommission: boolean
  transactions: number
  averageSale: number
  commission: number
  useOther: boolean
  otherIncome: number
  fixed: number
  variable: number
  volume: number
  annual: number
  startup: number
  unitPrice: number
}

export interface BmcContent {
  name: string
  about: string
  currency: string
  notes: CanvasNote[]
  /** Lesson answers keyed as "block.field". */
  answers: Record<string, string>
  /** Channels chosen for each customer journey stage. */
  journey: Record<string, string[]>
  revenueModels: string[]
  activities: BmcActivity[]
  partners: BmcPartner[]
  resources: BmcResource[]
  money: BmcMoney
}

export interface BmcVersion { id: string; name: string; reason: string; savedAt: string; content: BmcContent }

export interface BusinessModel extends BmcContent {
  studentName: string
  versions: BmcVersion[]
}

// ---------- App ----------

export interface ProblemStatement {
  idea: string
  customer: string
  problem: string
  situation: string
  impact: string
}

export interface AppState {
  view: ViewMode
  slide: number
  /** Answers to slide activities, keyed by activity id. */
  activities: Record<string, unknown>
  statement: ProblemStatement
  sessionClock: Clock
  mock: MockInterview
  mockInterviews: MockInterview[]
  real: RealProject
  lab: IdeaLab
  bmc: BusinessModel
}
