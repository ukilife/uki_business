import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Maximize, Maximize2, Plus, Trash2, X } from 'lucide-react'
import { ConfirmButton, Dialog, Disclosure, SelectField } from '@/components/ui'
import { BLOCKS, COLOURS, STATUSES, blockOf } from '@/content/bmc'
import { BMC_EXAMPLES } from '@/content/bmcExamples'
import { cx, move, newId } from '@/lib/utils'
import { updateBmc, useActivity, useStore } from '@/store/store'
import type { BlockId, CanvasNote } from '@/types'
import { BlockTitle, CanvasGrid, CanvasMap, Credit, NotesView, PartLegend, StatusLegend, StickyNote, noteStyle } from './CanvasGrid'
import type { Go } from './steps'

const addNote = (block: BlockId, text: string) =>
  updateBmc((b) => ({ notes: [...b.notes, { id: newId(), block, text, colour: 'yellow', status: 'assumption', source: '', edited: false }] }))

/** Reorders inside one block without disturbing the others. */
const moveNote = (id: string, by: number) =>
  updateBmc((b) => {
    const block = b.notes.find((n) => n.id === id)?.block
    const own = b.notes.filter((n) => n.block === block)
    const from = own.findIndex((n) => n.id === id)
    return { notes: [...b.notes.filter((n) => n.block !== block), ...move(own, from, from + by)] }
  })

const AddNote = ({ block }: { block: BlockId }) => {
  const [text, setText] = useState('')
  const name = blockOf(block).name
  return (
    <form className="flex gap-1" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; addNote(block, text.trim()); setText('') }}>
      <input className="input min-w-0 px-2! py-1.5!" aria-label={`New note for ${name}`} placeholder="Add a note" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" className="btn-icon size-10! bg-white" aria-label={`Add note to ${name}`}><Plus className="size-4" /></button>
    </form>
  )
}

const NoteEditor = ({ note, index, count }: { note: CanvasNote; index: number; count: number }) => {
  const set = (p: Partial<CanvasNote>) => updateBmc((b) => ({ notes: b.notes.map((n) => (n.id === note.id ? { ...n, ...p } : n)) }))
  const [text, setText] = useState(note.text)
  const remove = () => updateBmc((b) => ({ notes: b.notes.filter((n) => n.id !== note.id) }))
  return (
    <li className={cx('space-y-3 rounded-lg p-3', noteStyle(note))}>
      <textarea rows={2} className="input" aria-label={`Note ${index + 1}`} aria-invalid={!text.trim()} value={text} onChange={(e) => { setText(e.target.value); if (e.target.value.trim()) set({ text: e.target.value, edited: true }) }} onBlur={() => { if (!text.trim()) setText(note.text) }} />
      <div className="flex flex-wrap items-end gap-3">
        <SelectField className="min-w-0 flex-1 basis-52" label="Label" value={note.status} options={STATUSES.map((s) => ({ value: s.id, label: s.name }))} onChange={(v) => set({ status: v as CanvasNote['status'] })} />
        <div role="group" aria-label="Note colour" className="flex">
          {COLOURS.map((c) => <button key={c.id} type="button" aria-label={c.name} aria-pressed={note.colour === c.id} onClick={() => set({ colour: c.id })} className="flex size-9 items-center justify-center"><span className={cx('size-6 rounded-full border-2', c.style, note.colour === c.id ? 'border-navy-900' : 'border-white')} /></button>)}
        </div>
        <div className="flex">
          <button type="button" className="btn-icon" aria-label={`Move note ${index + 1} up`} disabled={index === 0} onClick={() => moveNote(note.id, -1)}><ArrowUp className="size-4" /></button>
          <button type="button" className="btn-icon" aria-label={`Move note ${index + 1} down`} disabled={index === count - 1} onClick={() => moveNote(note.id, 1)}><ArrowDown className="size-4" /></button>
          <ConfirmButton className="btn-icon text-bad-600" ariaLabel={`Delete note ${index + 1}`} title="Delete this note?" message={note.source ? 'It leaves your canvas. Your lesson answer is kept, so you can add it again from the lesson.' : 'It leaves your canvas. This cannot be undone unless you saved a version.'} confirmLabel="Delete" onConfirm={remove}><Trash2 className="size-4" /></ConfirmButton>
        </div>
      </div>
    </li>
  )
}

const BlockWorkspace = ({ id }: { id: BlockId }) => {
  const notes = useStore((s) => s.bmc.notes).filter((n) => n.block === id)
  const b = blockOf(id)
  return (
    <div className="space-y-4 text-navy-900">
      <p className="text-base font-medium">{b.question}</p>
      <ul className="space-y-3">{notes.map((n, i) => <NoteEditor key={n.id} note={n} index={i} count={notes.length} />)}</ul>
      <AddNote block={id} />
      <Disclosure title="Guidance questions"><ul className="list-disc space-y-1 pl-5">{b.guide.map((g) => <li key={g}>{g}</li>)}</ul></Disclosure>
      <Disclosure title="Example: sports ground booking"><p className="mb-2 text-mist-600">Hypothetical, not a validated business.</p><ul className="list-disc space-y-1 pl-5">{BMC_EXAMPLES[0].blocks[id].map((g) => <li key={g}>{g}</li>)}</ul></Disclosure>
    </div>
  )
}

const Present = ({ onClose }: { onClose: () => void }) => {
  const { name, notes } = useStore((s) => s.bmc)
  const [shown, setShown] = useState(9)
  const box = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    box.current?.focus()
    // Where the browser has no fullscreen support (iPhone), the overlay still fills the window.
    document.documentElement.requestFullscreen?.().catch(() => {})
    const onChange = () => { if (!document.fullscreenElement) close.current() }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current()
      if (e.key === 'ArrowRight') setShown((n) => (n === 9 ? 1 : n + 1))
      if (e.key === 'ArrowLeft') setShown((n) => Math.max(1, n - 1))
    }
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (document.fullscreenElement) void document.exitFullscreen()
    }
  }, [])

  return (
    <div ref={box} role="dialog" aria-modal="true" aria-label="Canvas presentation" tabIndex={-1} className="fixed inset-0 z-50 flex flex-col gap-3 overflow-auto bg-mist-50 p-3 outline-none sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="min-w-0 flex-1 text-2xl font-semibold [overflow-wrap:anywhere]">{name.trim() || 'My business model'}</h2>
        <button type="button" className="btn btn-outline" onClick={() => setShown(shown === 9 ? 1 : 9)}>{shown === 9 ? 'Reveal one by one' : 'Show all blocks'}</button>
        <button type="button" className="btn-icon" aria-label="Previous block" disabled={shown === 1} onClick={() => setShown(shown - 1)}><ArrowLeft className="size-5" /></button>
        <button type="button" className="btn-icon" aria-label="Next block" disabled={shown === 9} onClick={() => setShown(shown + 1)}><ArrowRight className="size-5" /></button>
        <button type="button" className="btn-icon" aria-label="Close presentation" onClick={onClose}><X className="size-5" /></button>
      </div>
      <CanvasGrid
        className="flex-1 text-[clamp(0.8rem,1.05vw,1.5rem)] lg:min-h-0 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.65fr)]!"
        dim={(b) => b.n > shown}
        render={(b) => <><BlockTitle block={b} />{b.n <= shown && <div className="min-h-0 overflow-y-auto"><NotesView notes={notes} block={b.id} /></div>}</>}
      />
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1"><StatusLegend /><Credit /></div>
    </div>
  )
}

export const CanvasBuilder = ({ go }: { go: Go }) => {
  const notes = useStore((s) => s.bmc.notes)
  const name = useStore((s) => s.bmc.name)
  const [mode, setMode] = useActivity<'guided' | 'edit'>('bmc-mode', 'edit')
  const [at, setAt] = useActivity('bmc-guided', 0)
  const [open, setOpen] = useState<BlockId | null>(null)
  const [presenting, setPresenting] = useState(false)
  const block = BLOCKS[at] ?? BLOCKS[0]
  const done = (id: BlockId) => notes.some((n) => n.block === id)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Viewing mode" className="flex rounded-lg bg-mist-200 p-1">
          {([['guided', 'Guided'], ['edit', 'Full canvas']] as const).map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={cx('min-h-10 rounded-md px-4 text-sm font-medium', mode === id ? 'bg-white shadow-sm' : 'text-mist-600')}>{label}</button>)}
        </div>
        <button type="button" className="btn btn-dark" onClick={() => setPresenting(true)}><Maximize className="size-4" /> Present fullscreen</button>
        <button type="button" className="btn btn-outline" onClick={() => go('versions')}>Save a version</button>
        <p className="text-sm text-mist-600">{BLOCKS.filter((b) => done(b.id)).length} of 9 blocks have notes</p>
      </div>

      {mode === 'guided' ? (
        <div className="space-y-5">
          <CanvasMap current={block.id} done={done} onPick={(id) => setAt(blockOf(id).n - 1)} />
          <section aria-label={block.name} className="panel space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl"><BlockTitle block={block} /></h3><button type="button" className="btn btn-ghost" onClick={() => go(block.id)}>Open the lesson <ArrowRight className="size-4" /></button></div>
            <BlockWorkspace key={block.id} id={block.id} />
            <div className="flex justify-between gap-3 border-t border-mist-200 pt-4">
              <button type="button" className="btn btn-outline" disabled={at === 0} onClick={() => setAt(at - 1)}><ArrowLeft className="size-4" /> Previous block</button>
              <button type="button" className="btn btn-dark" onClick={() => (at === 8 ? setMode('edit') : setAt(at + 1))}>{at === 8 ? 'See full canvas' : 'Next block'} <ArrowRight className="size-4" /></button>
            </div>
          </section>
        </div>
      ) : (
        <section aria-label={`Canvas: ${name.trim() || 'My business model'}`} className="space-y-3">
          <CanvasGrid
            className="text-sm"
            render={(b) => (
              <>
                <div className="flex items-start justify-between gap-1"><h3><BlockTitle block={b} /></h3><button type="button" className="-mr-1.5 -mt-1.5 flex size-9 shrink-0 items-center justify-center rounded-lg hover:bg-white" aria-label={`Expand ${b.name}`} onClick={() => setOpen(b.id)}><Maximize2 className="size-4" /></button></div>
                <ul className="space-y-1.5">{notes.filter((n) => n.block === b.id).map((n) => <li key={n.id}><button type="button" className="block w-full rounded hover:brightness-95" aria-label={`Edit note: ${n.text}`} onClick={() => setOpen(b.id)}><StickyNote note={n} /></button></li>)}</ul>
                <div className="mt-auto"><AddNote block={b.id} /></div>
              </>
            )}
          />
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-2"><PartLegend /><StatusLegend /></div>
          <Credit />
        </section>
      )}

      {open && (
        <Dialog wide title={`${blockOf(open).n}. ${blockOf(open).name}`} onClose={() => setOpen(null)} actions={<><button type="button" className="btn btn-outline" onClick={() => go(open)}>Open the lesson</button><button type="button" className="btn btn-dark" onClick={() => setOpen(null)}>Done</button></>}>
          <BlockWorkspace id={open} />
        </Dialog>
      )}
      {presenting && <Present onClose={() => setPresenting(false)} />}
    </div>
  )
}
