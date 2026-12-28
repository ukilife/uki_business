import type { Decision, HypothesisStatus, RealProject } from '@/types'
import { METHODS } from '@/content/methods'
import { OBJECTIVES } from '@/content/objectives'
import { analyse, EXPERIENCE, FREQUENCY, SATISFACTION, SEVERITY } from '@/lib/analysis'
import { filled, formatDate, rupees, slug, today } from '@/lib/utils'
import { orEmpty, type Block, type Report } from './types'

export const STATUS: Record<HypothesisStatus, string> = { supported: 'Supported', challenged: 'Challenged', insufficient: 'Insufficient evidence' }
export const DECISION: Record<Decision, string> = { continue: 'Continue', refine: 'Refine', pivot: 'Pivot' }

const list = (items: string[]): Block => ({ t: 'list', items: filled(items).length ? filled(items) : ['Not recorded'] })

export const buildRealReport = (r: RealProject): Report => {
  const { plan, conclusion: c } = r
  const a = analyse(r.interviews)
  const hypotheses = r.hypotheses.filter((h) => h.statement.trim())
  const questions = r.questions.filter((q) => q.text.trim())
  const methods = METHODS.filter((m) => plan.methods.includes(m.id))
  const dates = r.interviews.map((i) => i.date).sort()
  const against = hypotheses.filter((h) => h.contradictory.trim())

  const blocks: Block[] = [
    { t: 'section', title: 'Business idea overview' },
    { t: 'kv', rows: [['Team', orEmpty(plan.teamName)], ['Business idea', orEmpty(plan.ideaName)], ['Description', orEmpty(plan.ideaDescription)]] },
    { t: 'section', title: 'Target customer profile' },
    { t: 'p', text: orEmpty(plan.segment) },
    { t: 'section', title: 'Problem statement' },
    { t: 'p', text: orEmpty(plan.problem) },
    { t: 'section', title: 'Research objectives' },
    { t: 'p', text: orEmpty(plan.objectives) },
    { t: 'section', title: 'Assumptions' },
    { t: 'list', ordered: true, items: hypotheses.length ? hypotheses.map((h) => h.statement) : ['Not recorded'] },
    { t: 'section', title: 'Data collection methodology' },
    {
      t: 'kv',
      rows: [
        ['Methods', methods.map((m) => m.name).join(', ') || 'Not recorded'],
        ['Approach', orEmpty(plan.methodNotes)],
        ['Interviews', `${a.total} completed of ${plan.plannedParticipants} planned`],
        ['Dates', dates.length ? (dates[0] === dates.at(-1) ? formatDate(dates[0]) : `${formatDate(dates[0])} to ${formatDate(dates.at(-1)!)}`) : 'Not recorded'],
      ],
    },
    { t: 'section', title: 'Interview questions' },
    questions.length
      ? { t: 'table', head: ['No.', 'Question', 'Follow-up questions', 'Objective'], widths: [8, 45, 35, 20], rows: questions.map((q, i) => [String(i + 1), q.text, filled(q.followUps).join('\n') || 'None', OBJECTIVES[q.objective]]) }
      : { t: 'p', text: 'Not recorded' },
    { t: 'section', title: 'Customer interview findings' },
  ]

  if (!r.interviews.length) blocks.push({ t: 'p', text: 'No interviews have been recorded.' })
  for (const i of r.interviews) {
    blocks.push(
      { t: 'sub', text: `${i.participantId}, ${i.segment}, ${formatDate(i.date)}` },
      {
        t: 'kv',
        rows: [
          ['Has the problem', i.experiences ? EXPERIENCE[i.experiences] : 'Not recorded'],
          ['Frequency', i.frequency ? FREQUENCY[i.frequency] : 'Not recorded'],
          ['Severity', i.severity ? `${i.severity} of 5, ${SEVERITY[i.severity - 1].toLowerCase()}` : 'Not recorded'],
          ['Current solutions', filled(i.solutions).join(', ') || 'None recorded'],
          ['Satisfaction', i.satisfaction ? SATISFACTION[i.satisfaction] : 'Not recorded'],
          ['Current spending', i.spending === null ? 'Not disclosed' : `${rupees(i.spending)} a month`],
        ],
      },
    )
    for (const q of questions) {
      const answer = i.responses[q.id]?.trim()
      if (answer) blocks.push({ t: 'qa', label: 'Question', question: q.text, answer })
    }
    const extra: [string, string][] = [['Direct quotes', i.quotes], ['Observed behaviour', i.observed], ['Additional observations', i.notes]]
    const rows = extra.filter(([, v]) => v.trim())
    if (rows.length) blocks.push({ t: 'kv', rows })
  }

  blocks.push({ t: 'section', title: 'Quantitative results' })
  if (a.total) {
    blocks.push(
      {
        t: 'stats',
        items: [
          { label: 'Interviews completed', value: `${a.total} of ${plan.plannedParticipants}` },
          { label: 'Have the problem', value: `${a.experiencing} of ${a.total}` },
          { label: 'Dissatisfied with current solution', value: a.satisfactionKnown ? `${a.dissatisfied} of ${a.satisfactionKnown}` : 'No data' },
          { label: 'Average severity', value: a.averageSeverity === null ? 'No data' : `${a.averageSeverity.toFixed(1)} of 5` },
        ],
      },
      { t: 'bars', title: 'How often the problem happens (customers)', data: a.frequency },
      { t: 'bars', title: 'How severe the problem is (customers)', data: a.severity },
    )
    if (a.solutions.length) blocks.push({ t: 'bars', title: 'Current solutions used (customers)', data: a.solutions })
    blocks.push({
      t: 'p',
      text: a.spending
        ? `${a.spending.count} of ${a.total} customers shared their current spending. The average is ${rupees(a.spending.average)} a month, ranging from ${rupees(a.spending.min)} to ${rupees(a.spending.max)}.`
        : 'No customer shared their current spending.',
    })
  } else blocks.push({ t: 'p', text: 'No interviews have been recorded.' })

  blocks.push(
    { t: 'section', title: 'Qualitative findings' },
    { t: 'sub', text: 'Recurring themes' }, list(c.themes),
    { t: 'sub', text: 'Key findings' }, list(c.findings),
    { t: 'sub', text: 'Customer insights' }, list(c.insights),
    { t: 'section', title: 'Assumption validation' },
    hypotheses.length
      ? {
          t: 'table',
          head: ['Assumption', 'Evidence collected', 'Supporting', 'Contradictory', 'Status', 'Next action'],
          widths: [22, 20, 20, 20, 16, 18],
          rows: hypotheses.map((h) => [h.statement, orEmpty(h.evidence), orEmpty(h.supporting), orEmpty(h.contradictory), STATUS[h.status], orEmpty(h.nextAction)]),
        }
      : { t: 'p', text: 'Not recorded' },
    { t: 'section', title: 'Contradictory evidence and limitations' },
    { t: 'sub', text: 'Contradictory evidence' },
    against.length ? { t: 'list', items: against.map((h) => `${h.statement}: ${h.contradictory}`) } : { t: 'p', text: 'No contradictory observations were recorded.' },
    { t: 'sub', text: 'Limitations' },
    { t: 'p', text: orEmpty(c.limitations) },
    { t: 'callout', text: `These results describe ${a.total} interviewed ${a.total === 1 ? 'customer' : 'customers'}. A small sample gives initial evidence and does not prove that the whole market has the same needs.` },
    { t: 'section', title: 'Recommended improvements' },
    { t: 'p', text: orEmpty(c.improvements) },
    { t: 'section', title: 'Final decision' },
    { t: 'stats', items: [{ label: 'The team’s decision', value: c.decision ? DECISION[c.decision] : 'Not decided' }] },
    { t: 'p', text: orEmpty(c.rationale) },
    { t: 'section', title: 'Next steps' },
    { t: 'p', text: orEmpty(c.nextSteps) },
  )

  return {
    kind: 'real',
    title: 'Real Customer Validation Report',
    label: 'REAL CUSTOMER EVIDENCE',
    subtitle: orEmpty(plan.ideaName),
    meta: `${orEmpty(plan.teamName)}, ${formatDate(today())}`,
    footer: 'Recorded by students from customer interviews.',
    filename: `customer-validation-${slug(plan.ideaName)}-${today()}.pdf`,
    blocks,
  }
}
