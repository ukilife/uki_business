import type { IdeaLab } from '@/types'
import { ADVANTAGES, AI_AREAS, MINDSET_PROMPTS, RATINGS, WRAPPER_PROMPTS } from '@/content/ideaLab'
import { formatDate, slug, today } from '@/lib/utils'
import { orEmpty, type Block, type Report } from './types'

const none = (text: string): Block => ({ t: 'p', text })

export const buildIdeaReport = (lab: IdeaLab): Report => {
  const { mindset, observations, ideas, strength, aiNotes } = lab
  const problemOf = (id: string) => observations.find((o) => o.id === id)?.problem
  const explored = AI_AREAS.filter((a) => aiNotes[a.id]?.note.trim())
  const chosen = ideas.find((i) => i.id === strength.ideaId)
  const advantages = ADVANTAGES.filter((a) => strength.advantages.includes(a.id))

  return {
    kind: 'idea',
    title: 'Entrepreneurial Idea Lab Report',
    label: 'BRAINSTORMING REPORT',
    subtitle: 'Think Like an Entrepreneur in the AI Era',
    meta: `${orEmpty(lab.studentName)}, ${formatDate(today())}`,
    footer: 'Early ideas. Not validated.',
    filename: `idea-lab-${slug(lab.studentName)}-${today()}.pdf`,
    blocks: [
      { t: 'callout', text: 'This report collects observations and early ideas. They are starting points for research and have not been validated with customers.' },
      { t: 'section', title: 'Entrepreneurial starting point' },
      ...MINDSET_PROMPTS.flatMap((p): Block[] => [{ t: 'sub', text: p.label }, { t: 'p', text: orEmpty(mindset[p.key]) }]),
      { t: 'section', title: 'Problems observed' },
      ...(observations.length
        ? observations.flatMap((o, i): Block[] => [
            { t: 'sub', text: `Problem ${i + 1}: ${o.environment}` },
            { t: 'kv', rows: [['Observed problem', o.problem], ['Who experiences it', o.who], ['Current solution', o.current], ['Negative impact', o.impact], ['Source', o.source]] },
          ])
        : [none('No problems have been recorded.')]),
      { t: 'section', title: 'AI opportunities explored' },
      ...(explored.length
        ? explored.map((a): Block => {
            const linked = problemOf(aiNotes[a.id].observationId)
            return { t: 'qa', label: linked ? `${a.name}, applied to: ${linked}` : a.name, question: a.ask, answer: aiNotes[a.id].note }
          })
        : [none('No opportunities have been explored.')]),
      { t: 'section', title: 'Idea shortlist' },
      ...(ideas.length
        ? ideas.flatMap((i, n): Block[] => [
            { t: 'sub', text: i.name.trim() || `Idea ${n + 1}` },
            {
              t: 'kv',
              rows: [
                ['Statement', orEmpty(i.statement)],
                ['Combination', `${i.customer} + ${i.problem} + ${i.capability}`],
                ['Problem it addresses', problemOf(i.observationId) ?? 'Not linked to an observed problem'],
                ...RATINGS.map((r): [string, string] => [r.label, i[r.key] ? `${i[r.key]} of 5 (own rating)` : 'Not rated']),
              ],
            },
          ])
        : [none('No ideas have been saved.')]),
      { t: 'section', title: 'Beyond an AI wrapper' },
      { t: 'kv', rows: [['Idea strengthened', chosen ? chosen.name.trim() || chosen.statement : 'Not chosen'], ['Possible advantages', advantages.map((a) => a.name).join(', ') || 'Not recorded']] },
      ...WRAPPER_PROMPTS.flatMap((p): Block[] => [{ t: 'sub', text: p.label }, { t: 'p', text: orEmpty(strength[p.key]) }]),
      { t: 'section', title: 'Next step' },
      { t: 'p', text: 'Choose one idea. Write down what must be true for it to work, then interview at least five people who have the problem before building anything.' },
    ],
  }
}
