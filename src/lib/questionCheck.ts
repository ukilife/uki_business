/**
 * Simple wording rules that point out patterns worth a second look.
 * This is pattern matching only: it cannot judge whether a question is good.
 */
export type FlagKind = 'leading' | 'hypothetical' | 'opinion' | 'double' | 'closed' | 'form'

export interface Flag {
  kind: FlagKind
  title: string
  tip: string
  /** Index of the quality checklist item this relates to. */
  checklistItem: number
}

const LEADING =
  /^(don't|doesn't|didn't|isn't|aren't|wasn't|wouldn't|couldn't|shouldn't|won't|can't|haven't|hasn't)\b|\b(don't you|wouldn't you|wouldn't it|isn't it|aren't you|do you agree|would you agree|surely|obviously)\b|,\s*(right|correct|yes|no)\s*\?/i
const HYPOTHETICAL =
  /\b(would|will|might) you\b(?! (?:be (?:comfortable|willing|happy|open|okay|ok) (?:with|to)|mind\b|say|describe|tell))|\bcould you (?:see|imagine) yourself\b|\b(imagine|suppose|if (?:we|i|there (?:was|were)|you (?:had|could)|someone))\b|\bhow (?:much|often|likely) would\b/i
const OPINION = /\b(my|our|this|the) (business )?(idea|app|application|product|solution|startup|platform)\b/i
const LOADED = /\bhow (difficult|hard|frustrating|annoying|bad|terrible|painful|stressful|easy|useful|great)\b|\bthis (terrible|frustrating|annoying|difficult|painful)\b/i
const DOUBLE = /\?[^?]*\?|\b(?:and|or) (?:how|what|why|when|where|who|do|does|did|is|are|have|would|can)\b/i
const CLOSED = /^(?!is there anything)(do|does|did|is|are|was|were|have|has|had|will|would|should)\b/i

export const checkQuestion = (raw: string): Flag[] => {
  const text = raw.trim().replace(/[’‘]/g, "'")
  if (!text) return []
  const flags: Flag[] = []
  const words = text.split(/\s+/).length

  if (LEADING.test(text))
    flags.push({ kind: 'leading', title: 'May lead the customer', tip: 'The wording hints at the answer you want. Try starting with “How” or “What”.', checklistItem: 0 })
  else if (LOADED.test(text))
    flags.push({ kind: 'leading', title: 'May assume the experience is good or bad', tip: 'A judging word is built into the question. Ask “What is it like when…” and let the customer choose the word.', checklistItem: 3 })

  if (HYPOTHETICAL.test(text))
    flags.push({ kind: 'hypothetical', title: 'May be hypothetical', tip: 'People are poor at predicting what they will do. Ask about the last time it happened instead.', checklistItem: 1 })

  if (OPINION.test(text))
    flags.push({ kind: 'opinion', title: 'Mentions your solution', tip: 'Naming your idea invites polite praise. Ask about the customer’s current experience first.', checklistItem: 4 })

  if (DOUBLE.test(text))
    flags.push({ kind: 'double', title: 'May ask two things at once', tip: 'Split it into two questions, or move the second part to a follow-up.', checklistItem: 2 })

  if (CLOSED.test(text) && !flags.some((f) => f.kind === 'leading' || f.kind === 'hypothetical') && !/^would you (be|mind)/i.test(text))
    flags.push({ kind: 'closed', title: 'Can be answered with yes or no', tip: 'That is fine for confirming a fact. Add a follow-up so the customer can explain.', checklistItem: 5 })

  if (words < 4)
    flags.push({ kind: 'form', title: 'Very short', tip: 'Add enough context for the customer to know what you are asking about.', checklistItem: 4 })

  return flags
}

export const CHECKLIST = [
  'Is the question neutral?',
  'Does it focus on actual behaviour?',
  'Does it address one topic?',
  'Does it avoid suggesting an answer?',
  'Is the answer useful for validation?',
  'Does it allow the customer to elaborate?',
]
