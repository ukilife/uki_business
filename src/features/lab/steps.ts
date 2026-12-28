export const LAB_STEPS = [
  { id: 'start', short: 'Start', title: 'Why ideas still need people', note: 'Ask the opening question and collect three answers before opening the cards. About 3 minutes.' },
  { id: 'mindset', short: '1. Mindset', title: 'The entrepreneurial mindset', note: 'Read one scenario aloud. Ask the class what each person learned, not who was cleverer. Then give two quiet minutes for the four questions.' },
  { id: 'problems', short: '2. Problems', title: 'Become a problem detective', note: 'Show one environment, then send students to record their own. Five problems can be finished as homework. Challenge any entry that already contains a solution.' },
  { id: 'ai', short: '3. AI opportunities', title: 'Explore AI-driven opportunities', note: 'Open two categories only. Spend as long on the risks as on the example.' },
  { id: 'choose', short: '4. AI or not?', title: 'AI is not always the answer', note: 'Vote by show of hands before revealing each explanation. Some scenarios have more than one good answer, so ask students to defend theirs.' },
  { id: 'samples', short: 'Sample ideas', title: 'Sample AI business ideas for Sri Lanka', note: 'Give each group one idea. Ask them to find its weakest assumption and explain how they would test it this week.' },
  { id: 'ideas', short: '5. Combine ideas', title: 'The idea combination playground', note: 'Shuffle together three times and laugh at the odd ones. Then ask students to replace a random problem with one they recorded.' },
  { id: 'beyond', short: '6. Beyond wrappers', title: 'Think beyond AI wrappers', note: 'The most useful question is: if you removed the AI, what value would remain?' },
  { id: 'report', short: 'My report', title: 'Your idea lab report', note: 'Remind students that this report is a list of guesses worth testing. The next step is the real validation page.' },
] as const

export type LabStep = (typeof LAB_STEPS)[number]['id']
