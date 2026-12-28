import { useSyncExternalStore } from 'react'
import type { AppState, BusinessModel, IdeaLab, MockInterview, RealProject } from '@/types'
import { normaliseState } from '@/lib/normalise'
import { emptyState } from './defaults'

const KEY = 'uki-validate-v1'

const load = (): AppState => {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? normaliseState(JSON.parse(raw)) : emptyState()
  } catch {
    return emptyState()
  }
}

let state = load()
let saveFailed = false
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}

export const getState = () => state

export const setState = (patch: Partial<AppState> | ((s: AppState) => Partial<AppState>)) => {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
    saveFailed = false
  } catch {
    saveFailed = true
  }
  emit()
}

export const useStore = <T,>(select: (s: AppState) => T): T => useSyncExternalStore(subscribe, () => select(state))

/** True when the browser refused to save (private mode or full storage). */
export const useSaveFailed = () => useSyncExternalStore(subscribe, () => saveFailed)

// Keep two open tabs in step instead of letting them overwrite each other.
window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    state = load()
    emit()
  }
})

export const updateMock = (fn: (m: MockInterview) => Partial<MockInterview>) =>
  setState((s) => ({ mock: { ...s.mock, ...fn(s.mock) } }))

export const updateReal = (fn: (r: RealProject) => Partial<RealProject>) =>
  setState((s) => ({ real: { ...s.real, ...fn(s.real) } }))

export const updateLab = (fn: (l: IdeaLab) => Partial<IdeaLab>) =>
  setState((s) => ({ lab: { ...s.lab, ...fn(s.lab) } }))

export const updateBmc = (fn: (b: BusinessModel) => Partial<BusinessModel>) =>
  setState((s) => ({ bmc: { ...s.bmc, ...fn(s.bmc) } }))

/** Persisted state for one slide activity. */
export const useActivity = <T,>(id: string, initial: T): [T, (v: T) => void] => {
  const value = useStore((s) => s.activities[id]) as T | undefined
  return [value ?? initial, (v) => setState((s) => ({ activities: { ...s.activities, [id]: v } }))]
}
