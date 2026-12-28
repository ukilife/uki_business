import { useId } from 'react'
import { useStore } from '@/store/store'

/** Links an answer to one of the student's own recorded problems. */
export const ObservationSelect = ({ label, value, onChange }: { label: string; value: string; onChange: (id: string) => void }) => {
  const observations = useStore((s) => s.lab.observations)
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label} <span className="font-normal text-mist-500">(optional)</span></label>
      <select id={id} className="input" value={observations.some((o) => o.id === value) ? value : ''} disabled={!observations.length} onChange={(e) => onChange(e.target.value)}>
        <option value="">{observations.length ? 'Not linked to a problem' : 'Record a problem in activity 2 first'}</option>
        {observations.map((o) => <option key={o.id} value={o.id}>{o.environment}: {o.problem.slice(0, 80)}</option>)}
      </select>
    </div>
  )
}
