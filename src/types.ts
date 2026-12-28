export type ViewMode = 'student' | 'instructor'

/** Where a piece of data came from. Shown everywhere data is shown. */
export type DataKind = 'demo' | 'idea' | 'mock' | 'real'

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
}
