import { Picker } from '@/components/activities'
import { Field } from '@/components/ui'
import { MINDSET_PROMPTS, MINDSET_QUESTIONS, MINDSET_SCENARIOS, type Mindset } from '@/content/ideaLab'
import { cx } from '@/lib/utils'
import { updateLab, useActivity, useStore } from '@/store/store'

const NAMES: Record<Mindset, string> = { developer: 'Developer mindset', entrepreneur: 'Entrepreneurial mindset' }

export const MindsetStep = () => {
  const [mindset, setMindset] = useActivity<Mindset>('lab-mindset', 'developer')
  const answers = useStore((s) => s.lab.mindset)
  return (
    <div className="space-y-10">
      <section aria-label="Compare two mindsets" className="space-y-4">
        <p className="max-w-3xl leading-relaxed text-mist-600">Both mindsets are useful. The difference is which question comes first. Switch between them to see how the same situation unfolds.</p>
        <div role="group" aria-label="Mindset" className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(NAMES) as Mindset[]).map((m) => (
            <button key={m} type="button" aria-pressed={mindset === m} onClick={() => setMindset(m)} className={cx('rounded-xl border-2 p-5 text-left transition-colors', mindset === m ? 'border-navy-900 bg-navy-900 text-white' : 'border-mist-300 bg-white hover:border-navy-500')}>
              <span className="text-lg font-semibold">{NAMES[m]}</span>
              <span className={cx('mt-3 block space-y-1.5 text-sm', mindset === m ? 'text-navy-100' : 'text-mist-600')}>
                {MINDSET_QUESTIONS[m].map((q) => <span key={q} className="block">{q}</span>)}
              </span>
            </button>
          ))}
        </div>
        <Picker
          id="lab-scenario"
          label="Situations"
          layout="top"
          items={MINDSET_SCENARIOS}
          render={(s) => (
            <div className="space-y-4">
              <p className="text-xl font-semibold leading-snug">{s.scene}</p>
              <div key={mindset} className="animate-rise grid gap-4 sm:grid-cols-2">
                <div><p className="text-sm text-mist-600">First move, {NAMES[mindset].toLowerCase()}</p><p className="mt-1 leading-relaxed">{s[mindset][0]}</p></div>
                <div><p className="text-sm text-mist-600">What happens</p><p className="mt-1 leading-relaxed">{s[mindset][1]}</p></div>
              </div>
            </div>
          )}
        />
      </section>
      <section aria-labelledby="you-title">
        <h3 id="you-title" className="text-lg font-semibold">Start from what you have</h3>
        <p className="mt-1 text-sm text-mist-600">Your answers are saved in this browser as you type.</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {MINDSET_PROMPTS.map((p) => (
            <Field key={p.key} label={p.label} hint={p.hint} rows={3} value={answers[p.key]} onChange={(v) => updateLab((l) => ({ mindset: { ...l.mindset, [p.key]: v } }))} />
          ))}
        </div>
      </section>
    </div>
  )
}
