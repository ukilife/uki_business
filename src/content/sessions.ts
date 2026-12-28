export interface Session {
  /** Short name used in the navigation. */
  label: string
  title: string
  text: string
  to: string
  action: string
  /** Pages of this session. With `menu`, they also appear under it in the navigation. */
  pages: { to: string; label: string; text: string }[]
  menu?: boolean
}

/** Main sessions in teaching order. Add an entry here (and its route in App.tsx) to add a new one. */
export const SESSIONS: Session[] = [
  {
    label: 'Idea lab',
    title: 'Think Like an Entrepreneur in the AI Era',
    text: 'Notice real problems around you, see where AI helps and turn what you find into business ideas.',
    to: '/idea-lab',
    action: 'Open the idea lab',
    pages: [
      { to: '/idea-lab?step=problems', label: 'Find problems', text: 'Record five problems you have seen' },
      { to: '/idea-lab?step=samples', label: 'Sample ideas', text: 'Eight AI business ideas for Sri Lanka' },
      { to: '/idea-lab?step=ideas', label: 'Combine ideas', text: 'Mix customers, problems and technology' },
      { to: '/idea-lab?step=report', label: 'Idea report', text: 'Download your ideas as a PDF' },
    ],
  },
  {
    label: 'Validation',
    title: 'Validate Before You Build',
    text: 'Test an idea by talking to customers, then use what they tell you to continue, refine or pivot.',
    to: '/validation-overview',
    action: 'Open validation',
    menu: true,
    pages: [
      { to: '/validation-overview', label: 'Overview', text: 'What the session covers' },
      { to: '/presentation', label: 'Presentation', text: 'Fifteen interactive slides' },
      { to: '/playground', label: 'Mock interview', text: 'Practise with a classmate' },
      { to: '/validation', label: 'Real validation', text: 'Record interviews with real customers' },
      { to: '/report', label: 'Report', text: 'Preview and download your PDF' },
    ],
  },
  {
    label: 'Business model',
    title: 'Business Model Lab',
    text: 'Turn a tested idea into a business that can survive and grow, using the nine blocks of the Business Model Canvas.',
    to: '/business-model',
    action: 'Open the business model lab',
    pages: [
      { to: '/business-model?step=segments', label: 'Learn the nine blocks', text: 'From customers inwards, in teaching order' },
      { to: '/business-model?step=canvas', label: 'My canvas', text: 'Build, label and present your canvas' },
      { to: '/business-model?step=examples', label: 'Example canvases', text: 'Six businesses, from software to a bakery' },
      { to: '/business-model?step=versions', label: 'Versions', text: 'Save, compare and restore your model' },
    ],
  },
]
