import logo from '@/assets/uki-logo.png'
import { KindBadge } from '@/components/ui'
import { BlockTitle, CanvasGrid, NotesView } from '@/features/bmc/CanvasGrid'
import type { Block, Report } from './types'

const Pre = ({ children }: { children: string }) => <span className="whitespace-pre-wrap [overflow-wrap:anywhere]">{children}</span>

const View = ({ b, n }: { b: Block; n: number }) => {
  switch (b.t) {
    case 'section': return <h3 className="border-b border-mist-200 pb-2 pt-5 text-lg font-semibold">{n}. {b.title}</h3>
    case 'sub': return <h4 className="pt-1 text-sm font-semibold text-orange-700"><Pre>{b.text}</Pre></h4>
    case 'p': return <p className="leading-relaxed"><Pre>{b.text}</Pre></p>
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul'
      return <Tag className={`${b.ordered ? 'list-decimal' : 'list-disc'} space-y-1 pl-5 leading-relaxed`}>{b.items.map((x, i) => <li key={i}><Pre>{x}</Pre></li>)}</Tag>
    }
    case 'kv': return (
      <dl className="divide-y divide-mist-200 border-b border-mist-200">
        {b.rows.map(([k, v]) => <div key={k} className="grid gap-x-4 py-2 sm:grid-cols-[11rem_1fr]"><dt className="text-mist-600">{k}</dt><dd><Pre>{v}</Pre></dd></div>)}
      </dl>
    )
    case 'table': return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[46rem] table-fixed text-left align-top">
          <colgroup>{b.widths.map((w, i) => <col key={i} style={{ width: `${(w / b.widths.reduce((x, y) => x + y, 0)) * 100}%` }} />)}</colgroup>
          <thead className="bg-navy-900 text-white"><tr>{b.head.map((h) => <th key={h} className="px-2 py-2 font-medium">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-mist-200">{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="px-2 py-2 align-top"><Pre>{c}</Pre></td>)}</tr>)}</tbody>
        </table>
      </div>
    )
    case 'callout': return <p className="border-l-4 border-orange-500 bg-mist-100 px-4 py-3 leading-relaxed">{b.text}</p>
    case 'canvas': return <CanvasGrid className="py-4 text-xs" render={(x) => <><BlockTitle block={x} /><NotesView notes={b.notes} block={x.id} /></>} />
    case 'qa': return (
      <div className="py-1">
        <p className="text-xs text-orange-700">{b.label}</p>
        <p className="font-semibold"><Pre>{b.question}</Pre></p>
        <p className="mt-1 pl-3 leading-relaxed"><Pre>{b.answer}</Pre></p>
        {b.notes && <p className="mt-1 pl-3 text-mist-600"><Pre>{`Follow-up notes: ${b.notes}`}</Pre></p>}
      </div>
    )
    case 'stats': return (
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {b.items.map((i) => <div key={i.label} className="bg-mist-100 p-3"><p className="text-xl font-semibold">{i.value}</p><p className="text-xs text-mist-600">{i.label}</p></div>)}
      </div>
    )
    case 'bars': {
      const max = Math.max(1, ...b.data.map((d) => d.value))
      return (
        <div>
          <p className="font-semibold">{b.title}</p>
          <ul className="mt-2 space-y-1.5">
            {b.data.map((d) => (
              <li key={d.label} className="grid grid-cols-[38%_1fr_1.5rem] items-center gap-2">
                <span className="[overflow-wrap:anywhere]">{d.label}</span>
                <span className="h-3.5 border-l border-mist-400"><span className="block h-full bg-navy-500" style={{ width: `${(d.value / max) * 100}%` }} /></span>
                <span className="font-medium">{d.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  }
}

export const ReportPreview = ({ report }: { report: Report }) => {
  let n = 0
  return (
    <article aria-label={`Preview: ${report.title}`} className="mx-auto max-w-4xl border border-mist-300 bg-white p-5 text-sm shadow-sm sm:p-10">
      <header className="border-b-4 border-orange-500 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><img src={logo} alt="Uki" className="h-14 w-auto" /><KindBadge kind={report.kind} /></div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{report.title}</h2>
        <p className="mt-1 text-lg text-orange-700"><Pre>{report.subtitle}</Pre></p>
        <p className="text-mist-600"><Pre>{report.meta}</Pre></p>
      </header>
      <div className="mt-5 space-y-3">{report.blocks.map((b, i) => <View key={i} b={b} n={b.t === 'section' ? ++n : n} />)}</div>
      <footer className="mt-8 border-t border-mist-200 pt-3 text-xs text-mist-600">Uki Technology School. {report.title}. {report.footer}</footer>
    </article>
  )
}
