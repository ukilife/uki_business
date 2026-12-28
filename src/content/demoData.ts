import type { Experience, Frequency, RealInterview, Satisfaction } from '@/types'
import { emptyInterview } from '@/store/defaults'

/** Fictional interviews about booking sports grounds. Used only on the analysis slide. */
const row = (
  n: number, experiences: Experience, frequency: Frequency, severity: number,
  solutions: string[], satisfaction: Satisfaction, spending: number | null,
): RealInterview => ({
  ...emptyInterview(`Player ${n}`, 'Amateur player'),
  id: `demo-${n}`, experiences, frequency, severity, solutions, satisfaction, spending,
})

export const DEMO_INTERVIEWS: RealInterview[] = [
  row(1, 'yes', 'weekly', 4, ['Phone calls'], 'dissatisfied', 400),
  row(2, 'yes', 'weekly', 4, ['Phone calls', 'WhatsApp group'], 'dissatisfied', 600),
  row(3, 'yes', 'weekly', 3, ['Phone calls'], 'dissatisfied', 300),
  row(4, 'yes', 'monthly', 3, ['Visit in person'], 'neutral', 500),
  row(5, 'yes', 'weekly', 5, ['Phone calls'], 'dissatisfied', 800),
  row(6, 'yes', 'monthly', 3, ['WhatsApp group'], 'neutral', null),
  row(7, 'yes', 'weekly', 4, ['Phone calls'], 'dissatisfied', 400),
  row(8, 'no', 'never', 1, ['Fixed weekly slot'], 'satisfied', 0),
  row(9, 'no', 'rarely', 1, ['Fixed weekly slot'], 'satisfied', 0),
  row(10, 'no', 'rarely', 2, ['WhatsApp group'], 'satisfied', null),
]
