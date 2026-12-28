export interface Method {
  id: string
  name: string
  what: string
  bestFor: string
  example: string
  advantages: string[]
  limitations: string[]
  suitable: string
  evidence: string
  type: 'Qualitative' | 'Quantitative' | 'Both'
}

export const METHODS: Method[] = [
  {
    id: 'interviews', name: 'Customer interviews', type: 'Qualitative',
    what: 'Direct conversations with potential customers.',
    bestFor: 'Understanding experiences, motivations and frustrations.',
    example: 'Interview five restaurant owners about order management.',
    advantages: ['You can ask why', 'Reveals problems you did not expect'],
    limitations: ['Takes time', 'Small samples', 'The interviewer can influence answers'],
    suitable: 'At the start, when you are still learning what the problem is.',
    evidence: 'Stories, quotes and descriptions of past behaviour',
  },
  {
    id: 'surveys', name: 'Surveys and questionnaires', type: 'Quantitative',
    what: 'Structured responses from a larger audience.',
    bestFor: 'Identifying patterns and measuring frequency.',
    example: 'Survey 50 students about transportation difficulties.',
    advantages: ['Reaches many people quickly', 'Answers are easy to compare'],
    limitations: ['Little room for explanation', 'Poor questions give misleading numbers'],
    suitable: 'After interviews, to check how common a finding is.',
    evidence: 'Counts, percentages and ratings',
  },
  {
    id: 'observation', name: 'Direct observation', type: 'Both',
    what: 'Watching customers carry out the actual activity.',
    bestFor: 'Identifying problems customers may not mention.',
    example: 'Observe how customers wait and place orders in a restaurant.',
    advantages: ['Shows what people do, not what they say', 'Reveals workarounds'],
    limitations: ['Does not explain why', 'People may act differently when watched', 'Needs permission'],
    suitable: 'When the activity happens in a place you can visit.',
    evidence: 'Behaviour notes, timings and counts',
  },
  {
    id: 'focus', name: 'Focus group discussions', type: 'Qualitative',
    what: 'A guided conversation with a small group of potential customers.',
    bestFor: 'Exploring different perspectives.',
    example: 'Discuss exam preparation with six final-year students.',
    advantages: ['Several viewpoints in one session', 'People build on each other’s answers'],
    limitations: ['Participants may influence one another', 'Confident speakers can dominate'],
    suitable: 'When you want to compare opinions across a group.',
    evidence: 'Shared themes and points of disagreement',
  },
  {
    id: 'market', name: 'Competitor and market research', type: 'Both',
    what: 'Studying existing solutions, alternatives, pricing and customer reviews.',
    bestFor: 'Learning what customers already use and complain about.',
    example: 'Compare existing appointment booking applications.',
    advantages: ['Can be done from your desk', 'Shows what people already pay for'],
    limitations: ['Information can be out of date', 'Does not tell you about your own customers'],
    suitable: 'Before interviews, so your questions are better informed.',
    evidence: 'Feature lists, prices and review patterns',
  },
  {
    id: 'prototype', name: 'Prototype testing', type: 'Both',
    what: 'Showing customers an early wireframe or prototype.',
    bestFor: 'Seeing whether they understand and can use the proposed solution.',
    example: 'Ask five players to book a ground using a paper wireframe.',
    advantages: ['Finds confusion before you write code', 'Cheap to change'],
    limitations: ['Tests the solution, not the problem', 'People may be polite about your design'],
    suitable: 'After the problem is supported by evidence.',
    evidence: 'Tasks completed, errors and points of confusion',
  },
  {
    id: 'behaviour', name: 'Behavioural testing', type: 'Quantitative',
    what: 'Measuring genuine actions instead of relying only on opinions.',
    bestFor: 'Checking whether interest turns into action.',
    example: 'Count waitlist registrations, demo requests or trial sign-ups.',
    advantages: ['Actions are stronger evidence than opinions', 'Easy to measure'],
    limitations: ['Needs people to see your offer', 'Does not explain why people leave'],
    suitable: 'When you have a clear offer and want to test demand.',
    evidence: 'Sign-ups, requests and conversion counts',
  },
]
