import { useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, TriangleAlert, X } from 'lucide-react'
import logo from '@/assets/uki-logo.png'
import type { ViewMode } from '@/types'
import { cx } from '@/lib/utils'
import { setState, useSaveFailed, useStore } from '@/store/store'
import { DesktopNav, MobileNav } from './MainNav'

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
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-30 border-b border-mist-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <NavLink to="/" aria-label="Uki Common Business Sessions, home" className="shrink-0">
            <img src={logo} alt="Uki, a technology school by Yarl IT Hub" className="h-11 w-auto" />
          </NavLink>
          <DesktopNav />
          <div className="ml-auto md:ml-2"><ViewSwitch /></div>
          <button type="button" className="btn-icon md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && <MobileNav onNavigate={() => setOpen(false)} />}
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
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 py-4 text-sm text-mist-600 sm:px-6">
          <p>© {new Date().getFullYear()} Uki Technology School, by Yarl IT Hub. Everything you type stays in this browser.</p>
          <a href="https://www.uki.life" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center font-medium text-navy-900 underline decoration-mist-300 underline-offset-4 hover:decoration-navy-900">www.uki.life</a>
        </div>
      </footer>
    </div>
  )
}
