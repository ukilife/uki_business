import type { CanvasNote, DataKind } from '@/types'

/** A report is a list of blocks. The page preview and the PDF both draw the same list. */
export type Block =
  | { t: 'section'; title: string }
  | { t: 'sub'; text: string }
  | { t: 'p'; text: string }
  | { t: 'kv'; rows: [string, string][] }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'table'; head: string[]; widths: number[]; rows: string[][] }
  | { t: 'callout'; text: string }
  /** Full-page Business Model Canvas. In the PDF it has its own landscape page. */
  | { t: 'canvas'; title: string; notes: CanvasNote[] }
  | { t: 'qa'; label: string; question: string; answer: string; notes?: string }
  | { t: 'stats'; items: { label: string; value: string }[] }
  | { t: 'bars'; title: string; data: { label: string; value: number }[] }

export interface Report {
  kind: Exclude<DataKind, 'demo'>
  title: string
  label: string
  subtitle: string
  meta: string
  footer: string
  filename: string
  blocks: Block[]
}

export const EMPTY = 'Not recorded'
export const orEmpty = (s: string) => s.trim() || EMPTY
