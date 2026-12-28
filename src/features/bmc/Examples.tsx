import { Picker } from '@/components/activities'
import { KindBadge } from '@/components/ui'
import { BMC_EXAMPLES } from '@/content/bmcExamples'
import { BlockTitle, CanvasGrid, Credit, PartLegend } from './CanvasGrid'

export const Examples = () => (
  <div className="space-y-5">
    <p className="max-w-3xl leading-relaxed text-mist-600">Six invented businesses, including two that need almost no technology. Every note is a hypothetical assumption. None of them is a validated business.</p>
    <Picker
      id="bmc-example"
      label="Example canvases"
      layout="top"
      items={BMC_EXAMPLES}
      render={(x) => (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-semibold">{x.name}</h3><KindBadge kind="demo" /><span className="text-sm text-mist-600">{x.type}</span></div>
          <p className="max-w-3xl border-l-4 border-orange-500 pl-4 leading-relaxed">{x.lesson}</p>
          <CanvasGrid className="text-sm" render={(b) => <><h4><BlockTitle block={b} /></h4><ul className="space-y-1.5">{x.blocks[b.id].map((t) => <li key={t} className="rounded bg-white px-2 py-1.5 leading-snug shadow-sm">{t}</li>)}</ul></>} />
          <PartLegend />
          <Credit />
        </div>
      )}
    />
  </div>
)
