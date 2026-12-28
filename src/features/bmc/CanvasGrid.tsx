import type { CSSProperties, ReactNode } from 'react'
import { Boxes, CircleDashed, CircleHelp, Coins, Gem, HandHeart, Handshake, Receipt, Settings, ShieldCheck, TriangleAlert, Users, Waypoints, type LucideIcon } from 'lucide-react'
import { BLOCKS, COLOURS, CREDIT, PARTS, STATUSES, type BmcBlock } from '@/content/bmc'
import { cx } from '@/lib/utils'
import type { BlockId, CanvasNote, NoteStatus } from '@/types'

export const BLOCK_ICONS: Record<BlockId, LucideIcon> = {
  segments: Users, value: Gem, channels: Waypoints, relationships: HandHeart, revenue: Coins, activities: Settings, partners: Handshake, resources: Boxes, costs: Receipt,
}

export const partStyle = (part: BmcBlock['part']) => (part === 'outer' ? 'border-orange-200 bg-orange-50' : 'border-navy-200 bg-navy-50')
export const partInk = (part: BmcBlock['part']) => (part === 'outer' ? 'text-orange-700' : 'text-navy-600')

const STATUS_ICON: Record<NoteStatus, LucideIcon> = { assumption: CircleDashed, supported: ShieldCheck, challenged: TriangleAlert, needs: CircleHelp }

export const StatusIcon = ({ status }: { status: NoteStatus }) => {
  const Icon = STATUS_ICON[status]
  return <Icon className={cx('size-[1.1em] shrink-0', status === 'challenged' && 'text-bad-600', status === 'supported' && 'text-good-600')} aria-label={STATUSES.find((s) => s.id === status)!.name} />
}

export const noteStyle = (n: Pick<CanvasNote, 'colour'>) => COLOURS.find((c) => c.id === n.colour)!.style

export const StickyNote = ({ note }: { note: CanvasNote }) => (
  <span className={cx('flex gap-1.5 rounded px-2 py-1.5 text-left leading-snug shadow-sm', noteStyle(note))}>
    <span className="pt-[0.1em]"><StatusIcon status={note.status} /></span>
    <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{note.text}</span>
  </span>
)

export const BlockTitle = ({ block }: { block: BmcBlock }) => {
  const Icon = BLOCK_ICONS[block.id]
  return (
    <span className="flex items-start gap-1.5 font-semibold leading-tight">
      <Icon className={cx('mt-px size-[1.15em] shrink-0', partInk(block.part))} aria-hidden />
      <span><span className={cx('mr-1 tabular-nums', partInk(block.part))}>{String(block.n).padStart(2, '0')}</span>{block.name}</span>
    </span>
  )
}

/**
 * The standard nine-block layout. Blocks stay in teaching order in the document, so keyboard and
 * screen reader users follow the lesson order. Below `lg` they stack in that order.
 */
export const CanvasGrid = ({ render, className, dim }: { render: (b: BmcBlock) => ReactNode; className?: string; dim?: (b: BmcBlock) => boolean }) => (
  <div className={cx('grid gap-2 sm:grid-cols-2 lg:grid-cols-10 lg:grid-rows-[minmax(11rem,1fr)_minmax(11rem,1fr)_minmax(8rem,auto)]', className)}>
    {BLOCKS.map((b) => (
      <section key={b.id} aria-label={b.name} style={{ '--area': b.area } as CSSProperties} className={cx('flex min-w-0 flex-col gap-2 rounded-lg border p-2.5 transition-opacity lg:[grid-area:var(--area)]', partStyle(b.part), dim?.(b) && 'opacity-30')}>
        {render(b)}
      </section>
    ))}
  </div>
)

export const NotesView = ({ notes, block, empty }: { notes: CanvasNote[]; block: BlockId; empty?: string }) => {
  const list = notes.filter((n) => n.block === block)
  if (!list.length) return empty ? <p className="text-mist-600">{empty}</p> : null
  return <ul className="space-y-1.5">{list.map((n) => <li key={n.id}><StickyNote note={n} /></li>)}</ul>
}

/** Small clickable canvas used to move through the lessons. */
export const CanvasMap = ({ current, done, onPick }: { current: BlockId | null; done: (id: BlockId) => boolean; onPick: (id: BlockId) => void }) => (
  <div role="group" aria-label="Business Model Canvas blocks" className="grid grid-cols-10 grid-rows-[3.5rem_3.5rem_3rem] gap-1.5 sm:grid-rows-[4.25rem_4.25rem_4rem]">
    {BLOCKS.map((b) => {
      const Icon = BLOCK_ICONS[b.id]
      const active = b.id === current
      return (
        <button
          key={b.id}
          type="button"
          aria-label={`${b.n}. ${b.name}${done(b.id) ? ', has notes' : ''}`}
          aria-current={active ? 'step' : undefined}
          onClick={() => onPick(b.id)}
          style={{ gridArea: b.area }}
          className={cx('flex min-w-0 flex-col items-start gap-1 rounded-lg border-2 p-1.5 text-left transition-colors sm:p-2.5', partStyle(b.part), active ? 'border-navy-900! bg-white ring-2 ring-orange-500' : 'hover:border-navy-500')}
        >
          <span className={cx('flex w-full items-center gap-1.5 text-xs font-semibold', partInk(b.part))}>
            <Icon className="size-4 shrink-0" aria-hidden /> {b.n}
            {done(b.id) && <span className="ml-auto hidden size-2 rounded-full bg-good-600 sm:block" aria-hidden />}
          </span>
          <span className="hidden text-xs font-semibold leading-tight sm:block lg:text-sm">{b.name}</span>
        </button>
      )
    })}
  </div>
)

export const PartLegend = () => (
  <p className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-mist-600">
    {(['outer', 'inner'] as const).map((p) => <span key={p} className="flex items-center gap-1.5"><span className={cx('size-3 rounded-full border', p === 'outer' ? 'border-orange-600 bg-orange-200' : 'border-navy-500 bg-navy-200')} aria-hidden />{PARTS[p].legend}</span>)}
  </p>
)

export const StatusLegend = () => (
  <p className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-mist-600">
    {STATUSES.map((s) => <span key={s.id} className="flex items-center gap-1.5"><StatusIcon status={s.id} />{s.name}</span>)}
  </p>
)

export const Credit = () => <p className="text-xs text-mist-600">{CREDIT}</p>
