import type { AppState, Hypothesis, IdeaLab, MockInterview, Question, RealProject } from '@/types'
import { normaliseLab, normaliseMock, normaliseReal } from './normalise'

const APP = 'uki-validate-before-you-build'

export interface TransferFile {
  app: string
  version: 1
  exportedAt: string
  /** Practice only. Never market evidence. */
  mockInterviews: MockInterview[]
  /** Interviews with actual potential customers. */
  realValidation: RealProject
  /** Brainstorming. Null in files exported before the idea lab existed. */
  ideaLab: IdeaLab | null
}

export const buildExport = (s: AppState): TransferFile => ({
  app: APP,
  version: 1,
  exportedAt: new Date().toISOString(),
  mockInterviews: s.mockInterviews,
  realValidation: { ...s.real, draft: null },
  ideaLab: { ...s.lab, draft: null },
})

export const parseImport = (text: string): TransferFile => {
  let data: Record<string, unknown>
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('This file is not valid JSON. Choose a file exported from this website.')
  }
  if (!data || data.app !== APP) throw new Error('This file was not exported from this website, so it cannot be imported.')
  return {
    app: APP,
    version: 1,
    exportedAt: typeof data.exportedAt === 'string' ? data.exportedAt : '',
    mockInterviews: Array.isArray(data.mockInterviews) ? data.mockInterviews.map(normaliseMock) : [],
    realValidation: normaliseReal(data.realValidation),
    ideaLab: data.ideaLab ? normaliseLab(data.ideaLab) : null,
  }
}

/** Incoming records replace ones with the same id; everything else is kept. */
const byId = <T extends { id: string }>(current: T[], incoming: T[]): T[] => {
  const ids = new Map(incoming.map((i) => [i.id, i]))
  return [...current.map((c) => ids.get(c.id) ?? c), ...incoming.filter((i) => !current.some((c) => c.id === i.id))]
}

/** Keeps what is already written and fills only the gaps from the imported file. */
const fillGaps = <T extends object>(current: T, incoming: T): T =>
  Object.fromEntries(
    Object.entries(current).map(([k, v]) => {
      const other = (incoming as Record<string, unknown>)[k]
      return [k, v === '' || (Array.isArray(v) && !v.length) ? other : v]
    }),
  ) as T

const mergeLab = (current: IdeaLab, incoming: IdeaLab): IdeaLab => ({
  ...current,
  studentName: current.studentName || incoming.studentName,
  mindset: fillGaps(current.mindset, incoming.mindset),
  observations: byId(current.observations, incoming.observations),
  aiNotes: { ...incoming.aiNotes, ...Object.fromEntries(Object.entries(current.aiNotes).filter(([, n]) => n.note.trim())) },
  ideas: byId(current.ideas, incoming.ideas),
  strength: fillGaps(current.strength, incoming.strength),
})

export const mergeImport = (s: AppState, file: TransferFile): Partial<AppState> => {
  const inc = file.realValidation
  return {
    mockInterviews: byId(s.mockInterviews, file.mockInterviews),
    ...(file.ideaLab && { lab: mergeLab(s.lab, file.ideaLab) }),
    real: {
      plan: fillGaps(s.real.plan, inc.plan),
      questions: byId<Question>(s.real.questions, inc.questions),
      hypotheses: byId<Hypothesis>(s.real.hypotheses, inc.hypotheses),
      interviews: byId(s.real.interviews, inc.interviews),
      draft: s.real.draft,
      conclusion: fillGaps(s.real.conclusion, inc.conclusion),
    },
  }
}

export const replaceImport = (file: TransferFile): Partial<AppState> => ({
  mockInterviews: file.mockInterviews,
  real: file.realValidation,
  ...(file.ideaLab && { lab: file.ideaLab }),
})
