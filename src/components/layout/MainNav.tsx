import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { SESSIONS, type Session } from '@/content/sessions'
import { cx } from '@/lib/utils'

const TOP = 'flex h-full items-center gap-1.5 whitespace-nowrap border-y-4 border-t-transparent px-4 text-sm font-medium'
const tone = (active: boolean) => (active ? 'border-b-orange-500' : 'border-b-transparent text-mist-600 hover:text-navy-900')

const NavMenu = ({ session }: { session: Session }) => {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const box = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <div ref={box} className="relative h-full" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <button ref={trigger} type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={cx(TOP, tone(session.pages.some((p) => p.to === pathname)))}>
        {session.label} <ChevronDown className={cx('size-4 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <ul className="absolute right-0 top-full w-72 rounded-b-xl border border-mist-200 bg-white p-2 shadow-lg">
          {session.pages.map((p) => (
            <li key={p.to}>
              <NavLink to={p.to} onClick={() => setOpen(false)} className={({ isActive }) => cx('block rounded-lg px-3 py-2.5', isActive ? 'bg-orange-50' : 'hover:bg-mist-100')}>
                <span className="block text-sm font-semibold">{p.label}</span>
                <span className="block text-sm text-mist-600">{p.text}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export const DesktopNav = () => (
  <nav aria-label="Main" className="ml-auto hidden h-full items-stretch md:flex">
    {SESSIONS.map((s) => (s.menu ? <NavMenu key={s.to} session={s} /> : <NavLink key={s.to} to={s.to} className={({ isActive }) => cx(TOP, tone(isActive))}>{s.label}</NavLink>))}
  </nav>
)

/** On small screens every page is listed, with a session's pages indented under it. */
export const MobileNav = ({ onNavigate }: { onNavigate: () => void }) => {
  const link = (to: string, label: string, sub = false) => (
    <NavLink key={to} to={to} onClick={onNavigate} className={({ isActive }) => cx('flex min-h-11 items-center border-l-4 text-sm font-medium', sub ? 'pl-7' : 'pl-3', isActive ? 'border-orange-500' : 'border-transparent text-mist-600')}>{label}</NavLink>
  )
  return (
    <nav aria-label="Main" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-mist-200 px-4 py-2 md:hidden">
      {SESSIONS.map((s) => s.menu
        ? <div key={s.to} role="group" aria-label={s.label}><p className="flex min-h-11 items-center pl-4 text-sm font-semibold">{s.label}</p>{s.pages.map((p) => link(p.to, p.label, true))}</div>
        : link(s.to, s.label))}
    </nav>
  )
}
