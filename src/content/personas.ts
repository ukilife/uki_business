import type { Objective } from '@/types'

/** Fictional people for solo practice. Their replies are scripted, never real evidence. */
export interface Persona {
  id: string
  name: string
  role: string
  summary: string
  replies: Record<Objective, string[]>
}

export const PERSONAS: Persona[] = [
  {
    id: 'retail', name: 'Selvi', role: 'Small retail store owner', summary: 'Runs a neighbourhood grocery with one assistant. Tracks stock in a notebook.',
    replies: {
      background: ['I open at seven and close at nine. My assistant helps in the evenings. I do the ordering, the cash and the credit book myself.', 'I check the shelves by eye every morning, then write what is low in a notebook.'],
      existence: ['Credit is the headache. People take goods and pay at month end, and sometimes my book and their memory do not match.', 'Last Tuesday a customer said she had paid Rs. 1,200 already. I could not find the entry. I let it go because she is a regular.'],
      frequency: ['Arguments about credit, maybe twice a month. Small mismatches, almost every week.', 'The last one was on Tuesday. Before that, about ten days earlier.'],
      severity: ['I lose a little money, but losing a regular customer would be worse.', 'Adding up the credit book takes me about an hour every Sunday night.'],
      alternatives: ['The notebook. It is fast and it never runs out of battery.', 'My nephew installed an app once. Typing each item while customers waited was too slow, so I stopped after three days.'],
      payment: ['Nothing really, only the notebooks. Around Rs. 300 a month.', 'I pay for a card machine. The bank visited me and set it up, so it was easy to say yes.'],
      access: ['I ask the wholesaler and the other shop owners on this road.'],
      closing: ['You asked about stock, but honestly stock is fine. It is the credit book that keeps me up.', 'Yes, come after two in the afternoon. It is quiet then.'],
    },
  },
  {
    id: 'restaurant', name: 'Ravi', role: 'Restaurant owner', summary: 'Owns a 12-table restaurant that also takes phone and delivery orders.',
    replies: {
      background: ['I manage the kitchen and the counter. We have four staff at lunch and six at dinner.', 'Orders come by phone, from the tables and from a delivery app. The cashier writes all of them on slips.'],
      existence: ['Between twelve and two the slips pile up. The kitchen sometimes cooks them in the wrong order.', 'On Friday a phone order for eight people was missed. The slip fell behind the counter. They came to collect it and nothing was ready.'],
      frequency: ['A missed order, once a week. Late orders, every lunch time.', 'The last missed one was Friday.'],
      severity: ['We gave that family their meal free. That was about Rs. 6,000, and I do not think they have come back.', 'At peak hours the cashier spends more time on slips than on customers.'],
      alternatives: ['We bought coloured slips, one colour for each type of order. It helped a little.', 'We tried a tablet system for a month. The wifi dropped and the cooks went back to paper.'],
      payment: ['The delivery app takes a commission on each order. The slips cost almost nothing.', 'The tablet system was Rs. 4,500 a month. I cancelled it because it did not work at peak time.'],
      access: ['There is a WhatsApp group for restaurant owners in town. We share everything there.'],
      closing: ['Whatever you build, the cooks must be able to use it with wet hands.', 'Sure, but not on a weekend.'],
    },
  },
  {
    id: 'student', name: 'Kavin', role: 'University student', summary: 'Second-year student who travels 18 km to campus by bus.',
    replies: {
      background: ['I have lectures four days a week. I leave home at six thirty and take two buses.', 'I check with friends in our group chat to see if the bus has passed.'],
      existence: ['The second bus is the problem. I never know if it has already gone.', 'On Monday I waited fifty minutes. It turned out the bus had left early. I missed a lab.'],
      frequency: ['I am late at least once a week.', 'Monday, and also last Thursday.'],
      severity: ['Labs count for attendance, so missing them matters. Lectures I can catch up on.', 'I probably lose three hours a week just waiting.'],
      alternatives: ['The group chat works if someone is on the bus. When nobody is, I just wait.', 'I tried a bus timetable website, but the times were from two years ago.'],
      payment: ['I take a three-wheeler when I am desperate. That is Rs. 700, maybe twice a month.', 'I pay for mobile data. I do not really pay for apps.'],
      access: ['Instagram and our batch WhatsApp group. Nobody reads the notice board.'],
      closing: ['Honestly, it is only bad in the first semester. Later we have fewer early labs.', 'Yes, message me any time.'],
    },
  },
  {
    id: 'school', name: 'Mrs. Fernando', role: 'School administrator', summary: 'Handles records and parent communication for a school of 600 students.',
    replies: {
      background: ['I look after student records, attendance reports and letters to parents. There are two of us in the office.', 'Teachers mark paper registers. We type the totals into a spreadsheet every afternoon.'],
      existence: ['Parents tell us too late when a child is absent, and we tell them too late as well.', 'Last week a father came at noon asking why nobody had called. His son had not arrived that morning, and we only knew at two.'],
      frequency: ['Late registers, every day. A serious case like that one, once or twice a term.', 'Last Wednesday.'],
      severity: ['It is a safety matter, so the principal takes it very seriously.', 'Typing the registers takes about ninety minutes a day.'],
      alternatives: ['We call parents by phone for the younger grades only.', 'We tried an SMS service. Many parents had changed numbers and we never updated the list.'],
      payment: ['The SMS service was about Rs. 8,000 a month. The principal and the school board approve anything like that.', 'I cannot decide on spending myself.'],
      access: ['The zonal education office runs a meeting for administrators each term.'],
      closing: ['Please speak to a teacher as well. I only see the register after it leaves the classroom.', 'Yes, through the school office please.'],
    },
  },
  {
    id: 'freelancer', name: 'Nila', role: 'Freelancer', summary: 'Graphic designer working from home with six to eight clients.',
    replies: {
      background: ['I design logos and social media posts. Most of my clients are small local businesses.', 'I send an invoice as a PDF on WhatsApp and then I wait.'],
      existence: ['Getting paid on time. The design work is the easy part.', 'A client from October still has not paid. I have reminded them three times and it is awkward each time.'],
      frequency: ['About one in three invoices is late.', 'I sent a reminder this morning, actually.'],
      severity: ['One month I had to borrow money for rent while clients owed me Rs. 60,000.', 'Chasing takes perhaps two hours a week, but the stress is worse than the time.'],
      alternatives: ['I take a 50 percent advance from new clients now. That solved most of it with them.', 'I tried an invoicing tool. It was good, but my clients ignored its emails.'],
      payment: ['The tool had a free plan. I would only have paid for the reminders.', 'I pay for design software every month because I cannot work without it.'],
      access: ['Facebook groups for freelancers, and other designers I know.'],
      closing: ['With my old clients I do not want a tool to sound rude. The relationship matters more.', 'Of course.'],
    },
  },
  {
    id: 'sports', name: 'Mr. Imran', role: 'Local sports facility owner', summary: 'Rents out two indoor courts and a small football ground.',
    replies: {
      background: ['I own the place and I also answer the phone. My brother opens it in the mornings.', 'People call or send a WhatsApp message. I write the booking in a diary.'],
      existence: ['Double bookings happen, but the bigger problem is people who book and do not come.', 'On Saturday a team of ten did not show up. I had turned away two other groups for that slot.'],
      frequency: ['No-shows, two or three a week. A double booking, perhaps once in two months.', 'Saturday evening.'],
      severity: ['An empty evening slot is Rs. 3,000 lost. Mornings are empty anyway, so I do not mind those.', 'I am on the phone about an hour a day.'],
      alternatives: ['I ask regulars to pay first. New people do not like that.', 'I have not tried any software. The diary is always with me.'],
      payment: ['Nothing for booking. I pay Rs. 5,000 a month for a Facebook advertisement.', 'The floodlights were the last thing I paid for. More evening slots, more income.'],
      access: ['Coaches and team captains. If a captain likes something, the whole team follows.'],
      closing: ['Weekday mornings are my real problem. If you could fill those, I would listen.', 'Yes, come and see the place.'],
    },
  },
]
