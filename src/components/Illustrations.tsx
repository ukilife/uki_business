const Bulb = ({ x, solid }: { x: number; solid?: boolean }) => (
  <g transform={`translate(${x} 0)`} fill="none" stroke={solid ? 'var(--color-orange-500)' : 'currentColor'} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M50 12c-23 0-40 17-40 39 0 15 8 24 15 33 4 6 5 11 5 17h40c0-6 1-11 5-17 7-9 15-18 15-33 0-22-17-39-40-39Z"
      strokeDasharray={solid ? undefined : '9 11'}
      fill={solid ? 'var(--color-orange-500)' : 'none'}
    />
    <path d="M34 116h32M40 130h20" strokeDasharray={solid ? undefined : '9 9'} />
    {solid && <path d="m33 53 12 12 23-25" stroke="var(--color-navy-900)" strokeWidth="7" />}
  </g>
)

/** A dashed idea passes through customer conversations and comes out solid. */
export const IdeaToEvidence = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 420 150" className={className} role="img" aria-label="A dashed light bulb, three customer speech bubbles, then a solid light bulb with a tick">
    <Bulb x={0} />
    <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
      <path d="M140 22h62a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-42l-13 12V60h-7a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8Z" />
      <path d="M216 74h62a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-7v12l-13-12h-42a8 8 0 0 1-8-8V82a8 8 0 0 1 8-8Z" />
      <path d="M232 10h42a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-24l-11 10V46h-7a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8Z" />
      <path d="M148 36h46M148 47h28M224 88h46M224 99h32M240 24h26M240 34h18" strokeWidth="3" strokeLinecap="round" />
    </g>
    <Bulb x={318} solid />
  </svg>
)
