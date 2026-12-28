import type { AppState, IdeaLab, MockInterview, Observation, RealInterview, RealProject } from '@/types'
import { newId, today } from '@/lib/utils'

export const emptyMock = (): MockInterview => ({
  id: newId(),
  step: 0,
  setup: { studentName: '', ideaName: '', ideaDescription: '', targetCustomer: '', problem: '', assumptions: [''] },
  questions: [],
  session: {
    interviewer: '',
    participant: '',
    date: today(),
    role: '',
    mode: 'peer',
    personaId: '',
    index: 0,
    started: false,
    completed: false,
    clock: { accumulatedMs: 0, startedAt: null },
    answers: {},
  },
  reflection: { learned: '', challenged: '', usefulQuestions: '', improveQuestions: '', unexpected: '', changes: '' },
  submittedAt: null,
})

export const emptyInterview = (participantId = '', segment = ''): RealInterview => ({
  id: newId(),
  participantId,
  segment,
  date: today(),
  questionIds: [],
  responses: {},
  quotes: '',
  observed: '',
  experiences: '',
  frequency: '',
  severity: null,
  solutions: [],
  satisfaction: '',
  spending: null,
  notes: '',
})

export const emptyReal = (): RealProject => ({
  plan: {
    teamName: '',
    ideaName: '',
    ideaDescription: '',
    problem: '',
    objectives: '',
    segment: '',
    methods: ['interviews'],
    methodNotes: '',
    plannedParticipants: 5,
  },
  questions: [],
  hypotheses: [],
  interviews: [],
  draft: null,
  conclusion: {
    themes: [],
    findings: [],
    insights: [],
    limitations: '',
    improvements: '',
    decision: '',
    rationale: '',
    nextSteps: '',
  },
})

export const emptyObservation = (environment = ''): Observation => ({
  id: newId(), environment, problem: '', who: '', current: '', impact: '', source: '',
})

export const emptyLab = (): IdeaLab => ({
  studentName: '',
  mindset: { skills: '', industries: '', problems: '', reach: '' },
  observations: [],
  draft: null,
  aiNotes: {},
  combo: { customer: 'Farmers', problem: 'Language barriers', capability: 'Voice assistant' },
  ideas: [],
  strength: { ideaId: '', advantages: [], specific: '', difference: '', hardToCopy: '', withoutAi: '', stronger: '' },
})

export const emptyState = (): AppState => ({
  view: 'student',
  slide: 0,
  activities: {},
  statement: { idea: '', customer: '', problem: '', situation: '', impact: '' },
  sessionClock: { accumulatedMs: 0, startedAt: null },
  mock: emptyMock(),
  mockInterviews: [],
  real: emptyReal(),
  lab: emptyLab(),
})
