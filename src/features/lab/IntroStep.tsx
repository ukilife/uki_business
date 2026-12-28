import { ArrowRight } from 'lucide-react'
import { Picker } from '@/components/activities'
import { Disclosure } from '@/components/ui'
import { JOURNEY, VALUE_SOURCES } from '@/content/ideaLab'
import type { LabStep } from './steps'

export const IntroStep = ({ goTo, onValidate }: { goTo: (s: LabStep) => void; onValidate: () => void }) => (
  <div className="space-y-10">
    <section aria-labelledby="journey-title">
      <h3 id="journey-title" className="mb-4 text-lg font-semibold">From noticing to building</h3>
      <Picker
        id="lab-journey"
        label="The entrepreneurial journey"
        layout="top"
        items={JOURNEY}
        render={(j) => (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-lg leading-relaxed">{j.text}</p>
            <button type="button" className="btn btn-outline" onClick={() => (j.step === 'validation' ? onValidate() : goTo(j.step as LabStep))}>
              {j.step === 'validation' ? 'Open real validation' : 'Go to this activity'} <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      />
    </section>
    <section aria-labelledby="value-title">
      <h3 id="value-title" className="max-w-3xl text-2xl font-semibold leading-snug sm:text-3xl">If AI makes it easier for everyone to build software, what makes your business valuable?</h3>
      <p className="mt-2 text-mist-600">Think of your own answer first. Then open these.</p>
      <div className="mt-5 grid items-start gap-3 md:grid-cols-2">
        {VALUE_SOURCES.map((v) => <Disclosure key={v.title} title={v.title}><p className="leading-relaxed text-mist-600">{v.text}</p></Disclosure>)}
      </div>
    </section>
  </div>
)
