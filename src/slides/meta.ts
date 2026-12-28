export interface SlideMeta {
  title: string
  short: string
  section: number
  minutes: number
  notes: string[]
  ask: string
  deeper: string[]
}

export const SECTIONS = [
  { name: 'Introduction and importance', minutes: 3 },
  { name: 'Customer identification and assumptions', minutes: 4 },
  { name: 'Data collection methods', minutes: 4 },
  { name: 'Interview question preparation', minutes: 5 },
  { name: 'Mock interview activity', minutes: 6 },
  { name: 'Reflection and assignment', minutes: 3 },
]

export const SESSION_MINUTES = 25

export const SLIDES: SlideMeta[] = [
  {
    title: 'Validate Before You Build', short: 'Welcome', section: 0, minutes: 1,
    ask: 'Ask the opening question, wait five seconds, then run the poll with a show of hands.',
    notes: [
      'Set the tone: nobody is in trouble for working on assumptions. Every founder starts there.',
      'Walk through the journey once. Point out that product development is the last step, not the first.',
      'Dashed shapes on this website mean “still a guess”. Solid shapes mean “backed by evidence”. Mention it now, because it returns on every page.',
    ],
    deeper: [
      'Validation means looking for evidence that could prove you wrong. If you only collect praise, you have not tested anything.',
      'Three months of building is expensive because you also give up everything else you could have learned in that time. Five conversations can be done in a week.',
    ],
  },
  {
    title: 'An Idea Is Not Evidence', short: 'Idea vs evidence', section: 0, minutes: 1,
    ask: 'Ask one student to state their idea, then ask the class: which part of that sentence is an assumption?',
    notes: [
      'Open the four cards in order. Read only the example aloud and let students read the explanation.',
      'Stress the wording of the validated finding: “initial evidence suggests” and “among the interviewed players”.',
    ],
    deeper: [
      'An assumption is anything that must be true for your idea to work, but that you have not checked. Most ideas rest on several: about the customer, the problem, the price and how you will reach people.',
      'A finding is only as wide as your sample. Ten players in one town tell you about those ten players. They do not tell you about every player in the country.',
    ],
  },
  {
    title: 'Why Business Ideas Fail', short: 'Why ideas fail', section: 0, minutes: 1,
    ask: 'Ask: which of these six is the easiest to fall into when you are excited about an idea?',
    notes: [
      'Do not read all six aloud. Pick two and give a local example for each.',
      'Run the scenario question. The key message is that building well does not help if nobody needs the result.',
    ],
    deeper: [
      'Ignoring alternatives is common because students search only for competing apps. A notebook, a phone call or simply doing nothing is also a competitor.',
      'Assuming customers will pay is risky because people separate “this is useful” from “I will spend money on it”. Look for what they already spend.',
    ],
  },
  {
    title: 'Who Is Your Real Customer?', short: 'Real customer', section: 1, minutes: 1.5,
    ask: 'Ask: in your project, is the person who uses it also the person who pays?',
    notes: [
      'Use the school example to show four different people behind one product.',
      'Contrast it with food ordering, where one person holds most roles.',
      'Let students answer the matching activity aloud before you select.',
    ],
    deeper: [
      '“Customer” is the broad word for whoever you are in a business relationship with. The other four words are more precise, which is why they are more useful when you plan interviews.',
      'When roles are split, interview each one. A teacher can tell you about the daily problem, but only the principal can tell you how the school approves spending.',
    ],
  },
  {
    title: 'Define Your Customer and Problem', short: 'Problem statement', section: 1, minutes: 1.5,
    ask: 'Give students 60 seconds to complete the form for their own idea. Ask one to read theirs aloud.',
    notes: [
      'If the customer is “everyone”, ask who has this problem most often. That is the starting segment.',
      'If the problem mentions an app, ask what happens today without the app.',
      'The statement can be copied straight into the interview workspace with the button under it.',
    ],
    deeper: [
      'A strong statement can be wrong. If no answer from a customer could disprove it, it is too vague to test.',
      'Narrow customers are easier to find and compare. “Owners of restaurants with fewer than five staff” is better than “food businesses”.',
    ],
  },
  {
    title: 'What Should We Validate?', short: 'What to validate', section: 1, minutes: 1,
    ask: 'Ask: which of these six would end your project if you were wrong about it?',
    notes: [
      'Show one or two areas only. Students can open the rest later.',
      'Problem validation generally comes before solution validation. There is no point testing a design for a problem nobody has.',
    ],
    deeper: [
      'Start with the riskiest assumption: the one that matters most and that you know least about.',
      'A problem can be real and still not worth solving. It has to happen often enough, or hurt enough, that people already try to fix it.',
    ],
  },
  {
    title: 'Customer Data Collection Methods', short: 'Collection methods', section: 2, minutes: 2.5,
    ask: 'Ask each pair to choose the two methods that suit their idea and say why.',
    notes: [
      'Spend most of the time on interviews, surveys and observation. These are the ones students will use this week.',
      'Point out the evidence type on each card. The method should follow from the evidence you need.',
      'Open the comparison table to close.',
    ],
    deeper: [
      'A common order is: market research to prepare, interviews to understand, a survey to measure, then a prototype to test the solution.',
      'Using two methods that agree makes a finding much stronger. If interviews say calling grounds is slow and you also time people doing it, you have two kinds of evidence for one claim.',
    ],
  },
  {
    title: 'Qualitative vs Quantitative Data', short: 'Data types', section: 2, minutes: 1.5,
    ask: 'Have the class vote with left hand for qualitative and right hand for quantitative.',
    notes: [
      'One line to remember: quantitative tells you how many, qualitative tells you why.',
      'The two examples describe the same problem. Show how each is incomplete alone.',
    ],
    deeper: [
      'Interviews can produce both types. “Seven of ten mentioned calling” is a count taken from conversations.',
      'Be careful with percentages from small samples. “70 percent” sounds like a large study. “7 of 10” is more honest.',
    ],
  },
  {
    title: 'How to Create Good Interview Questions', short: 'Creating questions', section: 3, minutes: 2,
    ask: 'Take one assumption from the class and build the chain together on the board.',
    notes: [
      'Work left to right through the chain. The question comes third, not first.',
      'Of the seven types, focus on open-ended, behaviour-based and follow-up questions.',
    ],
    deeper: [
      'Write the information you need before you write the question. If you cannot say what you will do with the answer, drop the question.',
      'The best follow-ups are often silence, “tell me more”, or repeating the customer’s last few words.',
    ],
  },
  {
    title: 'Good Questions vs Bad Questions', short: 'Good vs bad', section: 3, minutes: 1.5,
    ask: 'Before flipping each card, ask: how would you rewrite this one?',
    notes: [
      'Flip two or three cards with the class. Leave the others for students.',
      'Explain that people are kind. If a question invites praise, they will give it, and you will learn nothing.',
    ],
    deeper: [
      'Leading questions suggest an answer. Hypothetical questions ask people to predict themselves. Biased questions carry a judgement. Double-barrelled questions ask two things at once, so you cannot tell which one was answered.',
      'Past behaviour is the best clue to future behaviour. “When did you last…” is usually better than “Would you…”.',
    ],
  },
  {
    title: 'The Customer Interview Framework', short: 'Interview framework', section: 3, minutes: 1.5,
    ask: 'Ask two students to read the simulated conversation aloud.',
    notes: [
      'Six stages. In a three-minute mock interview, spend most of the time on problem exploration.',
      'In the conversation, point out that the entrepreneur never mentions a product.',
    ],
    deeper: [
      'Always ask permission before taking notes, and never record someone without their agreement.',
      'Aim to speak for less than a quarter of the conversation. If you are explaining, you are not learning.',
    ],
  },
  {
    title: 'Analyse Customer Evidence', short: 'Analyse evidence', section: 5, minutes: 0.75,
    ask: 'Ask: what does this data not tell us?',
    notes: [
      'This data is fictional. Say so out loud.',
      'Show the contradictory findings before the opportunities, so students see that good analysis includes both.',
      'If time is short, start the mock interview first (slide 14) and return to slides 12 and 13 during reflection.',
    ],
    deeper: [
      'An observation is something you saw or heard. An interpretation is what you think it means. Write them in separate columns, because other people may read the same observation differently.',
      'Contradictory answers often reveal a second segment. Here, the players with a fixed weekly slot do not have the problem at all.',
    ],
  },
  {
    title: 'Continue, Refine or Pivot', short: 'Decide', section: 5, minutes: 0.75,
    ask: 'Ask students to justify their choice using a number from the scenario.',
    notes: [
      'A pivot is not a failure. It is what the research was for.',
      'Refine is the most common result after a first round of interviews.',
    ],
    deeper: [
      'Decide what would change your mind before you look at the data. For example: “If fewer than three of eight owners describe this problem without prompting, we will pivot.”',
      'You can also decide that there is not enough evidence yet. In that case, the next step is more interviews, not more building.',
    ],
  },
  {
    title: 'Practical Challenge', short: 'Mock interviews', section: 4, minutes: 6,
    ask: 'Pair students, start the first round together, and call “swap” after three minutes.',
    notes: [
      'Six minutes in total: two rounds of three minutes.',
      'Ask students to open the playground on their own device. They can start with the question bank if they have not written questions.',
      'Students without a partner can choose a fictional customer for solo practice.',
      'Walk around and listen for leading questions. Note one good example to share afterwards.',
    ],
    deeper: [
      'When you play the customer, stay in character and answer honestly. Do not be helpful. Real customers will not know what you hope to hear.',
      'Mock interviews test your questions, not your idea. The answers are not evidence.',
    ],
  },
  {
    title: 'Real-World Validation Assignment', short: 'Assignment', section: 5, minutes: 1.5,
    ask: 'Ask every team to name the first real person they will interview, and when.',
    notes: [
      'Confirm the submission date and how teams should send you the PDF report.',
      'Show where the Real Customer Validation page is, and that it is separate from mock interviews.',
      'End on the closing statement.',
    ],
    deeper: [
      'Friends and family are the easiest people to find and the least reliable. Ask them to introduce you to someone who fits your segment instead.',
      'Interview until answers begin to repeat. For one narrow segment this often happens somewhere between five and ten conversations.',
    ],
  },
]
