import { describe, expect, it } from 'vitest'
import { BLOCKS } from '@/content/bmc'
import { BMC_EXAMPLES } from '@/content/bmcExamples'
import { emptyActivity, emptyBmc, emptyPartner, emptyState } from '@/store/defaults'
import type { BmcMoney, BusinessModel } from '@/types'
import { breakEven, checkModel, compareNotes, contentOf, monthlyRevenue, operatingCosts, syncBlock, valueStatement } from './bmc'
import { normaliseBmc } from './normalise'
import { buildExport, mergeImport, parseImport } from './transfer'

const money = (p: Partial<BmcMoney>): BmcMoney => ({ ...emptyBmc().money, ...p })
const model = (p: Partial<BusinessModel> = {}): BusinessModel => ({ ...emptyBmc(), ...p })
const answers = { 'segments.primary': 'futsal teams.', 'value.problem': 'long phone calls', 'value.solution': 'booking app', 'value.benefit': 'a slot in two minutes', 'value.alternatives': 'calling owners.' }

describe('business model lab', () => {
  it('teaches the blocks in the required order', () => {
    expect(BLOCKS.map((b) => b.id)).toEqual(['segments', 'value', 'channels', 'relationships', 'revenue', 'activities', 'partners', 'resources', 'costs'])
    expect(BLOCKS.map((b) => b.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    expect(BLOCKS.filter((b) => b.part === 'outer')).toHaveLength(5)
    for (const x of BMC_EXAMPLES) for (const b of BLOCKS) expect(x.blocks[b.id].length).toBeGreaterThan(1)
  })

  it('writes the value proposition only when complete', () => {
    expect(valueStatement(model({ answers }))).toBe('For futsal teams who experiences long phone calls, our booking app provides a slot in two minutes, unlike calling owners.')
    expect(valueStatement(model({ answers: { ...answers, 'value.benefit': ' ' } }))).toBe('')
  })

  it('counts only income rows that are switched on', () => {
    const m = money({ customers: 10, price: 500, frequency: 2, subscribers: 20, fee: 3000, transactions: 400, averageSale: 2000, commission: 10, otherIncome: 5000 })
    expect(monthlyRevenue(m).total).toBe(0)
    expect(monthlyRevenue({ ...m, useCommission: true }).total).toBe(80000)
    expect(monthlyRevenue({ ...m, useSales: true, useSubscriptions: true, useCommission: true, useOther: true }).total).toBe(10000 + 60000 + 80000 + 5000)
  })

  it('calculates costs, profit and break-even', () => {
    const m = money({ useSubscriptions: true, subscribers: 50, fee: 3000, fixed: 90000, variable: 50, volume: 400, annual: 120000, startup: 300000, unitPrice: 200 })
    const c = operatingCosts(m)
    expect(c).toMatchObject({ fixed: 100000, variable: 20000, monthly: 120000, yearly: 1440000, profit: 30000, paybackMonths: 10 })
    expect(breakEven(m)).toEqual({ contribution: 150, units: 667 })
    expect(breakEven({ ...m, unitPrice: 50 })).toEqual({ contribution: 0, units: null })
    expect(breakEven({ ...m, unitPrice: 20 }).units).toBeNull()
  })

  it('sends answers to the canvas without overwriting canvas edits', () => {
    let b = model({ answers: { 'segments.primary': 'Teams', 'segments.location': 'Jaffna', 'segments.evidence': 'Six said so' } })
    const first = syncBlock(b, 'segments')
    expect(first).toMatchObject({ added: 2, updated: 0, removed: 0 })
    expect(first.notes.map((n) => n.text)).toEqual(['Teams', 'Location: Jaffna'])
    b = { ...b, notes: [{ ...first.notes[0], text: 'My edit', edited: true }, { ...first.notes[1], status: 'supported' }], answers: { 'segments.primary': 'New', 'segments.location': 'Vavuniya' } }
    const second = syncBlock(b, 'segments')
    expect(second).toMatchObject({ added: 0, updated: 1, kept: 1 })
    expect(second.notes[0].text).toBe('My edit')
    expect(second.notes[1]).toMatchObject({ text: 'Location: Vavuniya', status: 'supported' })
    expect(syncBlock({ ...b, notes: second.notes, answers: {} }, 'segments').removed).toBe(1)
    expect(syncBlock({ ...b, notes: second.notes }, 'segments').changed).toBe(false)
  })

  it('finds contradictions', () => {
    const ids = (b: BusinessModel) => checkModel(b).map((f) => f.id)
    const note = (block: 'segments' | 'relationships' | 'revenue' | 'costs', text: string) => ({ id: text, block, text, colour: 'yellow' as const, status: 'assumption' as const, source: '', edited: false })
    expect(ids(model()).filter((i) => i.startsWith('empty-'))).toHaveLength(9)
    expect(ids(model({ notes: [note('segments', 'Everyone in Sri Lanka')] }))).toContain('everyone')
    expect(ids(model({ notes: [note('segments', 'Weekend futsal teams')] }))).not.toContain('everyone')
    const support = model({ notes: [note('relationships', 'Support: phone')], answers: { 'relationships.support': 'phone' }, activities: [{ ...emptyActivity(), text: 'Build app' }] })
    expect(ids(support)).toContain('support')
    expect(ids({ ...support, activities: [...support.activities, { ...emptyActivity(), text: 'Answer calls', group: 'Support customers' }] })).not.toContain('support')
    expect(checkModel(model({ partners: [{ ...emptyPartner(), id: 'x', name: 'Bank', status: 'Required' }] })).find((f) => f.id === 'partner-x')?.level).toBe('fix')
    expect(ids(model({ money: money({ unitPrice: 10, variable: 10 }) }))).toContain('margin')
    expect(ids(model({ notes: [{ ...note('segments', 'Teams'), status: 'supported' }] }))).toContain('claim-segments')
  })

  it('compares versions and survives export, import and bad data', () => {
    const note = { id: 'a', block: 'segments' as const, text: 'Teams', colour: 'yellow' as const, status: 'assumption' as const, source: '', edited: false }
    expect(compareNotes([note], [{ ...note, status: 'supported' }, { ...note, id: 'b', text: 'Owners' }], 'segments')).toMatchObject({ added: [{ text: 'Owners' }], removed: [], restated: [{ to: 'supported' }] })
    const b = model({ name: 'A', notes: [note] })
    b.versions = [{ id: 'v1', name: 'V1', reason: '', savedAt: '2026-12-28T00:00:00.000Z', content: contentOf(b) }]
    expect(normaliseBmc(JSON.parse(JSON.stringify(b)))).toEqual(b)
    expect(normaliseBmc({ notes: [{ block: 'nope', text: 'x' }, 4], money: { price: 'x', fixed: -5 }, versions: 'no' })).toEqual(emptyBmc())
    const file = parseImport(JSON.stringify(buildExport({ ...emptyState(), bmc: b })))
    expect(mergeImport(emptyState(), file).bmc?.notes).toHaveLength(1)
    const merged = mergeImport({ ...emptyState(), bmc: model({ name: 'Mine' }) }, file).bmc!
    expect(merged.name).toBe('Mine')
    expect(merged.versions.map((v) => v.name)).toEqual(['V1', 'Imported: A'])
    const old = { ...JSON.parse(JSON.stringify(buildExport(emptyState()))), businessModel: undefined }
    expect(mergeImport(emptyState(), parseImport(JSON.stringify(old)))).not.toHaveProperty('bmc')
  })
})
