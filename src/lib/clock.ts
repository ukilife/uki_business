import { useEffect, useState } from 'react'
import type { Clock } from '@/types'

export const elapsed = (c: Clock, now = Date.now()) =>
  c.accumulatedMs + (c.startedAt === null ? 0 : Math.max(0, now - c.startedAt))

export const startClock = (c: Clock): Clock => (c.startedAt === null ? { ...c, startedAt: Date.now() } : c)
export const pauseClock = (c: Clock): Clock => ({ accumulatedMs: elapsed(c), startedAt: null })
export const zeroClock = (): Clock => ({ accumulatedMs: 0, startedAt: null })

/** Elapsed milliseconds, re-rendering four times a second while the clock runs. */
export const useElapsed = (c: Clock) => {
  const [, tick] = useState(0)
  useEffect(() => {
    if (c.startedAt === null) return
    const t = setInterval(() => tick((n) => n + 1), 250)
    return () => clearInterval(t)
  }, [c.startedAt])
  return elapsed(c)
}
