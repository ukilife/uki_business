import type { MockInterview } from '@/types'
import { OBJECTIVES } from '@/content/objectives'
import { elapsed } from '@/lib/clock'
import { filled, formatClock, formatDate, slug } from '@/lib/utils'
import { orEmpty, type Block, type Report } from './types'

export const buildMockReport = (m: MockInterview): Report => {
  const { setup, session, reflection, questions } = m
  const persona = session.mode === 'persona'
  const blocks: Block[] = [
    {
      t: 'callout',
      text: persona
        ? 'This is a practice report. The customer was fictional and the replies were scripted, so nothing here is evidence about the market.'
        : 'This is a practice report. Another student played the customer, so nothing here is evidence about the market.',
    },
    { t: 'section', title: 'Student and business information' },
    {
      t: 'kv',
      rows: [
        ['Student or team', orEmpty(setup.studentName)],
        ['Business idea', orEmpty(setup.ideaName)],
        ['Description', orEmpty(setup.ideaDescription)],
        ['Interviewer', orEmpty(session.interviewer)],
        ['Participant', orEmpty(session.participant)],
        ['Role played', orEmpty(session.role)],
        ['Interview date', formatDate(session.date)],
        ['Time used', elapsed(session.clock) ? `${formatClock(Math.min(180_000, elapsed(session.clock)))} of 3:00` : 'Timer not used'],
      ],
    },
    { t: 'section', title: 'Problem statement' },
    { t: 'p', text: orEmpty(setup.problem) },
    { t: 'sub', text: 'Assumptions to validate' },
    { t: 'list', items: filled(setup.assumptions).length ? filled(setup.assumptions) : ['Not recorded'] },
    { t: 'section', title: 'Target customer' },
    { t: 'p', text: orEmpty(setup.targetCustomer) },
    { t: 'section', title: 'Prepared questions' },
    {
      t: 'table',
      head: ['No.', 'Question', 'Follow-up questions', 'Objective', 'Checklist'],
      widths: [8, 40, 32, 18, 14],
      rows: questions.map((q, i) => [String(i + 1), q.text, filled(q.followUps).join('\n') || 'None', OBJECTIVES[q.objective], `${q.checklist.filter(Boolean).length} of 6`]),
    },
    { t: 'section', title: 'Interview answers and follow-up notes' },
    ...questions.map((q, i): Block => {
      const a = session.answers[q.id]
      return { t: 'qa', label: `Question ${i + 1}`, question: q.text, answer: a?.answer.trim() || 'Not answered', notes: a?.followUp.trim() || undefined }
    }),
    { t: 'section', title: 'Student reflection' },
    { t: 'sub', text: 'What did you learn?' },
    { t: 'p', text: orEmpty(reflection.learned) },
    { t: 'sub', text: 'Which assumptions were challenged?' },
    { t: 'p', text: orEmpty(reflection.challenged) },
    { t: 'sub', text: 'What questions generated useful answers?' },
    { t: 'p', text: orEmpty(reflection.usefulQuestions) },
    { t: 'sub', text: 'What unexpected findings did you discover?' },
    { t: 'p', text: orEmpty(reflection.unexpected) },
    { t: 'section', title: 'Improvements required' },
    { t: 'sub', text: 'Questions to improve' },
    { t: 'p', text: orEmpty(reflection.improveQuestions) },
    { t: 'sub', text: 'Changes before interviewing real customers' },
    { t: 'p', text: orEmpty(reflection.changes) },
  ]
  return {
    kind: 'mock',
    title: 'Mock Customer Interview Report',
    label: 'PRACTICE INTERVIEW REPORT',
    subtitle: orEmpty(setup.ideaName),
    meta: `${orEmpty(setup.studentName)}, ${formatDate(session.date)}`,
    footer: 'Practice only. Not market evidence.',
    filename: `mock-interview-${slug(setup.ideaName)}-${session.date}.pdf`,
    blocks,
  }
}
