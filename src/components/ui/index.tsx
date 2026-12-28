import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronDown, FlaskConical, LayoutDashboard, Lightbulb, MessagesSquare, Plus, ShieldCheck, X } from 'lucide-react'
import type { DataKind } from '@/types'
import { cx } from '@/lib/utils'

// ---------- Data origin badge ----------

const KIND = {
  demo: { label: 'Demonstration data', icon: FlaskConical, style: 'border-dashed border-mist-400 bg-mist-100 text-mist-600' },
  idea: { label: 'Brainstorming, not validated', icon: Lightbulb, style: 'border-dashed border-navy-500 bg-navy-50 text-navy-800' },
  model: { label: 'Draft model with assumptions', icon: LayoutDashboard, style: 'border-dashed border-navy-500 bg-navy-50 text-navy-800' },
  mock: { label: 'Mock practice', icon: MessagesSquare, style: 'border-dashed border-orange-600 bg-orange-50 text-orange-700' },
  real: { label: 'Real customer evidence', icon: ShieldCheck, style: 'border-solid border-navy-900 bg-navy-900 text-white' },
} as const

export const KindBadge = ({ kind }: { kind: DataKind }) => {
  const { label, icon: Icon, style } = KIND[kind]
  return (
    <span className={cx('inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium', style)}>
      <Icon className="size-3.5" aria-hidden /> {label}
    </span>
  )
}

// ---------- Form fields ----------

interface FieldProps {
  label: string
  value: string
  onChange: (v: string) => void
  hint?: string
  error?: string
  required?: boolean
  placeholder?: string
  rows?: number
  type?: string
  max?: string
  className?: string
  inputMode?: 'numeric'
}

export const Field = ({ label, value, onChange, hint, error, required, rows, className, ...rest }: FieldProps) => {
  const id = useId()
  const shared = {
    id,
    value,
    className: 'input',
    'aria-invalid': Boolean(error),
    'aria-describedby': hint || error ? `${id}-help` : undefined,
    'aria-required': required,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    ...rest,
  }
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required ? <span className="text-bad-600"> *</span> : <span className="font-normal text-mist-500"> (optional)</span>}
      </label>
      {rows ? <textarea rows={rows} {...shared} /> : <input {...shared} />}
      {(error || hint) && (
        <p id={`${id}-help`} className={cx('mt-1.5 text-xs leading-relaxed', error ? 'font-medium text-bad-600' : 'text-mist-500')}>
          {error || hint}
        </p>
      )}
    </div>
  )
}

export const SelectField = ({ label, value, options, onChange, className }: { label: string; value: string; options: (string | { value: string; label: string })[]; onChange: (v: string) => void; className?: string }) => {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
      </select>
    </div>
  )
}

/** Number that is never negative. Shows an empty box for zero, and allows typing "0.5". */
export const NumberField = ({ label, value, onChange, hint }: { label: string; value: number; onChange: (v: number) => void; hint?: string }) => {
  const id = useId()
  const [text, setText] = useState(value ? String(value) : '')
  const shown = (Number(text) || 0) === value ? text : value ? String(value) : ''
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        id={id}
        inputMode="decimal"
        className="input"
        aria-describedby={hint ? `${id}-help` : undefined}
        value={shown}
        onChange={(e) => {
          const next = e.target.value.replace(/,/g, '')
          if (!/^\d{0,12}(\.\d{0,4})?$/.test(next)) return
          setText(next)
          onChange(Number(next) || 0)
        }}
      />
      {hint && <p id={`${id}-help`} className="mt-1.5 text-xs leading-relaxed text-mist-500">{hint}</p>}
    </div>
  )
}

interface ChipsProps<T extends string | number> {
  label: string
  options: { value: T; label: string }[]
  value: T | '' | null
  onChange: (v: T) => void
  error?: string
  required?: boolean
  hint?: string
}

/** Single choice shown as buttons. */
export const Chips = <T extends string | number>({ label, options, value, onChange, error, required, hint }: ChipsProps<T>) => {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-1.5 text-sm font-medium">
        {label}
        {required && <span className="text-bad-600"> *</span>}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cx(
              'min-h-10 rounded-lg border px-3 py-1.5 text-sm transition-colors',
              value === o.value ? 'border-navy-900 bg-navy-900 text-white' : 'border-mist-300 bg-white hover:border-navy-500',
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
      {(error || hint) && <p className={cx('mt-1.5 text-xs', error ? 'font-medium text-bad-600' : 'text-mist-500')}>{error || hint}</p>}
    </div>
  )
}

/** Editable list of short texts. */
export const ListEditor = ({
  label, items, onChange, placeholder, hint, error, required, addLabel = 'Add another',
}: {
  label: string
  items: string[]
  onChange: (v: string[]) => void
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  addLabel?: string
}) => {
  const rows = items.length ? items : ['']
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">
        {label}
        {required && <span className="text-bad-600"> *</span>}
      </legend>
      <div className="space-y-2">
        {rows.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              className="input"
              aria-label={`${label} ${i + 1}`}
              aria-invalid={Boolean(error) && i === 0}
              value={item}
              placeholder={placeholder}
              onChange={(e) => onChange(rows.map((r, n) => (n === i ? e.target.value : r)))}
            />
            {rows.length > 1 && (
              <button type="button" className="btn-icon" aria-label={`Remove ${label} ${i + 1}`} onClick={() => onChange(rows.filter((_, n) => n !== i))}>
                <X className="size-4" />
              </button>
            )}
          </div>
        ))}
      </div>
      {(error || hint) && <p className={cx('mt-1.5 text-xs', error ? 'font-medium text-bad-600' : 'text-mist-500')}>{error || hint}</p>}
      <button type="button" className="btn btn-ghost -ml-3 mt-1" onClick={() => onChange([...rows, ''])}>
        <Plus className="size-4" /> {addLabel}
      </button>
    </fieldset>
  )
}

// ---------- Disclosure ----------

export const Disclosure = ({
  title, children, open, onToggle, defaultOpen = false, className,
}: {
  title: ReactNode
  children: ReactNode
  open?: boolean
  onToggle?: (open: boolean) => void
  defaultOpen?: boolean
  className?: string
}) => {
  const [own, setOwn] = useState(defaultOpen)
  const isOpen = open ?? own
  const id = useId()
  return (
    <div className={cx('panel overflow-hidden', className)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        className="flex min-h-12 w-full items-center gap-3 px-4 py-3 text-left font-medium hover:bg-mist-50"
        onClick={() => (onToggle ? onToggle(!isOpen) : setOwn(!isOpen))}
      >
        <span className="flex-1">{title}</span>
        <ChevronDown className={cx('size-4 shrink-0 transition-transform', isOpen && 'rotate-180')} aria-hidden />
      </button>
      {isOpen && <div id={id} className="border-t border-mist-200 px-4 py-4">{children}</div>}
    </div>
  )
}

// ---------- Feedback and notes ----------

export const Feedback = ({ tone, children }: { tone: 'good' | 'bad' | 'info'; children: ReactNode }) => (
  <div
    role="status"
    className={cx(
      'animate-rise flex gap-3 rounded-lg px-4 py-3 text-sm leading-relaxed',
      tone === 'good' && 'bg-good-50 text-good-600',
      tone === 'bad' && 'bg-bad-50 text-bad-600',
      tone === 'info' && 'bg-navy-50 text-navy-800',
    )}
  >
    {tone === 'good' && <Check className="mt-0.5 size-4 shrink-0" aria-hidden />}
    {tone === 'bad' && <X className="mt-0.5 size-4 shrink-0" aria-hidden />}
    <div>{children}</div>
  </div>
)

export const Empty = ({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) => (
  <div className="guess px-6 py-10 text-center">
    <p className="font-semibold">{title}</p>
    <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-mist-600">{children}</p>
    {action && <div className="mt-5 flex flex-wrap justify-center gap-3">{action}</div>}
  </div>
)

export const PageHeader = ({ title, children, kind }: { title: string; children: ReactNode; kind?: DataKind }) => (
  <header className="mb-8 max-w-3xl">
    {kind && <KindBadge kind={kind} />}
    <h1 className={cx('text-3xl font-semibold tracking-tight sm:text-4xl', kind && 'mt-3')}>{title}</h1>
    <p className="mt-3 leading-relaxed text-mist-600">{children}</p>
  </header>
)

// ---------- Dialogs ----------

export const Dialog = ({ title, children, onClose, actions, wide }: { title: string; children: ReactNode; onClose: () => void; actions: ReactNode; wide?: boolean }) => {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className={cx('m-auto', wide ? 'w-[min(52rem,calc(100vw-2rem))]' : 'w-[min(32rem,calc(100vw-2rem))]', 'rounded-xl bg-white p-6 text-navy-900 shadow-2xl backdrop:bg-navy-950/60')}
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 text-sm leading-relaxed text-mist-600">{children}</div>
      <div className="mt-6 flex flex-wrap justify-end gap-3">{actions}</div>
    </dialog>
  )
}

/** Button that asks before doing something that cannot be undone. */
export const ConfirmButton = ({
  children, title, message, confirmLabel, onConfirm, className = 'btn btn-outline', disabled, ariaLabel,
}: {
  children: ReactNode
  title: string
  message: ReactNode
  confirmLabel: string
  onConfirm: () => void
  className?: string
  disabled?: boolean
  ariaLabel?: string
}) => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={className} disabled={disabled} aria-label={ariaLabel} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && (
        <Dialog
          title={title}
          onClose={() => setOpen(false)}
          actions={
            <>
              <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>Cancel</button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  setOpen(false)
                  onConfirm()
                }}
              >
                {confirmLabel}
              </button>
            </>
          }
        >
          {message}
        </Dialog>
      )}
    </>
  )
}

export const ErrorSummary = ({ errors }: { errors: string[] }) =>
  errors.length ? (
    <div role="alert" className="rounded-lg border border-bad-600 bg-bad-50 px-4 py-3 text-sm text-bad-600">
      <p className="font-semibold">Please complete the following before continuing:</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {errors.map((e) => <li key={e}>{e}</li>)}
      </ul>
    </div>
  ) : null
