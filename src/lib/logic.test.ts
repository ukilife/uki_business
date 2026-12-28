import { describe, expect, it } from 'vitest'
import { DEMO_INTERVIEWS } from '@/content/demoData'
import { QUESTION_BANK } from '@/content/questionBank'
import { emptyReal, emptyState } from '@/store/defaults'
import { SECTIONS, SESSION_MINUTES, SLIDES } from '@/slides/meta'
import { CAPABILITIES, CUSTOMERS, PROBLEMS } from '@/content/ideaLab'
import { buildIdeaStatement, customersNeeded, shuffleCombo } from './ideas'
import { analyse } from './analysis'
import { elapsed, pauseClock } from './clock'
import { normaliseState } from './normalise'
import { checkQuestion } from './questionCheck'
import { buildStatement } from './statement'
import { buildExport, mergeImport, parseImport } from './transfer'
import { interviewErrors } from './validation'

const kinds = (q: string) => checkQuestion(q).map((f) => f.kind)

describe('question wording rules', () => {
  it.each([
    ['Do you like my business idea?', 'opinion'],
    ['Would you use my application?', 'hypothetical'],
    ['Would you pay Rs. 1,000 for this service?', 'hypothetical'],
    ['Don’t you think this process is difficult?', 'leading'],
    ["Wouldn't automation save you time?", 'leading'],
    ['Is ordering slow and are customers unhappy?', 'double'],
    ['How frustrating is it to call grounds?', 'leading'],
  ])('flags %s', (q, kind) => expect(kinds(q)).toContain(kind))

  it('does not flag any question in the bank', () => {
    for (const b of QUESTION_BANK) expect([b.text, kinds(b.text)]).toEqual([b.text, []])
  })
})

describe('session plan', () => {
  it('adds up to 25 minutes and matches each section', () => {
    expect(SLIDES.reduce((a, s) => a + s.minutes, 0)).toBe(SESSION_MINUTES)
    SECTIONS.forEach((s, i) => expect(SLIDES.filter((x) => x.section === i).reduce((a, x) => a + x.minutes, 0)).toBe(s.minutes))
  })
})

describe('problem statement', () => {
  it('avoids doubled words', () => {
    expect(buildStatement({ idea: 'x', customer: 'Small restaurant owners', problem: 'struggle to manage orders.', situation: 'during peak hours', impact: 'Delayed deliveries' }))
      .toBe('We believe that small restaurant owners struggle to manage orders during peak hours, resulting in delayed deliveries.')
    expect(buildStatement({ idea: 'x', customer: 'students', problem: 'long waits', situation: 'buses run late', impact: 'missed labs' }))
      .toBe('We believe that students experience long waits when buses run late, resulting in missed labs.')
  })
  it('waits for every field', () => expect(buildStatement({ idea: '', customer: 'a', problem: '', situation: '', impact: '' })).toBe(''))
})

describe('analysis', () => {
  it('counts the demonstration data', () => {
    const a = analyse(DEMO_INTERVIEWS)
    expect([a.total, a.experiencing, a.dissatisfied]).toEqual([10, 7, 5])
    expect(a.solutions[0]).toMatchObject({ label: 'Phone calls', value: 5 })
    expect(a.spending?.count).toBe(8)
  })
  it('handles no interviews', () => expect(analyse([])).toMatchObject({ total: 0, averageSeverity: null, spending: null }))
  it('groups solutions regardless of case', () => {
    const [x, y] = DEMO_INTERVIEWS
    expect(analyse([{ ...x, solutions: ['Paper', 'paper '] }, { ...y, solutions: ['PAPER'] }]).solutions).toMatchObject([{ value: 2 }])
  })
})

describe('saving and transfer', () => {
  it('survives damaged data', () => {
    expect(normaliseState({ slide: 'x', mock: { questions: 'no', step: 99 }, real: { interviews: [null, 3] } })).toMatchObject({ slide: 0, mock: { step: 4 } })
    expect(normaliseState(null).view).toBe('student')
  })
  it('round-trips and merges without duplicates', () => {
    const s = { ...emptyState(), real: { ...emptyReal(), interviews: DEMO_INTERVIEWS } }
    const file = parseImport(JSON.stringify(buildExport(s)))
    expect(file.realValidation.interviews).toEqual(DEMO_INTERVIEWS)
    expect(mergeImport(s, file).real?.interviews).toHaveLength(10)
  })
  it('rejects other files', () => {
    expect(() => parseImport('{"a":1}')).toThrow(/not exported/)
    expect(() => parseImport('nope')).toThrow(/valid JSON/)
  })
})

describe('forms and clock', () => {
  it('rejects contact details and duplicate identifiers', () => {
    const base = { ...DEMO_INTERVIEWS[0], quotes: 'x' }
    expect(interviewErrors(base, [])).toEqual({})
    expect(interviewErrors({ ...base, participantId: '077 123 4567' }, [])).toHaveProperty('participantId')
    expect(interviewErrors({ ...base, id: 'new' }, [base])).toHaveProperty('participantId')
  })
  it('keeps time across pauses', () => {
    expect(elapsed({ accumulatedMs: 1000, startedAt: 5000 }, 8000)).toBe(4000)
    expect(pauseClock({ accumulatedMs: 1000, startedAt: null })).toEqual({ accumulatedMs: 1000, startedAt: null })
  })
})

describe('idea lab', () => {
  it('builds the example statement', () => {
    expect(buildIdeaStatement({ customer: 'Farmers', problem: 'Language barriers', capability: 'Voice assistant' }))
      .toBe('How might we help farmers access agricultural information in their preferred language using a voice-based assistant?')
    expect(buildIdeaStatement({ customer: 'Bus drivers', problem: 'Lost items', capability: 'QR codes' })).toBe('How might we help bus drivers deal with lost items using QR codes?')
    expect(buildIdeaStatement({ customer: 'Farmers', problem: ' ', capability: 'Automation' })).toBe('')
  })
  it('completes every combination', () => {
    for (const customer in CUSTOMERS) for (const problem in PROBLEMS) for (const capability in CAPABILITIES)
      expect(buildIdeaStatement({ customer, problem, capability })).toMatch(/^How might we help [^{}]+\?$/)
  })
  it('calculates break-even customers', () => {
    expect(customersNeeded({ price: 15000, cost: 7000, fixed: 120000 })).toBe(15)
    expect(customersNeeded({ price: 4000, cost: 800, fixed: 90000 })).toBe(29)
    expect(customersNeeded({ price: 500, cost: 500, fixed: 1000 })).toBeNull()
  })
  it('respects locked columns when shuffling', () => {
    const c = { customer: 'Farmers', problem: 'Language barriers', capability: 'Voice assistant' }
    const next = shuffleCombo(c, ['customer'])
    expect(next.customer).toBe('Farmers')
    expect(next.problem).not.toBe(c.problem)
  })
  it('keeps ideas when importing a file made before the lab existed', () => {
    const old = JSON.parse(JSON.stringify(buildExport(emptyState())))
    delete old.ideaLab
    expect(mergeImport(emptyState(), parseImport(JSON.stringify(old)))).not.toHaveProperty('lab')
  })
})
