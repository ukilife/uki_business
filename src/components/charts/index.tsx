import type { ReactNode } from 'react'
import type { Bucket } from '@/lib/analysis'
import { cx } from '@/lib/utils'

export const Stat = ({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) => (
  <div className="panel p-4">
    <p className="text-xs leading-snug text-mist-600 sm:text-sm">{label}</p>
    <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
    {sub && <p className="mt-1 text-xs text-mist-500">{sub}</p>}
  </div>
)

/** Horizontal bars, labelled with counts. Hover or focus a bar to see which interviews it came from. */
export const BarList = ({ title, data, empty = 'Nothing recorded yet.', note }: { title: string; data: Bucket[]; empty?: string; note?: string }) => {
  const max = Math.max(1, ...data.map((d) => d.value))
  const any = data.some((d) => d.value > 0)
  return (
    <figure className="panel p-4">
      <figcaption className="text-sm font-semibold">{title}</figcaption>
      {any ? (
        <ul className="mt-3 space-y-1">
          {data.map((d) => (
            <li
              key={d.label}
              tabIndex={0}
              aria-label={`${d.label}: ${d.value}${d.who.length ? `, from ${d.who.join(', ')}` : ''}`}
              className="group relative grid grid-cols-[minmax(6rem,38%)_1fr_1.5rem] items-center gap-2 rounded py-1 text-xs hover:bg-mist-50 sm:text-sm"
            >
              <span className="leading-tight text-mist-600">{d.label}</span>
              <span className="h-4 border-l border-mist-300">
                <span
                  className={cx('block h-full rounded-r bg-navy-500 transition-[width] duration-500 group-hover:bg-orange-600')}
                  style={{ width: `${(d.value / max) * 100}%` }}
                />
              </span>
              <span className="text-right font-medium tabular-nums">{d.value}</span>
              {d.who.length > 0 && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-7 right-0 z-10 hidden max-w-full truncate rounded bg-navy-900 px-2 py-1 text-xs text-white group-hover:block group-focus:block"
                >
                  {d.who.join(', ')}
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-mist-500">{empty}</p>
      )}
      {note && <p className="mt-3 text-xs leading-relaxed text-mist-500">{note}</p>}
    </figure>
  )
}

/** One square per person: honest about how small the sample is. */
export const PeopleGrid = ({ total, filled, label }: { total: number; filled: number; label: string }) => (
  <div role="img" aria-label={`${filled} of ${total} ${label}`} className="flex flex-wrap gap-1 sm:gap-1.5">
    {Array.from({ length: total }, (_, i) => (
      <span key={i} className={cx('size-5 rounded sm:size-6', i < filled ? 'bg-orange-500' : 'border-2 border-dashed border-mist-300')} />
    ))}
  </div>
)
