import { Check, TriangleAlert } from 'lucide-react'
import { Picker } from '@/components/activities'
import { Field } from '@/components/ui'
import { AI_AREAS } from '@/content/ideaLab'
import { updateLab, useStore } from '@/store/store'
import type { AiNote } from '@/types'
import { ObservationSelect } from './ObservationSelect'

export const AiStep = () => {
  const notes = useStore((s) => s.lab.aiNotes)
  const answered = AI_AREAS.filter((a) => notes[a.id]?.note.trim()).length
  return (
    <div className="space-y-4">
      <p className="max-w-3xl leading-relaxed text-mist-600">New capabilities make some old problems cheaper to solve. Read what each one can do, then test it against a problem you found. You have answered {answered} of {AI_AREAS.length}.</p>
      <Picker
        id="lab-ai"
        label="AI opportunity categories"
        items={AI_AREAS}
        icon={(a) => (notes[a.id]?.note.trim() ? <Check className="size-4 shrink-0" aria-label="Answered" /> : null)}
        render={(a) => {
          const note = notes[a.id] ?? { observationId: '', note: '' }
          const set = (p: Partial<AiNote>) => updateLab((l) => ({ aiNotes: { ...l.aiNotes, [a.id]: { ...note, ...p } } }))
          return (
            <div className="space-y-5">
              <div><h3 className="text-xl font-semibold">{a.name}</h3><p className="mt-1 leading-relaxed">{a.does}</p></div>
              <p className="rounded-lg bg-orange-50 px-4 py-3 leading-relaxed">{a.example}</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><p className="text-sm font-semibold">Possible customers</p><p className="mt-1 text-sm leading-relaxed text-mist-600">{a.customers}</p></div>
                <div><p className="flex items-center gap-1.5 text-sm font-semibold"><TriangleAlert className="size-4 text-orange-700" aria-hidden /> Limitations and risks</p><p className="mt-1 text-sm leading-relaxed text-mist-600">{a.risks}</p></div>
              </div>
              <div className="guess space-y-4 p-4">
                <p className="text-lg font-semibold leading-snug">{a.ask}</p>
                <ObservationSelect label="Which of your problems could this help?" value={note.observationId} onChange={(observationId) => set({ observationId })} />
                <Field label="How could you apply it?" rows={3} value={note.note} onChange={(v) => set({ note: v })} hint="If it does not fit any of your problems, write why. That is useful too." />
              </div>
            </div>
          )
        }}
      />
    </div>
  )
}
