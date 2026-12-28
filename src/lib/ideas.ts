import { CAPABILITIES, CUSTOMERS, PROBLEMS } from '@/content/ideaLab'
import type { Combo } from '@/types'

const lower = (s: string) => {
  const t = s.trim().replace(/[.?!\s]+$/, '')
  return /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t
}

/** Turns three choices into a “How might we” question. Custom entries use a simpler pattern. */
export const buildIdeaStatement = ({ customer, problem, capability }: Combo): string => {
  if (!customer.trim() || !problem.trim() || !capability.trim()) return ''
  const goal = PROBLEMS[problem]?.replace('{topic}', CUSTOMERS[customer] ?? 'information') ?? `deal with ${lower(problem)}`
  return `How might we help ${lower(customer)} ${goal} ${CAPABILITIES[capability] ?? `using ${lower(capability)}`}?`
}

const pick = (list: string[], not: string) => {
  const rest = list.filter((x) => x !== not)
  return rest[Math.floor(Math.random() * rest.length)]
}

/** New random choice in every column that is not locked, never repeating the current one. */
export const shuffleCombo = (c: Combo, locked: (keyof Combo)[]): Combo => ({
  customer: locked.includes('customer') ? c.customer : pick(Object.keys(CUSTOMERS), c.customer),
  problem: locked.includes('problem') ? c.problem : pick(Object.keys(PROBLEMS), c.problem),
  capability: locked.includes('capability') ? c.capability : pick(Object.keys(CAPABILITIES), c.capability),
})

/** Customers needed to cover fixed costs, or null when each customer earns nothing. */
export const customersNeeded = ({ price, cost, fixed }: { price: number; cost: number; fixed: number }): number | null =>
  price > cost ? Math.ceil(fixed / (price - cost)) : null
