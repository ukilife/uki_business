import type { ReactNode } from 'react'
import { NumberField, SelectField } from '@/components/ui'
import { CURRENCIES } from '@/content/bmc'
import { breakEven, formatMoney, monthlyRevenue, operatingCosts } from '@/lib/bmc'
import { cx } from '@/lib/utils'
import { updateBmc, useStore } from '@/store/store'
import type { BmcMoney } from '@/types'

type NumKey = { [K in keyof BmcMoney]: BmcMoney[K] extends number ? K : never }[keyof BmcMoney]
type FlagKey = Exclude<keyof BmcMoney, NumKey>

const useMoney = () => {
  const money = useStore((s) => s.bmc.money)
  const currency = useStore((s) => s.bmc.currency)
  const set = (p: Partial<BmcMoney>) => updateBmc((b) => ({ money: { ...b.money, ...p } }))
  const num = (key: NumKey, label: string, hint?: string) => <NumberField key={key} label={label} hint={hint} value={money[key]} onChange={(v) => set({ [key]: v })} />
  return { money, currency, set, num, show: (n: number) => formatMoney(n, currency) }
}

const CurrencySelect = () => {
  const currency = useStore((s) => s.bmc.currency)
  return <SelectField className="w-32" label="Currency" value={currency} options={CURRENCIES} onChange={(v) => updateBmc(() => ({ currency: v }))} />
}

const Result = ({ rows }: { rows: [label: string, value: string, strong?: boolean][] }) => (
  <dl aria-live="polite" className="divide-y divide-mist-200 border-y border-mist-200">
    {rows.map(([label, value, strong]) => <div key={label} className={cx('flex flex-wrap justify-between gap-x-4 py-2.5', strong && 'text-lg font-semibold')}><dt>{label}</dt><dd className="tabular-nums [overflow-wrap:anywhere]">{value}</dd></div>)}
  </dl>
)

export const RevenueCalculator = () => {
  const { money, set, num, show } = useMoney()
  const r = monthlyRevenue(money)
  const row = (flag: FlagKey, title: string, text: string, amount: number, fields: ReactNode) => (
    <div className={cx('rounded-lg border-2 p-4', money[flag] ? 'border-orange-500 bg-white' : 'border-mist-200 bg-mist-50')}>
      <label className="flex cursor-pointer items-start gap-3">
        <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-navy-900" checked={money[flag]} onChange={(e) => set({ [flag]: e.target.checked })} />
        <span className="flex-1"><span className="font-semibold">{title}</span><span className="block text-sm text-mist-600">{text}</span></span>
        {money[flag] && <span className="font-semibold tabular-nums">{show(amount)}</span>}
      </label>
      {money[flag] && <div className="mt-4 grid items-end gap-4 sm:grid-cols-3">{fields}</div>}
    </div>
  )
  return (
    <section aria-labelledby="rev-calc" className="panel space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl"><h3 id="rev-calc" className="text-lg font-semibold">Revenue calculator</h3><p className="mt-1 text-sm leading-relaxed text-mist-600">Switch on only the income your business would have. Put each payment in one row, so no money is counted twice.</p></div>
        <CurrencySelect />
      </div>
      {row('useSales', 'Sales to customers', 'Products or services you sell yourself.', r.sales, <>{num('customers', 'Paying customers')}{num('price', 'Price per purchase')}{num('frequency', 'Purchases per customer each month', 'Once every two months is 0.5')}</>)}
      {row('useSubscriptions', 'Subscriptions', 'A regular fee for continued access.', r.subscriptions, <>{num('subscribers', 'Paying subscribers')}{num('fee', 'Monthly fee', 'Divide a yearly fee by 12')}</>)}
      {row('useCommission', 'Commission', 'Your share of payments between other people. The full payment is not your revenue.', r.commission, <>{num('transactions', 'Transactions each month')}{num('averageSale', 'Average transaction value')}{num('commission', 'Commission (%)')}</>)}
      {row('useOther', 'Other income', 'Advertising, rental, setup fees or anything not counted above.', r.other, num('otherIncome', 'Other income each month'))}
      <Result rows={[['Projected monthly revenue', show(r.total), true]]} />
      <p className="text-sm text-mist-600">This is a projection from your own guesses, not confirmed income. Changing the currency changes only the label and does not convert amounts.</p>
    </section>
  )
}

export const CostCalculator = () => {
  const { money, set, num, show } = useMoney()
  const resources = useStore((s) => s.bmc.resources).reduce((a, r) => a + (r.status === 'Need to acquire' ? r.cost : 0), 0)
  const revenue = monthlyRevenue(money).total
  const c = operatingCosts(money)
  const b = breakEven(money)
  return (
    <>
      <section aria-labelledby="cost-calc" className="panel space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl"><h3 id="cost-calc" className="text-lg font-semibold">Cost calculator</h3><p className="mt-1 text-sm leading-relaxed text-mist-600">Enter each cost once. Annual expenses are spread over 12 months. Startup expenses are shown separately because you pay them once.</p></div>
          <CurrencySelect />
        </div>
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {num('fixed', 'Monthly fixed expenses', 'Salaries, rent, hosting, software')}
          {num('variable', 'Variable cost per transaction', 'Payment fee, packaging, AI usage')}
          <div>{num('volume', 'Expected transactions each month')}{money.useCommission && money.transactions > 0 && money.transactions !== money.volume && <button type="button" className="btn btn-ghost -ml-3 mt-1" onClick={() => set({ volume: money.transactions })}>Use {money.transactions.toLocaleString('en-US')} from revenue</button>}</div>
          {num('annual', 'Annual expenses', 'Insurance, licences, yearly fees')}
          {num('startup', 'One-time startup expenses', resources ? `Resources you still need add up to ${show(resources)}` : 'Development, equipment, registration')}
        </div>
        <Result rows={[
          ['Total monthly operating costs', show(c.monthly)],
          ['Total annual operating costs', show(c.yearly)],
          ['Estimated startup expenses (paid once)', show(money.startup)],
          ['Estimated monthly revenue', revenue ? show(revenue) : 'Complete the revenue calculator'],
          [c.profit < 0 ? 'Estimated monthly operating loss' : 'Estimated monthly operating profit', revenue || c.monthly ? show(Math.abs(c.profit)) : 'Not calculated yet', true],
        ]} />
        {c.paybackMonths !== null && <p className="text-sm">At this rate, profit would cover the startup expenses in about {c.paybackMonths.toLocaleString('en-US')} {c.paybackMonths === 1 ? 'month' : 'months'}.</p>}
        <p className="text-sm text-mist-600">Simplified learning estimates. Tax, loan payments and late-paying customers are not included.</p>
      </section>
      <section aria-labelledby="break-calc" className="panel space-y-4 p-4 sm:p-6">
        <div className="max-w-2xl"><h3 id="break-calc" className="text-lg font-semibold">Break-even calculator</h3><p className="mt-1 text-sm leading-relaxed text-mist-600">For a business with one main price. How many units must you sell each month to cover your fixed costs? For a commission business, enter your commission per transaction as the price.</p></div>
        <div className="max-w-xs">{num('unitPrice', 'Income from one unit')}</div>
        {money.unitPrice > 0 && (
          <>
            <Result rows={[
              ['Monthly fixed costs, with a share of annual expenses', show(c.fixed)],
              ['Income from one unit minus its variable cost', show(b.contribution)],
              ...(b.units !== null && c.fixed > 0 ? [['Break-even units each month', b.units.toLocaleString('en-US'), true] as [string, string, boolean]] : []),
            ]} />
            {b.units === null && <p role="status" className="rounded-lg bg-bad-50 px-4 py-3 text-sm leading-relaxed text-bad-600">{b.contribution === 0 ? 'Each unit earns exactly what it costs, so nothing is left to pay fixed costs.' : 'Each unit costs more than it earns, so every sale increases the loss.'} There is no break-even point. Raise the price or lower the variable cost.</p>}
            {b.units !== null && c.fixed === 0 && <p role="status" className="text-sm text-mist-600">Enter your fixed or annual expenses to calculate the break-even point.</p>}
          </>
        )}
      </section>
    </>
  )
}
