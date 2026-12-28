import type { Objective } from '@/types'

export const OBJECTIVES: Record<Objective, string> = {
  background: 'Customer background',
  existence: 'Problem existence',
  frequency: 'Problem frequency',
  severity: 'Problem severity',
  alternatives: 'Current alternatives',
  payment: 'Willingness to pay',
  access: 'Access to customers',
  closing: 'Closing',
}

export const OBJECTIVE_KEYS = Object.keys(OBJECTIVES) as Objective[]

/** What to dig for when an answer needs a follow-up. */
export const PROBES: Record<Objective, string> = {
  background: 'Ask what a normal day looks like and who else is involved.',
  existence: 'Ask for the last time it happened, step by step.',
  frequency: 'Ask for a count over the last week or month.',
  severity: 'Ask what it cost them in time, money or trust.',
  alternatives: 'Ask what they tried before and why they stopped.',
  payment: 'Ask what they already spend. Do not quote your price.',
  access: 'Ask where people like them meet, read or search.',
  closing: 'Ask what you should have asked but did not.',
}
