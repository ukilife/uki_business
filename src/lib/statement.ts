import type { ProblemStatement } from '@/types'

const clean = (s: string) => s.trim().replace(/[.\s]+$/, '')
/** Lower-cases a leading capital unless the first word looks like a name or acronym. */
const lower = (s: string) => (/^[A-Z][a-z]*\b/.test(s) && !/^[A-Z][a-z]+ [A-Z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)

const VERB_START =
  /^(struggles?|cannot|can't|can not|find|finds|have|has|waste|wastes|lose|loses|spend|spends|need|needs|lack|lacks|fail|fails|miss|misses|do not|don't|does not|forget|forgets|face|faces|experience|experiences|suffer|suffers)\b/i
const TIME_START = /^(when|whenever|while|during|at|on|in|before|after|if|every|each)\b/i

/** Joins the five fields into one sentence, avoiding doubled words such as "when during". */
export const buildStatement = (p: ProblemStatement): string => {
  const customer = lower(clean(p.customer).replace(/^we believe that\s+/i, ''))
  const problem = lower(clean(p.problem))
  const situation = lower(clean(p.situation))
  const impact = lower(clean(p.impact).replace(/^resulting in\s+/i, ''))
  if (!customer || !problem || !situation || !impact) return ''
  const verb = VERB_START.test(problem) ? '' : 'experience '
  const when = TIME_START.test(situation) ? '' : 'when '
  return `We believe that ${customer} ${verb}${problem} ${when}${situation}, resulting in ${impact}.`
}
