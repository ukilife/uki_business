import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/ui'
import { blockOf } from '@/content/bmc'
import { BlockLesson } from '@/features/bmc/BlockLesson'
import { BmcReportStep } from '@/features/bmc/BmcReportStep'
import { CanvasBuilder } from '@/features/bmc/CanvasBuilder'
import { CanvasMap, PartLegend } from '@/features/bmc/CanvasGrid'
import { Checker, OuterReview } from '@/features/bmc/Checks'
import { Examples } from '@/features/bmc/Examples'
import { IntroLesson, WhyLesson } from '@/features/bmc/IntroLessons'
import { LESSONS, TABS } from '@/features/bmc/steps'
import { Versions } from '@/features/bmc/Versions'
import { cx } from '@/lib/utils'
import { useStore } from '@/store/store'

const TAB_TITLES: Record<string, string> = {
  canvas: 'Your Business Model Canvas', examples: 'Example canvases', check: 'Does your model fit together?', versions: 'Versions of your business model', report: 'Your business model report',
}

export const BusinessModel = () => {
  const [params, setParams] = useSearchParams()
  const instructor = useStore((s) => s.view === 'instructor')
  const notes = useStore((s) => s.bmc.notes)
  const step = params.get('step') ?? 'intro'
  const tab = TAB_TITLES[step] ? step : 'learn'
  const at = Math.max(0, LESSONS.findIndex((l) => l.id === step))
  const lesson = LESSONS[at]
  const title = useRef<HTMLHeadingElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (el && nav.current) nav.current.scrollLeft = el.offsetLeft - nav.current.offsetLeft - 16
  }, [tab])

  const go = (id: string) => {
    setParams({ step: id })
    requestAnimationFrame(() => {
      const el = title.current
      if (!el) return
      el.focus({ preventScroll: true })
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90), behavior: 'instant' })
    })
  }

  const link = (id: string, label: string) => (
    <button type="button" aria-current={lesson.id === id ? 'step' : undefined} onClick={() => go(id)} className={cx('min-h-10 rounded-lg px-3 text-sm font-medium', lesson.id === id ? 'bg-navy-900 text-white' : 'bg-mist-100 hover:bg-mist-200')}>{label}</button>
  )

  return (
    <div>
      <PageHeader title="Business Model Lab" kind="model">From a Business Idea to a Sustainable Business</PageHeader>
      <nav ref={nav} aria-label="Business model lab" className="mb-6 flex gap-1 overflow-x-auto border-b border-mist-300">
        {TABS.map((t) => <button key={t.id} type="button" aria-current={t.id === tab ? 'page' : undefined} onClick={() => go(t.id === 'learn' ? 'intro' : t.id)} className={cx('min-h-12 shrink-0 whitespace-nowrap border-b-4 px-3 text-sm font-medium', t.id === tab ? 'border-orange-500' : 'border-transparent text-mist-600 hover:text-navy-900')}>{t.label}</button>)}
      </nav>

      {tab === 'learn' && (
        <section aria-label="Lesson map" className="mb-10 space-y-3">
          <div className="flex flex-wrap gap-2">{link('intro', 'Introduction')}{link('why', 'Why and history')}{link('review', 'Outer review')}</div>
          <CanvasMap current={lesson.block ?? null} done={(id) => notes.some((n) => n.block === id)} onPick={go} />
          <PartLegend />
        </section>
      )}

      <h2 ref={title} tabIndex={-1} className="mb-5 text-2xl font-semibold tracking-tight outline-none sm:text-3xl">
        {tab === 'learn' ? `${lesson.block ? `${String(blockOf(lesson.block).n).padStart(2, '0')} ` : ''}${lesson.title}` : TAB_TITLES[tab]}
      </h2>
      {tab === 'learn' && instructor && <p className="mb-6 rounded-lg bg-orange-50 px-4 py-3 text-sm leading-relaxed"><strong className="font-semibold">Presenter note.</strong> {lesson.note}</p>}

      {tab === 'learn' && (lesson.block ? <BlockLesson key={lesson.block} id={lesson.block} go={go} /> : lesson.id === 'why' ? <WhyLesson go={go} /> : lesson.id === 'review' ? <OuterReview go={go} /> : <IntroLesson />)}
      {tab === 'canvas' && <CanvasBuilder go={go} />}
      {tab === 'examples' && <Examples />}
      {tab === 'check' && <Checker go={go} />}
      {tab === 'versions' && <Versions />}
      {tab === 'report' && <BmcReportStep go={go} />}

      {tab === 'learn' && (
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-mist-200 pt-5">
          <button type="button" className="btn btn-ghost" disabled={at === 0} onClick={() => go(LESSONS[at - 1].id)}><ArrowLeft className="size-4" /> Back</button>
          <button type="button" className="btn btn-dark" onClick={() => go(at + 1 < LESSONS.length ? LESSONS[at + 1].id : 'canvas')}>Next: {at + 1 < LESSONS.length ? LESSONS[at + 1].title : 'your full canvas'} <ArrowRight className="size-4" /></button>
        </div>
      )}
    </div>
  )
}
