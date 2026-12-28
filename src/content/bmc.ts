import type { BlockId, NoteColour, NoteStatus } from '@/types'

export interface BlockField {
  key: string
  label: string
  hint?: string
  /** Text placed before the answer on the canvas note. Leave out to keep the answer in the lesson and report only. */
  note?: string
}

export interface BmcBlock {
  id: BlockId
  n: number
  name: string
  part: 'outer' | 'inner'
  /** row / column / row span / column span on the ten-column canvas. */
  area: string
  question: string
  explain: string
  example: string
  topicsTitle: string
  topics: [name: string, text: string][]
  guide: string[]
  fields: BlockField[]
  check: { question: string; choices: { text: string; feedback: string; correct: boolean }[] }
}

/** In teaching order. The canvas position comes from `area`, never from this order. */
export const BLOCKS: BmcBlock[] = [
  {
    id: 'segments', n: 1, name: 'Customer Segments', part: 'outer', area: '1 / 9 / span 2 / span 2',
    question: 'Who are we creating value for?',
    explain: 'Customer segments are the specific groups of people or organisations a business intends to serve.',
    example: 'A sports ground booking platform serves two groups: players who want to reserve grounds, and ground owners who want to manage bookings. Each group has different problems, so each needs its own answer.',
    topicsTitle: 'Ways to describe a segment',
    topics: [
      ['Primary and secondary', 'Primary customers are the group you serve first. Secondary customers also benefit, but can wait.'],
      ['User, buyer, decision-maker', 'A child uses a tuition app, a parent pays and a teacher may recommend it.'],
      ['Needs and behaviours', 'Group people by what they do and need, not only by age or gender.'],
      ['Business to consumer (B2C)', 'You sell to individuals, such as players booking a ground.'],
      ['Business to business (B2B)', 'You sell to organisations, such as software for restaurants.'],
      ['Business to government (B2G)', 'You sell to public bodies. Buying is slower and usually follows a tender.'],
      ['Multi-sided business', 'You need two groups at once. Players only come if there are grounds, and owners only join if there are players.'],
      ['Early adopters', 'People who feel the problem so strongly that they will try an unfinished solution.'],
    ],
    guide: ['Who has this problem most often?', 'Who uses it, who pays and who decides?', 'Where can you meet ten of these people this week?'],
    fields: [
      { key: 'primary', label: 'Primary customer segment', hint: 'Be specific enough that you could find ten of them.', note: '' },
      { key: 'secondary', label: 'Secondary customer segment', hint: 'Leave empty if there is none yet.', note: 'Secondary' },
      { key: 'characteristics', label: 'Customer characteristics', hint: 'Habits, work, situation and tools they already use.', note: 'Characteristics' },
      { key: 'problems', label: 'Customer problems', note: 'Problem' },
      { key: 'location', label: 'Customer location', note: 'Location' },
      { key: 'payer', label: 'User and paying customer', hint: 'Say who uses it and who pays, even if they are the same person.', note: 'User and payer' },
      { key: 'early', label: 'Early adopters', note: 'Early adopters' },
      { key: 'evidence', label: 'Evidence from customer validation', hint: 'What did real customers say or do? Do not include names or phone numbers.' },
    ],
    check: {
      question: 'Which is the most useful first customer segment for the booking platform?',
      choices: [
        { text: 'Everyone who likes sport', correct: false, feedback: 'You cannot reach, understand or advertise to everyone. Different people need different things, so the product ends up fitting nobody well.' },
        { text: 'Weekend futsal teams in Jaffna who book by phone', correct: true, feedback: 'You know where to find them, what they do today and which problem they share. You can add more groups after this one works.' },
        { text: 'People aged 18 to 35', correct: false, feedback: 'Age alone does not tell you who has the problem. Many people in this group never book a ground.' },
      ],
    },
  },
  {
    id: 'value', n: 2, name: 'Value Propositions', part: 'outer', area: '1 / 5 / span 2 / span 2',
    question: 'Why should customers choose us?',
    explain: 'A value proposition describes the meaningful benefits a business provides to a particular customer segment. It is not simply a list of product features.',
    example: 'Feature: real-time booking availability. Benefit: customers can find and book an available sports ground without calling multiple facility owners.',
    topicsTitle: 'Types of value',
    topics: [
      ['Saving time', 'A task that took an hour takes five minutes.'],
      ['Reducing costs', 'The customer spends less for the same result.'],
      ['Increasing convenience', 'It fits into the customer’s day with less effort.'],
      ['Improving accessibility', 'People who were left out can now use it.'],
      ['Reducing errors', 'Fewer double bookings, wrong orders or missed payments.'],
      ['Improving quality', 'The result is noticeably better.'],
      ['Reducing risk', 'The customer is less likely to lose money, data or safety.'],
      ['Increasing revenue', 'A business customer earns more.'],
      ['Better experience', 'It feels easier, clearer or more enjoyable.'],
    ],
    guide: ['Which problem do we remove for this segment?', 'What do they use today, and why would they switch?', 'Can we state the benefit without naming a feature?'],
    fields: [
      { key: 'problem', label: 'Customer’s main problem', hint: 'Start with a small letter so it fits the sentence below. Example: long phone calls to find a free ground' },
      { key: 'alternatives', label: 'Existing alternative', hint: 'What do they use or do today? Example: calling each ground owner' },
      { key: 'solution', label: 'Your product or service', hint: 'Example: ground booking app', note: 'Offer' },
      { key: 'benefit', label: 'Main customer benefit', hint: 'Example: a confirmed booking in two minutes', note: 'Benefit' },
      { key: 'unique', label: 'Unique value compared with alternatives', note: 'Unique value' },
      { key: 'evidence', label: 'Evidence supporting this value', hint: 'What have customers said or done that shows they want this?' },
    ],
    check: {
      question: 'Which sentence describes a benefit rather than a feature?',
      choices: [
        { text: 'Our app has a calendar and push notifications', correct: false, feedback: 'These are features. They describe what the product has, not what changes for the customer.' },
        { text: 'Ground owners stop losing income to double bookings', correct: true, feedback: 'This describes a result the owner cares about. A calendar is only one way to achieve it.' },
        { text: 'We use the latest AI technology', correct: false, feedback: 'Customers rarely buy a technology. They buy what it does for them.' },
      ],
    },
  },
  {
    id: 'channels', n: 3, name: 'Channels', part: 'outer', area: '2 / 7 / span 1 / span 2',
    question: 'How do we reach customers and deliver our value?',
    explain: 'Channels are the methods through which a business communicates with customers, helps them evaluate its offering, enables purchases and delivers products or services.',
    example: 'A sports booking platform reaches players through social media and sports communities, accepts reservations through its application and provides booking confirmations through notifications.',
    topicsTitle: 'Common channels',
    topics: [
      ['Social media', 'Good for being discovered, if your customers use it.'],
      ['Website', 'Explains the offer and answers questions at any hour.'],
      ['Mobile application', 'Useful when customers return often.'],
      ['Direct sales', 'You visit or call. Slow, but you learn the most.'],
      ['Physical store', 'Customers can see, touch and ask.'],
      ['Marketplace', 'Brings existing buyers, but takes a fee.'],
      ['Business partnership', 'Another business introduces you to its customers.'],
      ['Referrals', 'Happy customers bring people like themselves.'],
      ['Email and messaging', 'Direct and low cost. Get permission first.'],
      ['Community networks', 'Clubs, temples, churches, schools and societies that people trust.'],
    ],
    guide: ['How will customers first hear about us?', 'Where do they buy and receive it?', 'Where do they go when something goes wrong?'],
    fields: [],
    check: {
      question: 'Your customers are farmers who rarely use social media. What should you do first?',
      choices: [
        { text: 'Run social media adverts, because they are cheap', correct: false, feedback: 'A cheap channel that your customers do not use is wasted money.' },
        { text: 'Work through a farmer society they already trust', correct: true, feedback: 'Begin where customers already are. You can add digital channels when you see them being used.' },
        { text: 'Build a mobile app and wait', correct: false, feedback: 'An app can deliver value, but people still need a way to discover it.' },
      ],
    },
  },
  {
    id: 'relationships', n: 4, name: 'Customer Relationships', part: 'outer', area: '1 / 7 / span 1 / span 2',
    question: 'How do we acquire, support and retain customers?',
    explain: 'Customer relationships describe how a business interacts with customers throughout their journey.',
    example: 'The booking platform guides each new ground owner through setup in person, sends players automatic booking reminders, and asks both for feedback after a match.',
    topicsTitle: 'Types of relationship',
    topics: [
      ['Personal assistance', 'A person helps during or after the purchase.'],
      ['Dedicated account management', 'One person looks after one important customer.'],
      ['Self-service', 'Customers do it themselves with clear guidance.'],
      ['Automated services', 'Reminders, confirmations and personalised recommendations sent by a system.'],
      ['Customer communities', 'Customers help and learn from each other.'],
      ['Loyalty programmes', 'Rewards for returning.'],
      ['Customer feedback', 'You ask, listen and show what changed.'],
      ['Co-creation', 'Customers help design the product.'],
      ['Onboarding and education', 'Help people succeed in their first week.'],
      ['Referral programmes', 'Thank customers who introduce others.'],
    ],
    guide: ['What does a new customer need in the first week?', 'What would make them come back?', 'Which moments need a real person?'],
    fields: [
      { key: 'start', label: 'Get: how will customers get started?', note: 'Getting started' },
      { key: 'support', label: 'Keep: how will they receive support?', note: 'Support' },
      { key: 'feedback', label: 'Keep: how will you collect feedback?', note: 'Feedback' },
      { key: 'trust', label: 'Keep: how will you maintain customer trust?', note: 'Trust' },
      { key: 'repeat', label: 'Grow: how will you encourage repeat purchases?', note: 'Repeat purchases' },
      { key: 'human', label: 'Which activities need human help, and which can be automated?', note: 'Human or automated' },
    ],
    check: {
      question: 'Ground owners sign up but stop using the system after three days. What should you try first?',
      choices: [
        { text: 'Spend more on advertising', correct: false, feedback: 'That brings more owners who will also leave. The problem is keeping them, not getting them.' },
        { text: 'Sit with five owners during their first week', correct: true, feedback: 'You will see exactly where they get stuck. You can automate the help once you understand it.' },
        { text: 'Offer a loyalty discount', correct: false, feedback: 'A discount does not help someone who could not get the system to work.' },
      ],
    },
  },
  {
    id: 'revenue', n: 5, name: 'Revenue Streams', part: 'outer', area: '3 / 6 / span 1 / span 5',
    question: 'How does the business earn money?',
    explain: 'Revenue streams represent the income generated by each customer segment through the value provided by the business.',
    example: 'A sports booking platform could charge ground owners a monthly subscription or charge a commission on successful bookings.',
    topicsTitle: 'Money words to know',
    topics: [
      ['Revenue', 'All the money customers pay you, before any costs.'],
      ['Costs', 'What you spend to run the business and deliver the value.'],
      ['Gross profit', 'Revenue minus the direct cost of what you sold.'],
      ['Net profit', 'What remains after every cost, including salaries, rent and tax.'],
      ['Cash flow', 'When money actually arrives and leaves. A profitable business can still run out of cash if customers pay late.'],
    ],
    guide: ['Who pays, and for what?', 'How often do they pay?', 'What have they already paid to solve this problem?'],
    fields: [
      { key: 'who', label: 'Who will pay?', note: 'Who pays' },
      { key: 'what', label: 'What will they pay for?', note: 'Pays for' },
      { key: 'amount', label: 'How much might they pay?', hint: 'Give a range if you are unsure.', note: 'Price' },
      { key: 'frequency', label: 'How frequently will they pay?', note: 'How often' },
      { key: 'evidence', label: 'What evidence supports willingness to pay?', hint: 'Money already spent is stronger evidence than “I would pay for that”.' },
    ],
    check: {
      question: 'A player pays Rs. 2,000 for a ground through the platform, and the platform keeps 10%. What is the platform’s revenue?',
      choices: [
        { text: 'Rs. 2,000', correct: false, feedback: 'Most of that money belongs to the ground owner. Counting all of it would make the business look ten times bigger.' },
        { text: 'Rs. 200', correct: true, feedback: 'Only the commission is the platform’s revenue. The other Rs. 1,800 passes through to the owner.' },
        { text: 'Rs. 1,800', correct: false, feedback: 'That is the ground owner’s share.' },
      ],
    },
  },
  {
    id: 'activities', n: 6, name: 'Key Activities', part: 'inner', area: '1 / 3 / span 1 / span 2',
    question: 'What important work must our business perform?',
    explain: 'Key activities are the essential actions a business must carry out to create and deliver its value proposition.',
    example: 'A sports booking platform must maintain its application, onboard sports ground owners, manage booking availability and support customers.',
    topicsTitle: 'Common key activities',
    topics: [
      ['Product development', 'Designing and building what you offer.'],
      ['Service delivery', 'Doing the work the customer pays for.'],
      ['Production', 'Making physical goods, such as baking or sewing.'],
      ['Marketing and sales', 'Finding customers and helping them decide.'],
      ['Customer support', 'Solving problems after the sale.'],
      ['Quality assurance', 'Checking that the result is right every time.'],
      ['Platform management', 'Keeping both sides of a marketplace active and honest.'],
      ['Research and development', 'Learning what to improve next.'],
      ['Data management', 'Keeping information correct, useful and lawful.'],
      ['Security and maintenance', 'Preventing failures and protecting customers.'],
      ['AI evaluation and integration', 'If you use AI, testing its answers and handling its mistakes.'],
    ],
    guide: ['What must happen for us to keep our promise?', 'Which work would stop the business if it stopped?', 'What can wait until later?'],
    fields: [],
    check: {
      question: 'The platform promises “no double bookings”. Which activity is essential?',
      choices: [
        { text: 'Keeping ground availability correct at all times', correct: true, feedback: 'The promise fails the moment availability is wrong. Trace every key activity back to a promise like this.' },
        { text: 'Designing a new logo', correct: false, feedback: 'It may help later, but no booking depends on it.' },
        { text: 'Opening a head office', correct: false, feedback: 'An office is a resource, and this promise does not need one.' },
      ],
    },
  },
  {
    id: 'partners', n: 7, name: 'Key Partners', part: 'inner', area: '1 / 1 / span 2 / span 2',
    question: 'Who can help our business deliver value?',
    explain: 'Key partners are external organisations or individuals that contribute important capabilities, resources, distribution or services to the business.',
    example: 'A sports booking platform may partner with sports ground owners, payment providers, sports communities and hosting service providers.',
    topicsTitle: 'Types of partner',
    topics: [
      ['Suppliers', 'Provide materials or goods.'],
      ['Technology providers', 'Provide software, hosting or devices.'],
      ['Payment providers', 'Let customers pay by card, transfer or QR.'],
      ['Distribution partners', 'Carry your product to customers.'],
      ['Strategic partners', 'Share a goal, and both sides gain.'],
      ['Service providers', 'Do work such as accounting or delivery.'],
      ['Industry experts', 'Bring knowledge you do not have.'],
      ['Community organisations', 'Bring trust and access to people.'],
    ],
    guide: ['What can someone else do better or cheaper?', 'What do they gain from working with us?', 'What happens if they leave?'],
    fields: [],
    check: {
      question: 'Which is the strongest reason to use a payment provider instead of building your own payment system?',
      choices: [
        { text: 'It looks more professional', correct: false, feedback: 'Appearance alone is a weak reason to depend on another company.' },
        { text: 'They already have the licences, security and bank connections', correct: true, feedback: 'A good partner gives you a capability that would be slow, costly or risky to build yourself.' },
        { text: 'Then payments will cost us nothing', correct: false, feedback: 'Providers charge fees. Add them to your cost structure.' },
      ],
    },
  },
  {
    id: 'resources', n: 8, name: 'Key Resources', part: 'inner', area: '2 / 3 / span 1 / span 2',
    question: 'What assets and capabilities do we need?',
    explain: 'Key resources are the important assets and capabilities required to perform key activities and deliver value.',
    example: 'A sports booking platform needs developers, a booking system, reliable hosting, facility information and operational support.',
    topicsTitle: 'Five groups of resources',
    topics: [
      ['Human', 'Developers, marketing staff, customer support and industry expertise.'],
      ['Physical', 'Equipment, office space, vehicles and machinery.'],
      ['Intellectual', 'Software, brand identity, intellectual property, business processes and lawfully obtained data.'],
      ['Financial', 'Initial capital, working capital and funding.'],
      ['Technical', 'Servers, cloud infrastructure, APIs, software tools, AI models and databases.'],
    ],
    guide: ['What does each key activity need?', 'What do we already have?', 'Could a partner provide it instead of buying it?'],
    fields: [],
    check: {
      question: 'A student team has no money for an office. What should they do?',
      choices: [
        { text: 'Delay the business until they can rent one', correct: false, feedback: 'Check first if any key activity really needs an office.' },
        { text: 'Ask which activity needs it, and leave it out if none does', correct: true, feedback: 'A resource earns its place on the canvas only when an important activity depends on it.' },
        { text: 'List it anyway, because every business has one', correct: false, feedback: 'Many do not. Extra items hide what really matters and raise your costs.' },
      ],
    },
  },
  {
    id: 'costs', n: 9, name: 'Cost Structure', part: 'inner', area: '3 / 1 / span 1 / span 5',
    question: 'What does it cost to operate our business?',
    explain: 'Cost structure represents the major expenses associated with operating the business and delivering value.',
    example: 'The booking platform pays salaries and hosting every month, a payment fee on every booking, and paid once to build the first version.',
    topicsTitle: 'Four kinds of cost',
    topics: [
      ['Fixed costs', 'Stay about the same each month: salaries, office rent, hosting and software subscriptions.'],
      ['Variable costs', 'Grow with each sale: payment fees, delivery, AI API usage, packaging and transaction expenses.'],
      ['One-time startup costs', 'Paid before or at launch: initial development, equipment, registration, first marketing and setup.'],
      ['Hidden costs', 'Often forgotten: maintenance, support, security, data protection, refunds, training and scaling.'],
    ],
    guide: ['Which activities and resources cost the most?', 'Which costs grow with every sale?', 'Which cost have we forgotten?'],
    fields: [
      { key: 'fixed', label: 'Main fixed costs', hint: 'Example: hosting, two part-time salaries', note: 'Fixed' },
      { key: 'variable', label: 'Main variable costs', hint: 'Example: payment fee on each booking', note: 'Variable' },
      { key: 'startup', label: 'One-time startup costs', note: 'Startup' },
      { key: 'hidden', label: 'Costs that are easy to forget', hint: 'Look at the hidden costs above. Which apply to you?', note: 'Often overlooked' },
    ],
    check: {
      question: 'Which cost grows when bookings double from 500 to 1,000 a month?',
      choices: [
        { text: 'Payment processing fees', correct: true, feedback: 'Each booking adds a fee, so this is a variable cost. Your price must cover it every time.' },
        { text: 'Business registration', correct: false, feedback: 'You pay this once. It is a startup cost.' },
        { text: 'Office rent', correct: false, feedback: 'Rent stays the same, so it is a fixed cost.' },
      ],
    },
  },
]

export const blockOf = (id: BlockId) => BLOCKS.find((b) => b.id === id)!

export const PARTS = {
  outer: { name: 'Part A: Outer workings', question: 'How does your business create value, reach customers and generate income?', legend: 'Outer workings: customer-facing business' },
  inner: { name: 'Part B: Inner workings', question: 'What must happen behind the scenes to deliver our customer promises?', legend: 'Inner workings: business operations' },
} as const

export const CREDIT = 'Business Model Canvas by Strategyzer (strategyzer.com), licensed under CC BY-SA 3.0. Teaching order and notes adapted by Uki.'

// ---------- Introduction ----------

export const DIFFERENCES: [string, string, string][] = [
  ['Business idea', 'What you want to create.', 'An easier way to book sports grounds.'],
  ['Product', 'What you offer customers.', 'A booking app for players and a calendar for owners.'],
  ['Business model', 'How you create, deliver and capture value.', 'Owners pay a monthly fee because the app fills empty hours.'],
  ['Business plan', 'A detailed plan describing how you will establish, operate and grow the business.', 'A 20-page document with budgets, hiring and a three-year forecast.'],
]

export const BIG_QUESTIONS = ['Who are we creating value for?', 'How will we deliver that value?', 'How will the business sustain itself?']

export const WHY: [string, string][] = [
  ['See the whole business on one page', 'Nine blocks show how customers, operations and money depend on each other. A gap is easy to spot.'],
  ['Plan before you spend', 'Changing a sticky note is free. Changing finished software, staff or a shop is not.'],
  ['Find your riskiest guess', 'Every note is a claim you can test. The canvas shows which one to check with customers first.'],
  ['Get the team to agree', 'Co-founders often imagine different businesses. Filling in one canvas together brings that out early.'],
  ['Explain it quickly', 'You can walk a mentor, bank or investor through it in five minutes.'],
  ['Change direction with less waste', 'When customers surprise you, change the affected blocks and check what else must move.'],
]

export const WITHOUT: [string, string][] = [
  ['Build an app for players', 'Ground owners never agreed to join, so there is nothing to book.'],
  ['Offer it free to grow quickly', 'Every booking costs a payment fee, so growth increases the loss.'],
  ['Promise 24-hour support', 'Nobody planned who would answer the phone at night.'],
]

/** Checked against published sources, December 2026. */
export const HISTORY: { year: string; title: string; text: string }[] = [
  { year: '2004', title: 'A research question', text: 'Alexander Osterwalder completes a PhD at the University of Lausanne, supervised by Yves Pigneur. The thesis asks how any business model can be described in a clear, shared way.' },
  { year: '2005 to 2008', title: 'Nine building blocks', text: 'The research is turned into nine blocks that people can discuss, then into a one-page canvas that spreads through workshops and online.' },
  { year: '2010', title: 'Business Model Generation', text: 'Osterwalder and Pigneur publish the book with contributions from 470 practitioners in 45 countries. The canvas becomes known worldwide.' },
  { year: 'Today', title: 'A shared language', text: 'Startups, large companies, charities and universities use it. It is free to use with credit to Strategyzer, the company Osterwalder co-founded.' },
]

export const VERSION_STEPS: [string, string][] = [
  ['Save version 1', 'Fill the canvas quickly with your best guesses. Most notes will be assumptions.'],
  ['Test one risky note', 'Talk to customers about the note that would hurt most if it were wrong.'],
  ['Change what you learned', 'Update the note and every block it affects.'],
  ['Save a new version with a reason', 'Write what changed and which evidence caused it. Never overwrite the old one.'],
]

// ---------- Lesson extras ----------

export const FEATURES: [string, string][] = [
  ['Real-time booking availability', 'Find and book an available ground without calling several owners'],
  ['Automatic reminders', 'Fewer missed matches and fewer empty hours'],
  ['Monthly income report', 'Owners know which hours to promote'],
]

export const VPC: { title: string; fields: { key: string; label: string; hint: string }[] }[] = [
  { title: 'Customer profile', fields: [
    { key: 'jobs', label: 'Customer jobs', hint: 'What are they trying to get done?' },
    { key: 'pains', label: 'Pains', hint: 'What annoys, delays or worries them?' },
    { key: 'gains', label: 'Gains', hint: 'What result would please them?' },
  ] },
  { title: 'Value map', fields: [
    { key: 'products', label: 'Products and services', hint: 'What do you offer to help with those jobs?' },
    { key: 'relievers', label: 'Pain relievers', hint: 'How do you remove each pain?' },
    { key: 'creators', label: 'Gain creators', hint: 'How do you produce each gain?' },
  ] },
]

export const STAGES: { id: string; name: string; ask: string; options: string[] }[] = [
  { id: 'awareness', name: 'Awareness', ask: 'How do customers discover us?', options: ['Social media', 'Referrals', 'Community networks', 'Business partnerships', 'Direct sales'] },
  { id: 'evaluation', name: 'Evaluation', ask: 'How do they understand our offering?', options: ['Website', 'Free trial', 'Demonstration', 'Customer reviews', 'Direct sales'] },
  { id: 'purchase', name: 'Purchase', ask: 'How do they buy?', options: ['Mobile application', 'Website', 'Physical store', 'Marketplace', 'Phone or messaging'] },
  { id: 'delivery', name: 'Delivery', ask: 'How do they receive the value?', options: ['Mobile application', 'Home delivery', 'Physical store', 'In-person service', 'Email and messaging'] },
  { id: 'after', name: 'After-sales', ask: 'How do they access support?', options: ['Phone or messaging', 'In-app help', 'Email and messaging', 'Personal visit', 'Community networks'] },
]

export const GET_KEEP_GROW: [string, string, string][] = [
  ['Get', 'Acquire new customers.', 'Free setup for the first ten ground owners'],
  ['Keep', 'Retain existing customers.', 'Booking reminders, chat support and quick refunds'],
  ['Grow', 'Increase the value delivered to existing customers.', 'Suggest a regular weekly slot, and reward referrals'],
]

export const REVENUE_MODELS: { id: string; name: string; example: string; suits: string }[] = [
  { id: 'sale', name: 'One-time product sales', example: 'A bakery sells a birthday cake.', suits: 'Customers own the product and may not return soon.' },
  { id: 'subscription', name: 'Subscription fees', example: 'A ground owner pays monthly for booking software.', suits: 'Customers receive value regularly.' },
  { id: 'commission', name: 'Transaction commissions', example: 'A platform keeps 10% of each booking.', suits: 'You bring two sides together and can see the payment.' },
  { id: 'usage', name: 'Usage-based pricing', example: 'A business pays for each invoice processed.', suits: 'Customers use very different amounts.' },
  { id: 'service', name: 'Service fees', example: 'A guide charges for a half-day tour.', suits: 'People pay for your time or skill.' },
  { id: 'licence', name: 'Licensing', example: 'A school pays yearly to use your lesson content.', suits: 'You own something others can reuse.' },
  { id: 'advertising', name: 'Advertising', example: 'A sports shop pays to appear in the app.', suits: 'You have a large audience that returns often.' },
  { id: 'rental', name: 'Rental fees', example: 'A shop rents out event chairs by the day.', suits: 'Customers need an item only for a short time.' },
  { id: 'freemium', name: 'Freemium with paid upgrades', example: 'Basic tutoring notes are free, and mock exams are paid.', suits: 'Serving a free user costs very little.' },
]

export const CHANNEL_OR_RELATIONSHIP = [
  { text: 'A website where players can book a ground', answer: 'Channel', why: 'It is a place where customers buy.' },
  { text: 'A staff member who helps every new owner in the first week', answer: 'Relationship', why: 'It describes the kind of help the customer receives.' },
  { text: 'A sports club that tells its members about us', answer: 'Channel', why: 'It is how customers discover the business.' },
  { text: 'Rewards for teams that book every week', answer: 'Relationship', why: 'It is how the business keeps customers returning.' },
]

export const ACTIVITY_OR_RESOURCE = [
  { text: 'Baking bread every morning', answer: 'Activity', why: 'It is something the business does.' },
  { text: 'An oven', answer: 'Resource', why: 'It is something the business needs in order to bake.' },
  { text: 'A database of sports grounds', answer: 'Resource', why: 'It is an asset the business uses.' },
  { text: 'Checking that ground details are correct', answer: 'Activity', why: 'It is work that keeps the asset useful.' },
]

export const WHY_PARTNERS = ['Access specialised capabilities', 'Reduce risks', 'Reach more customers', 'Reduce operational complexity', 'Access necessary infrastructure', 'Improve service delivery']

export const ACTIVITY_GROUPS = ['Create the product or service', 'Deliver value', 'Acquire customers', 'Support customers', 'Maintain business operations', 'Improve the product']
export const ACTIVITY_LEVELS = ['Essential', 'Supportive', 'Future requirement']
export const PARTNER_STATUS = ['Confirmed', 'Potential', 'Required']
export const RESOURCE_GROUPS = ['Human', 'Physical', 'Intellectual', 'Financial', 'Technical']
export const RESOURCE_STATUS = ['Already available', 'Need to acquire', 'Provided by partner']
export const PRIORITIES = ['High', 'Medium', 'Low']
export const CURRENCIES = ['LKR', 'USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD']

export const REVIEW_QUESTIONS = [
  'Are we targeting a specific customer?',
  'Does our value proposition solve their actual problem?',
  'Can we reach these customers?',
  'Can we maintain a meaningful customer relationship?',
  'Do we understand who pays and why?',
]
export const REVIEW_ANSWERS = ['Yes, with evidence', 'I think so', 'Not yet']

// ---------- Notes ----------

export const STATUSES: { id: NoteStatus; name: string }[] = [
  { id: 'assumption', name: 'Assumption' },
  { id: 'supported', name: 'Supported by evidence' },
  { id: 'challenged', name: 'Challenged by evidence' },
  { id: 'needs', name: 'Needs further validation' },
]

export const COLOURS: { id: NoteColour; name: string; style: string; rgb: [number, number, number] }[] = [
  { id: 'yellow', name: 'Yellow', style: 'bg-[#fff1a8]', rgb: [255, 241, 168] },
  { id: 'orange', name: 'Orange', style: 'bg-[#fdd09a]', rgb: [253, 208, 154] },
  { id: 'blue', name: 'Blue', style: 'bg-[#c6daee]', rgb: [198, 218, 238] },
  { id: 'green', name: 'Green', style: 'bg-[#cdebd6]', rgb: [205, 235, 214] },
  { id: 'pink', name: 'Pink', style: 'bg-[#f9d3dd]', rgb: [249, 211, 221] },
]
