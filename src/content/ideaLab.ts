// Teaching content for the AI Era Idea Lab. All examples are illustrative.

export const JOURNEY = [
  { id: 'observe', name: 'Observe', step: 'problems', text: 'Watch how people work and live. Notice queues, notebooks, repeated phone calls and workarounds.' },
  { id: 'discover', name: 'Discover', step: 'problems', text: 'Name the problem behind what you saw, who has it and what it costs them.' },
  { id: 'ideate', name: 'Ideate', step: 'ideas', text: 'Create many possible answers. Quantity helps, because the first idea is rarely the best one.' },
  { id: 'evaluate', name: 'Evaluate', step: 'ideas', text: 'Compare ideas by how serious the problem is, who you can reach and what you understand well.' },
  { id: 'validate', name: 'Validate', step: 'validation', text: 'Speak to real customers. Until then, every idea on this page is still a guess.' },
  { id: 'build', name: 'Build', step: 'validation', text: 'Build the smallest useful version, and only for a problem that evidence supports.' },
]

export const VALUE_SOURCES = [
  { title: 'Understanding customers better', text: 'Anyone can generate an app. Few people know why a shop owner abandons one after three days. That knowledge comes from time spent with customers.' },
  { title: 'Solving meaningful problems', text: 'A simple tool for a painful weekly problem is worth more than an impressive tool for something people hardly notice.' },
  { title: 'Industry-specific knowledge', text: 'Knowing how a clinic, farm or hotel really runs helps you handle the details that a general product misses.' },
  { title: 'Customer trust and relationships', text: 'People share data and pay for services when they trust who is behind them. Trust grows slowly and is hard to copy.' },
  { title: 'Distribution and accessibility', text: 'A good product that nobody hears about has no value. Reaching customers in the right place and language is part of the business.' },
  { title: 'A better customer experience', text: 'When features are easy to copy, being quicker, clearer and more helpful is a real reason to choose you.' },
  { title: 'Measurable business value', text: 'Hours saved, errors avoided or sales gained. If a customer can measure the benefit, they can decide what it is worth.' },
]

export type Mindset = 'developer' | 'entrepreneur'

export const MINDSET_QUESTIONS: Record<Mindset, string[]> = {
  developer: ['What application can I build?', 'Which technologies should I use?', 'What features can I develop?'],
  entrepreneur: [
    'Whose problem can I solve?', 'How serious is the problem?', 'How are people solving it today?',
    'Why would someone pay for a better solution?', 'How can I deliver value sustainably?',
  ],
}

export const MINDSET_SCENARIOS: { id: string; name: string; scene: string; developer: [string, string]; entrepreneur: [string, string] }[] = [
  {
    id: 'bakery', name: 'The bakery', scene: 'Your aunt owns a small bakery. She says every morning is chaos.',
    developer: ['Starts building an ordering app with online payment and a loyalty scheme.', 'The app works, but most customers walk in. The mornings are still chaotic.'],
    entrepreneur: ['Spends two mornings in the shop and asks what happened the last time it went wrong.', 'Learns that bulk orders taken by phone are forgotten. A shared order list solves most of it in a week.'],
  },
  {
    id: 'tuition', name: 'The tuition class', scene: 'A tuition teacher with 120 students says managing payments is tiring.',
    developer: ['Designs a full class management system with attendance, marks and video lessons.', 'The teacher uses one screen out of twelve and goes back to the notebook.'],
    entrepreneur: ['Asks who pays late, how the teacher finds out and what a reminder costs in time.', 'Tests a monthly reminder message with one class before building anything.'],
  },
  {
    id: 'guesthouse', name: 'The guest house', scene: 'A guest house owner hears that competitors are “using AI” and wants it too.',
    developer: ['Adds an AI chatbot to the website.', 'It answers general questions, but cannot say whether a room is free on Friday.'],
    entrepreneur: ['Reads the last fifty guest messages and counts what people ask.', 'Finds that most ask about availability and directions. That shows what a useful answer must connect to.'],
  },
]

export const MINDSET_PROMPTS = [
  { key: 'skills', label: 'What skills do you currently have?', hint: 'Include people skills, languages and hobbies, not only technical skills.' },
  { key: 'industries', label: 'What industries or communities do you understand?', hint: 'Think about family businesses, part-time jobs and your home town.' },
  { key: 'problems', label: 'What problems have you personally experienced?', hint: 'Choose moments that wasted your time or money.' },
  { key: 'reach', label: 'Who can you reach easily to understand their problems?', hint: 'Describe groups, such as “shop owners on my street”. Leave out names and phone numbers.' },
] as const

export const LENSES = [
  { id: 'manual', name: 'Repetitive manual tasks', ask: 'What do people write, count or copy by hand again and again?' },
  { id: 'slow', name: 'Time-consuming processes', ask: 'What takes hours that people wish took minutes?' },
  { id: 'communication', name: 'Communication difficulties', ask: 'Where do messages get lost, repeated or misunderstood?' },
  { id: 'information', name: 'Information gaps', ask: 'What do people need to know but find out too late?' },
  { id: 'expensive', name: 'Expensive activities', ask: 'What do people pay for and complain about?' },
  { id: 'mistakes', name: 'Frequent mistakes', ask: 'What goes wrong often enough that people expect it?' },
  { id: 'experience', name: 'Poor customer experiences', ask: 'When do customers wait, give up or leave annoyed?' },
  { id: 'access', name: 'Accessibility challenges', ask: 'Who is left out because of language, distance, age or disability?' },
  { id: 'waste', name: 'Wasted resources', ask: 'What is thrown away, left empty or left unused?' },
]

export const ENVIRONMENTS = [
  { id: 'home', name: 'Home and family', observation: 'A family keeps electricity, water and school payment dates on scraps of paper.', problem: 'Payments are missed, and nobody is sure who was meant to pay.', opportunity: 'A shared family reminder list in Tamil, Sinhala or English.' },
  { id: 'education', name: 'Education', observation: 'A teacher marks 40 exercise books every evening.', problem: 'Students get feedback a week later, after the class has moved on.', opportunity: 'Short weekly quizzes with quick feedback on common mistakes.' },
  { id: 'health', name: 'Healthcare', observation: 'Patients arrive at a clinic at dawn to get an early number.', problem: 'They lose half a day of work because nobody knows how long the queue will take.', opportunity: 'Queue updates by SMS, so people can come closer to their turn.' },
  { id: 'agriculture', name: 'Agriculture', observation: 'Vegetable farmers phone several traders each morning to compare prices.', problem: 'They often sell to the first buyer because the harvest will not keep.', opportunity: 'Daily local price information in the farmer’s own language.' },
  { id: 'retail', name: 'Retail', observation: 'Shop owners manually check stock levels.', problem: 'They discover unavailable products only when customers request them.', opportunity: 'Simple inventory alerts and demand forecasting.' },
  { id: 'restaurants', name: 'Restaurants', observation: 'A rice and curry shop guesses how many meals to cook.', problem: 'Food is thrown away on quiet days and runs out on busy ones.', opportunity: 'A simple daily sales record that suggests tomorrow’s quantity.' },
  { id: 'transport', name: 'Transportation', observation: 'Passengers ask one another whether the last bus has passed.', problem: 'People wait without knowing if a bus will come, especially in the evening.', opportunity: 'Passenger-shared bus sightings for one route.' },
  { id: 'tourism', name: 'Tourism', observation: 'A small guest house answers the same questions on WhatsApp all day.', problem: 'Late replies lose bookings to larger hotels.', opportunity: 'Ready answers in several languages, linked to room availability.' },
  { id: 'business', name: 'Small businesses', observation: 'A tailor keeps measurements and delivery dates in one notebook.', problem: 'Before festivals, orders are delayed and customers visit twice.', opportunity: 'An order list with due dates and a message when clothes are ready.' },
  { id: 'government', name: 'Government services', observation: 'People travel to an office and learn that one document is missing.', problem: 'They lose a day’s work and pay for transport again.', opportunity: 'A clear checklist for each service in all three languages.' },
  { id: 'finance', name: 'Finance and accounting', observation: 'A small business hands its accountant a bag of receipts once a year.', problem: 'Expenses are missed, and the owner never knows the real profit.', opportunity: 'Monthly receipt capture with a simple income and expense summary.' },
  { id: 'community', name: 'Local communities', observation: 'A sports club announces practice changes in three different chat groups.', problem: 'Members still arrive at the wrong time, and volunteers get tired of calling.', opportunity: 'One shared calendar with reminders.' },
]

export const SOURCES = ['I saw it happen', 'I experienced it', 'Someone told me', 'I read about it']

export const AI_AREAS = [
  { id: 'automation', name: 'Intelligent automation', does: 'Reduces repetitive administrative and operational tasks, including ones that involve untidy text or images.', example: 'Automatically extracting invoice information for small businesses.', customers: 'Small businesses, accountants, school offices', risks: 'It makes mistakes on unclear input. Someone must check amounts before they are used.', ask: 'Which repeated task in your problem follows roughly the same steps every time?' },
  { id: 'assistants', name: 'AI assistants and agents', does: 'Helps people complete tasks, find information or manage workflows through conversation.', example: 'A multilingual customer inquiry assistant for local hotels.', customers: 'Hotels, clinics, shops with many inquiries', risks: 'It can give confident wrong answers. Limit what it may do, and offer a way to reach a person.', ask: 'What do people keep asking, and where does the correct answer live today?' },
  { id: 'vision', name: 'Computer vision', does: 'Understands images and video, such as counting, detecting or reading.', example: 'Monitoring queue lengths or identifying available parking spaces without collecting unnecessary personal information.', customers: 'Car parks, supermarkets, event venues', risks: 'Cameras affect privacy. Count without identifying people, tell them it is there, and check it in poor light.', ask: 'What does someone check by looking, and could it be counted without recording who is there?' },
  { id: 'prediction', name: 'Prediction and forecasting', does: 'Finds patterns in past data and estimates what may be needed next.', example: 'Supporting retailers in estimating product demand.', customers: 'Retailers, restaurants, farmers’ groups', risks: 'It needs enough reliable history. It fails when conditions change suddenly.', ask: 'What do people guess today, and is there any record of what happened before?' },
  { id: 'voice', name: 'Voice and language technology', does: 'Makes digital services easier to access through natural speech and everyday language.', example: 'Tamil voice-based assistance for business inventory management.', customers: 'Shop owners, farmers, older people, people who prefer speaking to typing', risks: 'Accents, dialects and background noise reduce accuracy. Test with real speakers in real places.', ask: 'Who in your problem would find it easier to speak than to type?' },
  { id: 'personal', name: 'Personalisation', does: 'Adapts a service to individual needs, level or preferences.', example: 'Personalised learning exercises for students.', customers: 'Students, tuition classes, gyms', risks: 'It needs personal data. Collect as little as possible, and take extra care with children.', ask: 'Where does everyone get the same thing, although their needs differ?' },
  { id: 'documents', name: 'Document intelligence', does: 'Extracts, organises and summarises information from documents.', example: 'Helping businesses organise purchase orders and invoices.', customers: 'Trading companies, law offices, schools', risks: 'Documents can be confidential. Summaries can leave out something important.', ask: 'Which documents do people search through, and what are they looking for?' },
  { id: 'decision', name: 'AI-enabled decision support', does: 'Helps people analyse information and make more informed decisions while a human stays in charge.', example: 'Summarising sales trends for small business owners.', customers: 'Small business owners, managers, cooperatives', risks: 'People may trust it too much. Show the reasons, and let a person make the final decision.', ask: 'Which decision is made with too little information, and who should still have the final word?' },
]

export const APPROACHES = [
  { name: 'Needs AI', text: 'The input is messy or varied, such as speech, photos or free text, or the task is to predict.', example: 'Reading thousands of handwritten forms' },
  { name: 'Needs ordinary software', text: 'The rules are clear and the same input should always give the same result.', example: 'Booking a time slot' },
  { name: 'Needs a better process', text: 'People have the tools but no agreed way of working.', example: 'Deciding who confirms each order' },
  { name: 'Needs a human service', text: 'The value lies in care, trust or judgement.', example: 'Supporting a worried patient' },
]

/** `best` is the strongest answer, `partly` can be defended, `weak` misses the main need. */
type Fit = 'best' | 'partly' | 'weak'
export const QUIZ: { scenario: string; options: { text: string; fit: Fit; why: string }[] }[] = [
  {
    scenario: 'A salon needs an online appointment booking system.',
    options: [
      { text: 'AI solution', fit: 'weak', why: 'Free and booked slots follow exact rules. AI would add cost and possible mistakes to something that must be right every time.' },
      { text: 'Traditional software', fit: 'best', why: 'A calendar with clear rules does this reliably and cheaply. Several products exist already, so check those before building.' },
      { text: 'Process improvement', fit: 'partly', why: 'Agreeing who records phone bookings helps. But customers still cannot book by themselves, which is what the salon asked for.' },
      { text: 'Combination of approaches', fit: 'partly', why: 'You could add a rule about late cancellations to the booking system. The core need is still ordinary software.' },
    ],
  },
  {
    scenario: 'A shop needs to predict future stock demand.',
    options: [
      { text: 'AI solution', fit: 'partly', why: 'Prediction is a good use of AI, but only with reliable sales records. Many small shops do not have them yet.' },
      { text: 'Traditional software', fit: 'partly', why: 'Recording sales and warning at a low level may solve most of the problem. It will not anticipate festivals or seasons.' },
      { text: 'Process improvement', fit: 'weak', why: 'Counting stock regularly is useful, but it tells you about today and not about next month.' },
      { text: 'Combination of approaches', fit: 'best', why: 'Record sales consistently first, use simple software for alerts, then add forecasting once there is enough history.' },
    ],
  },
  {
    scenario: 'A restaurant needs digital menu access.',
    options: [
      { text: 'AI solution', fit: 'weak', why: 'Showing a list of dishes and prices needs no intelligence. AI would make a simple page slower and more expensive.' },
      { text: 'Traditional software', fit: 'best', why: 'A web page behind a QR code is enough. The real questions are who updates prices and what guests without a phone will use.' },
      { text: 'Process improvement', fit: 'partly', why: 'Someone must keep the menu up to date, so process matters. It does not put the menu on a phone.' },
      { text: 'Combination of approaches', fit: 'partly', why: 'Translation could be a helpful extra for tourists. Start with the simple page and see whether anyone asks for it.' },
    ],
  },
  {
    scenario: 'A school needs to automatically organise large volumes of documents.',
    options: [
      { text: 'AI solution', fit: 'best', why: 'The documents vary in layout and wording, which is where AI is strong. Student records are sensitive, so access and human checking must be planned.' },
      { text: 'Traditional software', fit: 'partly', why: 'Folders and search help if files are named well. They cannot sort thousands of mixed documents by themselves.' },
      { text: 'Process improvement', fit: 'partly', why: 'Clear naming rules prevent the problem from growing, but they do not sort the existing pile.' },
      { text: 'Combination of approaches', fit: 'best', why: 'Also a strong answer. AI sorts the existing pile, naming rules keep it tidy, and staff check anything uncertain.' },
    ],
  },
  {
    scenario: 'A hotel needs better communication between its staff.',
    options: [
      { text: 'AI solution', fit: 'weak', why: 'If nobody agrees who tells housekeeping about an early arrival, AI will not know either.' },
      { text: 'Traditional software', fit: 'partly', why: 'A shared task list can help, but only after the team agrees what goes in it and who responds.' },
      { text: 'Process improvement', fit: 'best', why: 'Start with a short handover at each shift change and one person responsible for each request. It costs almost nothing and may be enough.' },
      { text: 'Combination of approaches', fit: 'partly', why: 'This may be right later. Fix the handover first, then choose a simple tool that supports it.' },
    ],
  },
]

export const CUSTOMERS: Record<string, string> = {
  Teachers: 'teaching resources', Farmers: 'agricultural information', Retailers: 'supplier information', 'Restaurant owners': 'food safety and supplier information',
  Tourists: 'local travel information', Students: 'learning materials', Freelancers: 'client and contract information', 'Healthcare workers': 'patient instructions', 'Small business owners': 'business and tax information',
}

export const PROBLEMS: Record<string, string> = {
  'Repetitive work': 'spend less time on repetitive work',
  'Long waiting times': 'avoid long waiting times',
  'High operational costs': 'reduce their running costs',
  'Information overload': 'find the information that matters without reading everything',
  'Language barriers': 'access {topic} in their preferred language',
  'Poor coordination': 'coordinate better with the people around them',
  'Human errors': 'catch mistakes before they cause harm',
  'Lack of accessibility': 'use services that are difficult for them to access today',
  'Difficulty finding customers': 'find the right customers',
}

export const CAPABILITIES: Record<string, string> = {
  Automation: 'by automating routine steps',
  'Mobile application': 'using a simple mobile application',
  'Computer vision': 'using computer vision that understands photos or video',
  'Voice assistant': 'using a voice-based assistant',
  Prediction: 'using predictions based on past patterns',
  'AI assistant': 'using an AI assistant',
  'Data analytics': 'using clear insights from their own data',
  Marketplace: 'through an online marketplace',
  'Workflow management': 'using a shared workflow tool',
}

export const RATINGS = [
  { key: 'serious', label: 'How serious is the problem?' },
  { key: 'reach', label: 'How easily can you reach these customers?' },
  { key: 'know', label: 'How well do you understand their work?' },
] as const

export const ADVANTAGES = [
  { id: 'expertise', name: 'Industry-specific expertise', ask: 'What do you know about this work that an outsider would get wrong?' },
  { id: 'workflow', name: 'Unique workflows', ask: 'Which steps of their real day does your product follow?' },
  { id: 'integrations', name: 'Relevant integrations', ask: 'Which tools or records must it connect to in order to be useful?' },
  { id: 'experience', name: 'Better customer experience', ask: 'What becomes noticeably quicker or easier?' },
  { id: 'accessibility', name: 'Accessibility', ask: 'Who can use yours but not the alternatives?' },
  { id: 'trust', name: 'Trust and reliability', ask: 'What happens when it makes a mistake, and who puts it right?' },
  { id: 'relationships', name: 'Customer relationships', ask: 'Who already trusts you enough to try it first?' },
  { id: 'local', name: 'Local market understanding', ask: 'Which local habits, languages or payment methods do you handle?' },
  { id: 'data', name: 'Lawfully obtained and useful data', ask: 'What useful data could you collect with clear permission?' },
]

export const WRAPPER_PROMPTS = [
  { key: 'specific', label: 'Who exactly is it for, and what do they do today?' },
  { key: 'difference', label: 'What would customers lose if they used a general AI chatbot instead?' },
  { key: 'hardToCopy', label: 'What would be difficult for a competitor to copy?' },
  { key: 'withoutAi', label: 'If you removed the AI, what value would remain?' },
  { key: 'stronger', label: 'Write a stronger version of your idea.' },
] as const
