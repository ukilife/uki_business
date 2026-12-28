import type { BmcContent, BusinessModel } from '@/types'
import { BLOCKS, CREDIT, REVIEW_QUESTIONS, STAGES, STATUSES, VPC } from '@/content/bmc'
import { answer, breakEven, checkModel, formatMoney, monthlyRevenue, operatingCosts, valueStatement } from '@/lib/bmc'
import { formatDate, slug, today } from '@/lib/utils'
import { orEmpty, type Block, type Report } from './types'

const p = (text: string): Block => ({ t: 'p', text })
const sub = (text: string): Block => ({ t: 'sub', text })

const money = (c: BmcContent): Block[] => {
  const m = c.money
  const show = (n: number) => formatMoney(n, c.currency)
  const r = monthlyRevenue(m)
  const k = operatingCosts(m)
  const b = breakEven(m)
  const rows: [string, string][] = []
  if (m.useSales) rows.push(['Sales', `${show(r.sales)} (${m.customers} customers × ${show(m.price)} × ${m.frequency} a month)`])
  if (m.useSubscriptions) rows.push(['Subscriptions', `${show(r.subscriptions)} (${m.subscribers} × ${show(m.fee)})`])
  if (m.useCommission) rows.push(['Commission', `${show(r.commission)} (${m.transactions} × ${show(m.averageSale)} × ${m.commission}%)`])
  if (m.useOther) rows.push(['Other income', show(r.other)])
  if (!r.total && !k.monthly && !m.startup) return [p('No calculator numbers have been entered.')]
  return [
    { t: 'callout', text: 'These are projections from the student’s own estimates, not confirmed income. Tax, loans and late payments are not included.' },
    { t: 'kv', rows: [
      ...rows,
      ['Projected monthly revenue', show(r.total)],
      ['Monthly operating costs', show(k.monthly)],
      ['Annual operating costs', show(k.yearly)],
      ['Startup expenses (once)', show(m.startup)],
      [k.profit < 0 ? 'Projected monthly loss' : 'Projected monthly profit', show(Math.abs(k.profit))],
      ...(m.unitPrice > 0 ? [['Break-even units a month', b.units === null ? 'None. Each unit does not cover its own cost.' : k.fixed ? b.units.toLocaleString('en-US') : 'Fixed costs not entered'] as [string, string]] : []),
    ] },
  ]
}

export const buildBmcReport = (bmc: BusinessModel): Report => {
  const issues = checkModel(bmc).filter((f) => f.level !== 'ok')
  const named = <T extends { name?: string; text?: string }>(list: T[]) => list.filter((x) => (x.name ?? x.text ?? '').trim())
  const activities = named(bmc.activities)
  const partners = named(bmc.partners)
  const resources = named(bmc.resources)
  const supported = bmc.notes.filter((n) => n.status === 'supported').length
  const vpc = VPC.flatMap((s) => s.fields).filter((f) => answer(bmc, 'value', f.key))

  return {
    kind: 'model',
    title: 'Business Model Canvas',
    label: 'DRAFT BUSINESS MODEL',
    subtitle: orEmpty(bmc.name),
    meta: `${orEmpty(bmc.studentName)}, ${formatDate(today())}`,
    footer: 'Draft with assumptions.',
    filename: `business-model-${slug(bmc.name)}-${today()}.pdf`,
    blocks: [
      ...(bmc.about.trim() ? [p(bmc.about.trim())] : []),
      { t: 'callout', text: `This is a working business model. ${supported} of ${bmc.notes.length} canvas notes are marked as supported by evidence. The rest are assumptions or need more work.` },
      { t: 'section', title: 'Value proposition' },
      p(valueStatement(bmc) || 'The value proposition statement is not complete yet.'),
      { t: 'canvas', notes: bmc.notes, title: bmc.name.trim() || 'Business Model Canvas' },
      { t: 'section', title: 'Canvas notes in full' },
      ...BLOCKS.flatMap((b): Block[] => {
        const notes = bmc.notes.filter((n) => n.block === b.id)
        return [sub(`${b.n}. ${b.name}`), notes.length ? { t: 'list', items: notes.map((n) => `${n.text} (${STATUSES.find((s) => s.id === n.status)!.name.toLowerCase()})`) } : p('Not recorded')]
      }),
      { t: 'section', title: 'Evidence from customers' },
      { t: 'kv', rows: [['Customer segment', orEmpty(answer(bmc, 'segments', 'evidence'))], ['Value proposition', orEmpty(answer(bmc, 'value', 'evidence'))], ['Willingness to pay', orEmpty(answer(bmc, 'revenue', 'evidence'))]] },
      ...(vpc.length ? [sub('Customer and value fit'), { t: 'kv', rows: vpc.map((f): [string, string] => [f.label, answer(bmc, 'value', f.key)]) } as Block] : []),
      sub('Customer journey'),
      { t: 'kv', rows: STAGES.map((s): [string, string] => [s.name, orEmpty((bmc.journey[s.id] ?? []).join(', '))]) },
      { t: 'section', title: 'Operations' },
      sub('Key activities'),
      activities.length ? { t: 'table', head: ['Activity', 'Area', 'Importance'], widths: [50, 30, 20], rows: activities.map((a) => [a.text, a.group, a.level]) } : p('Not recorded'),
      sub('Key partners'),
      ...(partners.length ? partners.map((x): Block => ({ t: 'kv', rows: ([['Partner', `${x.name} (${x.status.toLowerCase()})`], ['Provides', x.gives], ['Receives', x.gets], ['Importance', x.why], ['Risk', x.risk], ['Alternative', x.alternative]] as [string, string][]).filter(([, v]) => v.trim()) })) : [p('Not recorded')]),
      sub('Key resources'),
      resources.length ? { t: 'table', head: ['Resource', 'Category', 'Purpose and source', 'Availability', 'Cost', 'Priority'], widths: [23, 13, 26, 16, 13, 9], rows: resources.map((r) => [r.name, r.category, [r.purpose, r.method].filter((x) => x.trim()).join('. '), r.status, r.cost ? formatMoney(r.cost, bmc.currency) : 'Not set', r.priority]) } : p('Not recorded'),
      { t: 'section', title: 'Money projection' },
      ...money(bmc),
      { t: 'section', title: 'Areas to investigate' },
      { t: 'kv', rows: REVIEW_QUESTIONS.map((q, i): [string, string] => [q, orEmpty(bmc.answers[`review.${i}`] ?? '')]) },
      ...(issues.length ? [{ t: 'list', items: issues.map((f) => `${f.title}. ${f.text}`) } as Block] : [p('The consistency rules found nothing to fix. Test your riskiest assumption with customers next.')]),
      ...(bmc.versions.length ? [{ t: 'section', title: 'Version history' } as Block, { t: 'table', head: ['Version', 'Saved', 'What changed and why'], widths: [28, 18, 54], rows: bmc.versions.map((v) => [v.name, formatDate(v.savedAt), orEmpty(v.reason)]) } as Block] : []),
      p(CREDIT),
    ],
  }
}
