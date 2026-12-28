import type { MockInterview, Observation, RealInterview, RealProject } from '@/types'
import { filled } from './utils'

export type Errors = Record<string, string>

const need = (errors: Errors, key: string, value: string, message: string) => {
  if (!value.trim()) errors[key] = message
}

export const MIN_QUESTIONS = 3

/** Validation for each playground step. An empty object means the step is complete. */
export const mockErrors = (m: MockInterview, step: number): Errors => {
  const e: Errors = {}
  if (step === 0) {
    need(e, 'studentName', m.setup.studentName, 'Enter a student or team name.')
    need(e, 'ideaName', m.setup.ideaName, 'Enter a name for the business idea.')
    need(e, 'ideaDescription', m.setup.ideaDescription, 'Describe the business idea.')
    need(e, 'targetCustomer', m.setup.targetCustomer, 'Describe the target customer.')
    need(e, 'problem', m.setup.problem, 'Write the problem statement.')
    if (!filled(m.setup.assumptions).length) e.assumptions = 'Add at least one assumption to validate.'
  }
  if (step === 1) {
    const n = m.questions.filter((q) => q.text.trim()).length
    if (n < MIN_QUESTIONS) e.questions = `Prepare at least ${MIN_QUESTIONS} questions. You have ${n}.`
    else if (n < m.questions.length) e.questions = 'One of your questions is empty. Write it or remove it.'
  }
  if (step === 2) {
    Object.assign(e, sessionErrors(m))
    if (!m.questions.some((q) => m.session.answers[q.id]?.answer.trim())) e.answers = 'Record an answer to at least one question.'
    if (!m.session.completed) e.completed = 'Finish the interview.'
  }
  if (step === 3) {
    need(e, 'learned', m.reflection.learned, 'Write what you learned.')
    need(e, 'challenged', m.reflection.challenged, 'Write which assumptions were challenged, or “None yet”.')
    need(e, 'usefulQuestions', m.reflection.usefulQuestions, 'Write which questions gave useful answers.')
    need(e, 'improveQuestions', m.reflection.improveQuestions, 'Write which questions should be improved.')
    need(e, 'unexpected', m.reflection.unexpected, 'Write any unexpected findings, or “None”.')
    need(e, 'changes', m.reflection.changes, 'Write what you will change before real interviews.')
  }
  return e
}

export const sessionErrors = (m: Pick<MockInterview, 'session'>): Errors => {
  const e: Errors = {}
  need(e, 'interviewer', m.session.interviewer, 'Enter the interviewer’s name.')
  need(e, 'participant', m.session.participant, m.session.mode === 'persona' ? 'Choose a fictional customer.' : 'Enter a name or identifier for the participant.')
  need(e, 'role', m.session.role, 'Enter the customer role being played.')
  need(e, 'date', m.session.date, 'Choose the interview date.')
  return e
}

export const looksPersonal = (s: string) => /@|\d[\d\s-]{6,}\d/.test(s)

export const interviewErrors = (i: RealInterview, others: RealInterview[]): Errors => {
  const e: Errors = {}
  const id = i.participantId.trim()
  if (!id) e.participantId = 'Enter an identifier such as P01.'
  else if (looksPersonal(id)) e.participantId = 'Use a code such as P01, not an email address or phone number.'
  else if (others.some((o) => o.id !== i.id && o.participantId.trim().toLowerCase() === id.toLowerCase())) e.participantId = 'This identifier is already used by another interview.'
  need(e, 'segment', i.segment, 'Enter the customer segment.')
  need(e, 'date', i.date, 'Choose the interview date.')
  if (!i.experiences) e.experiences = 'Choose whether the customer experiences the problem.'
  if (!i.frequency) e.frequency = 'Choose how often it happens.'
  if (i.severity === null) e.severity = 'Choose how severe it is.'
  if (!i.satisfaction) e.satisfaction = 'Choose how satisfied the customer is today.'
  if (!Object.values(i.responses).some((r) => r.trim()) && !i.quotes.trim() && !i.observed.trim())
    e.evidence = 'Record at least one answer, quote or observed behaviour.'
  return e
}

export const planErrors = (r: RealProject): Errors => {
  const e: Errors = {}
  need(e, 'teamName', r.plan.teamName, 'Enter your team name.')
  need(e, 'ideaName', r.plan.ideaName, 'Enter the business idea.')
  need(e, 'problem', r.plan.problem, 'Write the problem statement.')
  need(e, 'objectives', r.plan.objectives, 'Write at least one research objective.')
  need(e, 'segment', r.plan.segment, 'Describe the target customer segment.')
  if (!r.hypotheses.some((h) => h.statement.trim())) e.hypotheses = 'Add at least one hypothesis.'
  if (!r.plan.methods.length) e.methods = 'Select at least one data collection method.'
  if (!r.questions.some((q) => q.text.trim())) e.questions = 'Prepare at least one interview question.'
  return e
}

export const conclusionErrors = (r: RealProject): Errors => {
  const e: Errors = {}
  if (!r.interviews.length) e.interviews = 'Record at least one real customer interview.'
  if (!r.conclusion.decision) e.decision = 'Choose continue, refine or pivot.'
  need(e, 'rationale', r.conclusion.rationale, 'Explain the evidence behind your decision.')
  need(e, 'nextSteps', r.conclusion.nextSteps, 'Write your next steps.')
  return e
}

export const MIN_OBSERVATIONS = 5

export const observationErrors = (o: Observation): Errors => {
  const e: Errors = {}
  need(e, 'environment', o.environment, 'Choose the environment.')
  need(e, 'who', o.who, 'Describe who experiences the problem.')
  if (looksPersonal(o.who)) e.who = 'Describe a group, not a person’s contact details.'
  need(e, 'problem', o.problem, 'Describe the problem you observed.')
  need(e, 'current', o.current, 'Write how people deal with it today.')
  need(e, 'impact', o.impact, 'Write the negative impact.')
  need(e, 'source', o.source, 'Choose where the observation came from.')
  return e
}
