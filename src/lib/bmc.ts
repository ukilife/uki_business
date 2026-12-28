import { ACTIVITY_GROUPS, BLOCKS, REVENUE_MODELS, STAGES, blockOf } from '@/content/bmc'
import type { BlockId, BmcContent, BmcMoney, CanvasNote } from '@/types'
import { newId } from './utils'

const t = (s: string | undefined) => (s ?? '').trim()
const sentencePart = (s: string) => t(s).replace(/[.!?,;\s]+$/, '')

export const answer = (c: BmcContent, block: BlockId, key: string) => t(c.answers[`${block}.${key}`])

export const formatMoney = (n: number, currency: string) =>
  `${n < 0 ? '-' : ''}${currency} ${Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 2 })}`

/** Empty until every part is known, so an unfinished sentence is never shown as finished. */
export const valueStatement = (c: BmcContent): string => {
  const [segment, problem, solution, benefit, alternative] = [
    answer(c, 'segments', 'primary'), answer(c, 'value', 'problem'), answer(c, 'value', 'solution'), answer(c, 'value', 'benefit'), answer(c, 'value', 'alternatives'),
  ].map(sentencePart)
  if (!segment || !problem || !solution || !benefit || !alternative) return ''
  return `For ${segment} who experiences ${problem}, our ${solution} provides ${benefit}, unlike ${alternative}.`
}

// ---------- Money ----------

export const monthlyRevenue = (m: BmcMoney) => {
  const sales = m.useSales ? m.customers * m.price * m.frequency : 0
  const subscriptions = m.useSubscriptions ? m.subscribers * m.fee : 0
  const commission = m.useCommission ? (m.transactions * m.averageSale * m.commission) / 100 : 0
  const other = m.useOther ? m.otherIncome : 0
  return { sales, subscriptions, commission, other, total: sales + subscriptions + commission + other }
}

export const operatingCosts = (m: BmcMoney) => {
  const fixed = m.fixed + m.annual / 12
  const variable = m.variable * m.volume
  const monthly = fixed + variable
  const profit = monthlyRevenue(m).total - monthly
  return { fixed, variable, monthly, yearly: monthly * 12, profit, paybackMonths: profit > 0 && m.startup > 0 ? Math.ceil(m.startup / profit - 1e-9) : null }
}

/** Units to sell each month to cover fixed costs. `units` is null when a sale does not even cover its own cost. */
export const breakEven = (m: BmcMoney) => {
  const contribution = m.unitPrice - m.variable
  return { contribution, units: contribution > 0 ? Math.ceil(operatingCosts(m).fixed / contribution - 1e-9) : null }
}

// ---------- Lesson answers to canvas notes ----------

export const lessonNotes = (c: BmcContent, block: BlockId): { source: string; text: string }[] => {
  const out: { source: string; text: string }[] = []
  const add = (key: string, text: string) => { if (t(text)) out.push({ source: `${block}.${key}`, text: t(text) }) }
  if (block === 'value') add('statement', valueStatement(c))
  if (block === 'channels') for (const s of STAGES) add(s.id, c.journey[s.id]?.length ? `${s.name}: ${c.journey[s.id].join(', ')}` : '')
  if (block === 'revenue') for (const r of REVENUE_MODELS) if (c.revenueModels.includes(r.id)) add(`model-${r.id}`, r.name)
  if (block === 'activities') for (const a of c.activities) add(a.id, t(a.text) && `${t(a.text)}${a.level === 'Future requirement' ? ' (later)' : ''}`)
  if (block === 'partners') for (const p of c.partners) add(p.id, t(p.name) && `${t(p.name)}${t(p.gives) ? `: ${t(p.gives)}` : ''}`)
  if (block === 'resources') for (const r of c.resources) add(r.id, r.name)
  for (const f of blockOf(block).fields) {
    if (f.note === undefined) continue
    const v = answer(c, block, f.key)
    add(f.key, v && (f.note ? `${f.note}: ${v}` : v))
  }
  return out
}

/** Adds or refreshes notes from the lesson. Notes the student wrote or edited on the canvas are never changed. */
export const syncBlock = (c: BmcContent, block: BlockId) => {
  const drafts = new Map(lessonNotes(c, block).map((d) => [d.source, d.text]))
  let updated = 0, kept = 0, removed = 0
  const notes: CanvasNote[] = []
  for (const n of c.notes) {
    if (n.block !== block || !n.source) { notes.push(n); continue }
    const text = drafts.get(n.source)
    drafts.delete(n.source)
    if (n.edited) { notes.push(n); if (text !== undefined && text !== n.text) kept++; continue }
    if (text === undefined) { removed++; continue }
    if (text !== n.text) updated++
    notes.push(text === n.text ? n : { ...n, text })
  }
  const added = drafts.size
  for (const [source, text] of drafts) notes.push({ id: newId(), block, text, colour: 'yellow', status: 'assumption', source, edited: false })
  return { notes, added, updated, kept, removed, changed: added + updated + removed > 0 }
}

// ---------- Versions ----------

export const contentOf = ({ name, about, currency, notes, answers, journey, revenueModels, activities, partners, resources, money }: BmcContent): BmcContent =>
  structuredClone({ name, about, currency, notes, answers, journey, revenueModels, activities, partners, resources, money })

export const hasContent = (c: BmcContent) =>
  Boolean(t(c.name) || c.notes.length || Object.values(c.answers).some(t) || c.activities.length || c.partners.length || c.resources.length || c.revenueModels.length || Object.values(c.journey).some((j) => j.length))

export const compareNotes = (before: CanvasNote[], after: CanvasNote[], block: BlockId) => {
  const a = before.filter((n) => n.block === block)
  const b = after.filter((n) => n.block === block)
  return {
    added: b.filter((n) => !a.some((x) => x.text === n.text)),
    removed: a.filter((n) => !b.some((x) => x.text === n.text)),
    restated: b.flatMap((n) => { const old = a.find((x) => x.text === n.text); return old && old.status !== n.status ? [{ text: n.text, from: old.status, to: n.status }] : [] }),
  }
}

// ---------- Consistency checker ----------

export interface Finding { id: string; level: 'fix' | 'look' | 'ok'; title: string; text: string; block: BlockId }

const EVERYONE = /\b(every\s?one|every\s?body|any\s?one|any\s?body|all people|all sri lankans|general public|whole world)\b/i
const AI = /\b(ai|artificial intelligence|machine learning|chatbot|gpt|llm)\b/i

/** Plain rules over what the student wrote. It finds gaps and contradictions, and never predicts success. */
export const checkModel = (c: BmcContent): Finding[] => {
  const out: Finding[] = []
  const push = (id: string, block: BlockId, level: Finding['level'], title: string, text: string) => out.push({ id, block, level, title, text })
  const notes = (b: BlockId) => c.notes.filter((n) => n.block === b && t(n.text))
  const has = (b: BlockId) => notes(b).length > 0
  const words = (b: BlockId) => notes(b).map((n) => n.text).join(' ')
  const m = c.money

  for (const b of BLOCKS) if (!has(b.id)) push(`empty-${b.id}`, b.id, 'fix', `${b.name} is empty`, b.question)

  if (has('segments')) {
    if (EVERYONE.test(`${words('segments')} ${answer(c, 'segments', 'primary')}`)) push('everyone', 'segments', 'fix', 'Your customer is “everyone”', 'Choose one group you could visit this week. You can add others after it works.')
    else push('specific', 'segments', 'ok', 'You named a customer group', 'Check that you could find ten of these people.')
    if (!answer(c, 'segments', 'payer') && !answer(c, 'revenue', 'who')) push('payer', 'segments', 'look', 'It is not clear who pays', 'Say who uses the product and who pays for it.')
  }
  if (has('value')) {
    if (!valueStatement(c)) push('statement', 'value', 'look', 'Your value proposition statement is incomplete', 'It needs a customer, problem, offer, benefit and existing alternative.')
    else push('statement-ok', 'value', 'ok', 'Your value proposition links a customer, problem and benefit', 'Read it to a customer and ask what they understood.')
  }
  if (has('channels')) {
    const gaps = STAGES.filter((s) => !c.journey[s.id]?.length)
    if (gaps.length) push('journey', 'channels', 'look', 'The customer journey has gaps', `No channel chosen for: ${gaps.map((g) => g.name.toLowerCase()).join(', ')}.`)
    else push('journey-ok', 'channels', 'ok', 'Every stage of the customer journey has a channel', 'Check that your customers really use them.')
  }
  if (has('relationships')) {
    if (answer(c, 'relationships', 'support') && c.activities.length && !c.activities.some((a) => a.group === ACTIVITY_GROUPS[3] && t(a.text))) push('support', 'activities', 'fix', 'You promise support, but nobody does it', 'Add a key activity under “Support customers”.')
    if (!answer(c, 'relationships', 'repeat')) push('repeat', 'relationships', 'look', 'Nothing explains why customers would return', 'Describe how you will encourage repeat purchases.')
  }
  if (has('revenue')) {
    const uses: [string, boolean, string][] = [['subscription', m.useSubscriptions, 'subscription'], ['commission', m.useCommission, 'commission'], ['sale', m.useSales, 'product sales']]
    for (const [id, on, name] of uses) {
      if (c.revenueModels.includes(id) && !on) push(`calc-${id}`, 'revenue', 'look', `You chose ${name}, but it is not in your calculator`, 'Switch it on in the revenue calculator to see what it could earn.')
      if (!c.revenueModels.includes(id) && on && !(id === 'sale' && c.revenueModels.some((r) => ['usage', 'service', 'licence', 'rental', 'freemium'].includes(r)))) push(`model-${id}`, 'revenue', 'look', `Your calculator includes ${name}, but your revenue models do not`, 'Select the matching revenue model or switch the row off.')
    }
    if (!answer(c, 'revenue', 'evidence')) push('pay-evidence', 'revenue', 'look', 'No evidence that customers will pay', 'Ask what they spend on this problem today.')
  }
  if (c.activities.length && !c.activities.some((a) => a.level === 'Essential' && a.group === ACTIVITY_GROUPS[1] && t(a.text))) push('deliver', 'activities', 'look', 'No essential activity delivers your value', 'Mark the work that keeps your promise to customers as essential.')
  for (const p of c.partners.filter((x) => t(x.name))) {
    if (p.status === 'Required' && !t(p.alternative)) push(`partner-${p.id}`, 'partners', 'fix', `You depend on ${t(p.name)} with no alternative`, 'Name a second option, or explain how you would continue without them.')
    else if (p.status !== 'Confirmed' && !t(p.gets)) push(`partner-${p.id}`, 'partners', 'look', `Why would ${t(p.name)} agree?`, 'Write what you provide in return.')
  }
  if (c.resources.some((r) => r.status === 'Provided by partner' && t(r.name)) && !has('partners')) push('partner-resource', 'partners', 'fix', 'A partner provides a resource, but no partner is listed', 'Add the partner, or change where the resource comes from.')
  const unpriced = c.resources.filter((r) => t(r.name) && r.status === 'Need to acquire' && !r.cost)
  if (unpriced.length) push('unpriced', 'resources', 'look', 'Some resources have no cost yet', `Estimate a cost for: ${unpriced.map((r) => t(r.name)).join(', ')}.`)
  const buying = c.resources.reduce((a, r) => a + (r.status === 'Need to acquire' ? r.cost : 0), 0)
  if (buying > 0 && !m.startup && !m.fixed && !m.annual) push('resource-cost', 'costs', 'fix', 'Resource costs are missing from your calculator', 'Add them as startup, monthly or annual expenses.')
  if (AI.test(`${words('value')} ${words('activities')} ${words('resources')}`) && has('costs') && !AI.test(words('costs'))) push('ai-cost', 'costs', 'look', 'You use AI, but your costs do not mention it', 'Most AI services charge for each use. Add it to variable costs.')

  const revenue = monthlyRevenue(m).total
  const costs = operatingCosts(m)
  if (revenue > 0 && costs.monthly > 0) {
    if (costs.profit < 0) push('loss', 'costs', 'look', 'Your projection shows a monthly loss', 'That can be acceptable at the start. Decide how long you can fund it and what must change.')
    else push('profit', 'costs', 'ok', 'Projected income covers projected operating costs', 'This is only as good as the numbers you entered. Test the biggest one first.')
  } else if (has('revenue') && has('costs')) push('numbers', 'costs', 'look', 'Income and costs cannot be compared yet', 'Complete both calculators to see an estimated profit or loss.')
  if (m.useCommission && m.volume > 0 && m.transactions > 0 && m.volume !== m.transactions) push('volume', 'costs', 'look', 'Your calculators use different transaction numbers', `Revenue uses ${m.transactions.toLocaleString('en-US')} a month and costs use ${m.volume.toLocaleString('en-US')}. Check that this is intended.`)
  if (m.unitPrice > 0 && breakEven(m).units === null) push('margin', 'costs', 'fix', 'Each sale loses money or earns nothing', 'Raise the price or lower the variable cost. Selling more cannot fix this.')

  for (const b of ['segments', 'value', 'revenue'] as const) if (notes(b).some((n) => n.status === 'supported') && !answer(c, b, 'evidence')) push(`claim-${b}`, b, 'fix', `Evidence is missing in ${blockOf(b).name}`, 'You marked a note as supported. Write the evidence in the lesson, or change the label.')
  for (const b of BLOCKS) {
    const bad = notes(b.id).filter((n) => n.status === 'challenged').length
    if (bad) push(`challenged-${b.id}`, b.id, 'fix', `Evidence challenges ${bad === 1 ? 'a note' : `${bad} notes`} in ${b.name}`, 'Change the note, then check which other blocks are affected.')
  }
  if (c.notes.length && !c.notes.some((n) => n.status === 'supported')) push('all-guess', 'segments', 'look', 'Nothing on your canvas is supported by evidence yet', 'That is normal for a first version. Choose the riskiest note and test it with customers.')
  return out
}
