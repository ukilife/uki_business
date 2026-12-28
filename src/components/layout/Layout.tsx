import { useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, TriangleAlert, X } from 'lucide-react'
import logo from '@/assets/uki-logo.png'
import type { ViewMode } from '@/types'
import { cx } from '@/lib/utils'
import { setState, useSaveFailed, useStore } from '@/store/store'

const NAV = [
  { to: '/', label: 'Overview' },
  { to: '/presentation', label: 'Presentation' },
  { to: '/playground', label: 'Mock interview' },
  { to: '/validation', label: 'Real validation' },
  { to: '/report', label: 'Report' },
]

const ViewSwitch = () => {
  const view = useStore((s) => s.view)
  return (
    <div role="group" aria-label="View" className="flex rounded-lg bg-mist-100 p-1">
      {(['student', 'instructor'] as ViewMode[]).map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={view === v}
          onClick={() => setState({ view: v })}
          className={cx('min-h-9 rounded-md px-3 text-sm capitalize transition-colors', view === v ? 'bg-white font-medium shadow-sm' : 'text-mist-600 hover:text-navy-900')}
        >
          {v}
        </button>
      ))}
    </div>
  )
}

export const Layout = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const saveFailed = useSaveFailed()
  const links = NAV.map((n) => (
    <NavLink
      key={n.to}
      to={n.to}
      end={n.to === '/'}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        cx('flex min-h-11 items-center whitespace-nowrap border-l-4 px-3 text-sm font-medium lg:border-b-4 lg:border-l-0 lg:border-t-4 lg:border-t-transparent', isActive ? 'border-orange-500' : 'border-transparent text-mist-600 hover:text-navy-900')
      }
    >
      {n.label}
    </NavLink>
  ))
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-30 border-b border-mist-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <NavLink to="/" aria-label="Uki Technology School, session overview" className="shrink-0">
            <img src={logo} alt="Uki, a technology school by Yarl IT Hub" className="h-11 w-auto" />
          </NavLink>
          <nav aria-label="Main" className="ml-auto hidden h-full items-stretch lg:flex">{links}</nav>
          <div className="ml-auto lg:ml-2"><ViewSwitch /></div>
          <button type="button" className="btn-icon lg:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && <nav aria-label="Main" className="border-t border-mist-200 px-4 py-2 lg:hidden">{links}</nav>}
      </header>
      {saveFailed && (
        <p role="alert" className="flex items-center justify-center gap-2 bg-bad-600 px-4 py-2 text-center text-sm text-white">
          <TriangleAlert className="size-4 shrink-0" /> This browser is not saving your work. Download your report before closing the page.
        </p>
      )}
      <main id="main" tabIndex={-1} className={cx('mx-auto w-full max-w-7xl flex-1 px-4 outline-none sm:px-6', pathname === '/presentation' ? 'py-4' : 'py-8 sm:py-12')}>
        {children}
      </main>
      <footer className="border-t border-mist-200 bg-white">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-mist-600 sm:px-6">
          Uki Technology School, by Yarl IT Hub. Everything you type stays in this browser.
        </p>
      </footer>
    </div>
  )
}
