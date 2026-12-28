import type { Experience, Frequency, RealInterview, Satisfaction } from '@/types'

export const EXPERIENCE: Record<Experience, string> = { yes: 'Yes', partly: 'Partly', no: 'No' }
export const FREQUENCY: Record<Frequency, string> = {
  daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', rarely: 'Rarely', never: 'Never',
}
export const SEVERITY = ['Barely matters', 'Minor', 'Moderate', 'Serious', 'Critical']
export const SATISFACTION: Record<Satisfaction, string> = {
  satisfied: 'Satisfied', neutral: 'Neutral', dissatisfied: 'Dissatisfied', none: 'No current solution',
}

export interface Bucket {
  label: string
  value: number
  /** Participant identifiers behind the number, so every bar can be traced. */
  who: string[]
}

export interface Analysis {
  total: number
  experiencing: number
  partly: number
  frequency: Bucket[]
  severity: Bucket[]
  averageSeverity: number | null
  solutions: Bucket[]
  satisfaction: Bucket[]
  dissatisfied: number
  /** Interviews where satisfaction was recorded. */
  satisfactionKnown: number
  spending: { count: number; average: number; min: number; max: number } | null
}

const bucket = (label: string, list: RealInterview[]): Bucket => ({
  label,
  value: list.length,
  who: list.map((i) => i.participantId),
})

/** Counts structured answers only. It never reads meaning into free text. */
export const analyse = (list: RealInterview[]): Analysis => {
  const rated = list.filter((i) => i.severity !== null)
  const spend = list.flatMap((i) => (i.spending === null ? [] : [i.spending]))

  const solutions = new Map<string, { label: string; from: RealInterview[] }>()
  for (const i of list) {
    const seen = new Set<string>()
    for (const raw of i.solutions) {
      const label = raw.trim()
      const key = label.toLowerCase()
      if (!key || seen.has(key)) continue
      seen.add(key)
      const entry = solutions.get(key) ?? { label, from: [] }
      entry.from.push(i)
      solutions.set(key, entry)
    }
  }

  return {
    total: list.length,
    experiencing: list.filter((i) => i.experiences === 'yes').length,
    partly: list.filter((i) => i.experiences === 'partly').length,
    frequency: (Object.keys(FREQUENCY) as Frequency[]).map((f) => bucket(FREQUENCY[f], list.filter((i) => i.frequency === f))),
    severity: SEVERITY.map((label, n) => bucket(`${n + 1} ${label}`, list.filter((i) => i.severity === n + 1))),
    averageSeverity: rated.length ? rated.reduce((a, i) => a + i.severity!, 0) / rated.length : null,
    solutions: [...solutions.values()].map((s) => bucket(s.label, s.from)).sort((a, b) => b.value - a.value),
    satisfaction: (Object.keys(SATISFACTION) as Satisfaction[]).map((k) => bucket(SATISFACTION[k], list.filter((i) => i.satisfaction === k))),
    dissatisfied: list.filter((i) => i.satisfaction === 'dissatisfied').length,
    satisfactionKnown: list.filter((i) => i.satisfaction && i.satisfaction !== 'none').length,
    spending: spend.length
      ? { count: spend.length, average: spend.reduce((a, b) => a + b, 0) / spend.length, min: Math.min(...spend), max: Math.max(...spend) }
      : null,
  }
}
