import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize, Minimize, NotebookText, Pause, Play, RotateCcw } from 'lucide-react'
import { ConfirmButton, Disclosure } from '@/components/ui'
import { SECTIONS, SESSION_MINUTES, SLIDE_COMPONENTS, SLIDES } from '@/slides'
import { pauseClock, startClock, useElapsed, zeroClock } from '@/lib/clock'
import { cx, formatClock } from '@/lib/utils'
import { getState, setState, useStore } from '@/store/store'

const NAVY = new Set([0, 14])
const minutesUpTo = (i: number) => SLIDES.slice(0, i).reduce((a, s) => a + s.minutes, 0)
const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ['TEXTAREA', 'SELECT'].includes(t.tagName) || (t instanceof HTMLInputElement && t.type !== 'checkbox'))

const SessionTimer = ({ index }: { index: number }) => {
  const clock = useStore((s) => s.sessionClock)
  const ms = useElapsed(clock)
  const running = clock.startedAt !== null
  const set = (sessionClock: typeof clock) => setState({ sessionClock })
  const behind = ms / 60_000 - minutesUpTo(index + 1)
  const ahead = minutesUpTo(index) - ms / 60_000
  const pace = ms === 0 ? 'Not started' : ms >= SESSION_MINUTES * 60_000 ? 'Session time is over' : behind > 0.5 ? `${Math.ceil(behind)} min behind` : ahead > 0.5 ? `${Math.ceil(ahead)} min ahead` : 'On time'
  return (
    <div className="flex items-center gap-1">
      <button type="button" className="btn-icon" aria-label={running ? 'Pause session timer' : 'Start session timer'} onClick={() => set(running ? pauseClock(clock) : startClock(clock))}>
        {running ? <Pause className="size-5" /> : <Play className="size-5" />}
      </button>
      <div className="min-w-28 text-sm leading-tight">
        <p className="font-semibold tabular-nums">{formatClock(Math.floor(ms / 1000) * 1000)} / {SESSION_MINUTES}:00</p>
        <p className={cx('text-xs', behind > 0.5 ? 'font-medium text-bad-600' : 'text-mist-600')}>{pace}</p>
      </div>
      <ConfirmButton className="btn-icon" ariaLabel="Reset session timer" disabled={ms === 0} title="Reset the session timer?" message="The timer returns to 0:00. Slides and answers are not affected." confirmLabel="Reset timer" onConfirm={() => set(zeroClock())}>
        <RotateCcw className="size-4" />
      </ConfirmButton>
    </div>
  )
}

export const Presentation = () => {
  const index = useStore((s) => s.slide)
  const view = useStore((s) => s.view)
  const instructor = view === 'instructor'
  const [presenting, setPresenting] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const meta = SLIDES[index]
  const Slide = SLIDE_COMPONENTS[index]
  const navy = NAVY.has(index)

  const go = useCallback((to: number) => {
    if (to < 0 || to >= SLIDES.length || to === getState().slide) return
    setState({ slide: to })
    stage.current?.scrollTo({ top: 0, behavior: 'instant' })
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [])

  const togglePresenting = useCallback(async () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    setPresenting((on) => {
      // Where the browser has no fullscreen support (iPhone), the overlay still fills the window.
      if (!on) document.documentElement.requestFullscreen?.().catch(() => {})
      return !on
    })
  }, [])

  useEffect(() => {
    const onChange = () => { if (!document.fullscreenElement) setPresenting(false) }
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('presenting', presenting)
    return () => document.documentElement.classList.remove('presenting')
  }, [presenting])

  useEffect(() => () => { if (document.fullscreenElement) void document.exitFullscreen() }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target) || document.querySelector('dialog[open]')) return
      const at = getState().slide
      const actions: Record<string, () => void> = {
        ArrowRight: () => go(at + 1), PageDown: () => go(at + 1),
        ArrowLeft: () => go(at - 1), PageUp: () => go(at - 1),
        Home: () => go(0), End: () => go(SLIDES.length - 1),
        f: () => void togglePresenting(), F: () => void togglePresenting(),
        n: () => setNotesOpen((o) => !o), N: () => setNotesOpen((o) => !o),
        Escape: () => setPresenting(false),
      }
      if (actions[e.key]) {
        if (e.key !== 'Escape') e.preventDefault()
        actions[e.key]()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, togglePresenting])

  const notes = (
    <Disclosure
      open={notesOpen}
      onToggle={setNotesOpen}
      title={<span className="flex items-center gap-2.5"><NotebookText className="size-4 text-orange-700" aria-hidden />{instructor ? 'Presenter notes' : 'Explore this topic further'}</span>}
    >
      <div className={cx('grid gap-6 text-sm leading-relaxed sm:text-base', instructor && 'md:grid-cols-2')}>
        {instructor && (
          <div>
            <p className="rounded-lg bg-orange-50 px-4 py-3"><strong className="font-semibold">Ask the class.</strong> {meta.ask}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5">{meta.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
        <div className="max-w-3xl space-y-3">
          {instructor && <p className="font-semibold">Deeper explanation</p>}
          {meta.deeper.map((d) => <p key={d}>{d}</p>)}
        </div>
      </div>
    </Disclosure>
  )

  const controls = (
    <div className="border-t border-mist-200 bg-white">
      <div className="flex gap-1 px-3 pt-3" role="group" aria-label="Jump to a slide">
        {SLIDES.map((s, i) => (
          <button key={s.title} type="button" title={`${i + 1}. ${s.title}`} aria-label={`Slide ${i + 1}: ${s.title}`} aria-current={i === index ? 'step' : undefined} onClick={() => go(i)} className="group h-5 flex-1">
            <span className={cx('block h-1.5 rounded-full transition-colors', i === index ? 'bg-orange-500' : i < index ? 'bg-navy-900' : 'bg-mist-300 group-hover:bg-navy-300')} />
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2 pb-2 sm:px-3">
        <button type="button" className="btn-icon" aria-label="Previous slide" disabled={index === 0} onClick={() => go(index - 1)}><ChevronLeft className="size-6" /></button>
        <p className="min-w-14 text-center text-sm font-semibold tabular-nums">{index + 1} / {SLIDES.length}</p>
        <button type="button" className="btn-icon bg-orange-500 text-navy-950 hover:bg-orange-400" aria-label="Next slide" disabled={index === SLIDES.length - 1} onClick={() => go(index + 1)}><ChevronRight className="size-6" /></button>
        <div className="hidden min-w-0 flex-1 text-sm leading-tight md:block">
          <p className="truncate font-medium">{SECTIONS[meta.section].name}</p>
          <p className="text-xs text-mist-600">About {meta.minutes} min. {SESSION_MINUTES - minutesUpTo(index)} min left in the session plan.</p>
        </div>
        <div className="ml-auto flex items-center">
          {instructor && <SessionTimer index={index} />}
          <button type="button" className="btn-icon" aria-label={presenting ? 'Exit fullscreen' : 'Present in fullscreen'} title="Fullscreen (F)" onClick={() => void togglePresenting()}>
            {presenting ? <Minimize className="size-5" /> : <Maximize className="size-5" />}
          </button>
        </div>
        <p className="w-full px-2 pb-1 text-xs text-mist-600 md:hidden">About {meta.minutes} min. {SESSION_MINUTES - minutesUpTo(index)} min left in the plan.</p>
      </div>
    </div>
  )

  return (
    <div className={presenting ? 'fixed inset-0 z-40 flex flex-col bg-white' : 'space-y-4'}>
      <div className={cx('flex flex-col', presenting ? 'min-h-0 flex-1' : 'panel overflow-clip')}>
        <div ref={stage} className={cx('flex flex-1 flex-col', presenting ? 'overflow-y-auto' : 'min-h-[34rem]', navy && 'bg-navy-900 text-white')}>
          <article key={index} aria-label={`Slide ${index + 1} of ${SLIDES.length}`} className={cx('animate-rise relative my-auto w-full p-5 sm:p-8 lg:p-10', presenting && 'mx-auto max-w-[88rem]')}>
            <h1 ref={heading} tabIndex={-1} className={cx('font-semibold tracking-tight outline-none', index === 0 ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl')}>{meta.title}</h1>
            {index === 0 && <p className="mt-3 text-lg text-navy-200 sm:text-xl">Testing Business Ideas with Real Customers</p>}
            <div className="mt-6 sm:mt-8"><Slide /></div>
          </article>
        </div>
        <div className={cx(!presenting && 'sticky bottom-0 z-20')}>
          {presenting && notesOpen && <div className="max-h-[45vh] overflow-y-auto border-t border-mist-200 bg-mist-50 p-3">{notes}</div>}
          {controls}
        </div>
      </div>
      {!presenting && (
        <>
          {notes}
          <p className="hidden text-sm text-mist-600 lg:block">Keyboard: left and right arrows to move, F for fullscreen, N for notes, Home and End for the first and last slide.</p>
        </>
      )}
    </div>
  )
}
