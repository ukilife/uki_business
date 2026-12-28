import { BLOCKS } from '@/content/bmc'
import type { BlockId } from '@/types'

/** Lesson pages in teaching order. */
export const LESSONS: { id: string; title: string; block?: BlockId; note: string }[] = [
  { id: 'intro', title: 'From an idea to a business', note: 'Ask the opening question first. Collect answers about money, people and operations before showing the four definitions.' },
  { id: 'why', title: 'Why use a Business Model Canvas?', note: 'Use the three “what goes wrong” stories. Ask which block would have shown each problem early.' },
  ...BLOCKS.slice(0, 5).map((b) => ({ id: b.id, title: b.name, block: b.id, note: `Ask the class: ${b.question} Teach with the example, then give students five quiet minutes to fill in their own.` })),
  { id: 'review', title: 'Outer business review', note: 'Pair teams. Each team asks the other the five review questions before moving inside the business.' },
  ...BLOCKS.slice(5).map((b) => ({ id: b.id, title: b.name, block: b.id, note: `Ask the class: ${b.question} Point back to a customer promise from Part A each time.` })),
]

export const TABS = [
  { id: 'learn', label: 'Learn' },
  { id: 'canvas', label: 'My canvas' },
  { id: 'examples', label: 'Examples' },
  { id: 'check', label: 'Check' },
  { id: 'versions', label: 'Versions' },
  { id: 'report', label: 'My report' },
] as const

export type Go = (step: string) => void
