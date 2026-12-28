import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { DataControls } from '@/components/DataControls'
import { IdeaToEvidence } from '@/components/Illustrations'
import { SESSIONS } from '@/content/sessions'
import { useStore } from '@/store/store'

export const Home = () => {
  const instructor = useStore((s) => s.view === 'instructor')
  return (
    <div className="space-y-14">
      <section className="grid items-center gap-8 rounded-2xl bg-navy-900 p-6 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:p-14">
        <div>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Uki Common Business Sessions</h1>
          <p className="mt-4 max-w-xl text-lg text-navy-200 sm:text-xl">Find a problem worth solving, check it with real customers, then plan the business around it.</p>
          <Link to={SESSIONS[0].to} className="btn btn-primary mt-8 min-h-12 px-6 text-base">Start with the idea lab <ArrowRight className="size-5" /></Link>
        </div>
        <IdeaToEvidence className="w-full text-navy-200" />
      </section>

      <section aria-labelledby="sessions-title">
        <h2 id="sessions-title" className="text-2xl font-semibold tracking-tight">Sessions</h2>
        <p className="mt-1 text-mist-600">{instructor ? 'Teach them in this order, or open the one your class needs today.' : 'Follow them in order, or open the one your class is working on.'}</p>
        <div className="mt-5 space-y-5">
          {SESSIONS.map((s) => (
            <article key={s.to} aria-label={s.label} className="panel grid gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
              <div className="flex flex-col items-start">
                <p className="font-medium text-orange-700">{s.label}</p>
                <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-mist-600">{s.text}</p>
                <Link to={s.to} className="btn btn-dark mt-6">{s.action} <ArrowRight className="size-4" /></Link>
              </div>
              <ul className="divide-y divide-mist-200 border-y border-mist-200">
                {s.pages.filter((p) => p.to !== s.to).map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="group flex min-h-14 items-center justify-between gap-4 py-2.5 hover:bg-navy-50">
                      <span><span className="block font-semibold">{p.label}</span><span className="block text-sm text-mist-600">{p.text}</span></span>
                      <ArrowRight className="size-5 shrink-0 text-orange-700 transition-transform group-hover:-translate-x-1" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <DataControls />
    </div>
  )
}
