import type { BlockId } from '@/types'

export interface BmcExample { id: string; name: string; type: string; lesson: string; blocks: Record<BlockId, string[]> }

/** Invented teaching examples. None describes a real or validated business. */
export const BMC_EXAMPLES: BmcExample[] = [
  {
    id: 'sports', name: 'Sports ground booking', type: 'Two-sided platform',
    lesson: 'Both sides are customers. If owners do not join, players have nothing to book.',
    blocks: {
      segments: ['Sports players who want to reserve grounds', 'Ground owners who want to manage bookings'],
      value: ['Players: convenient ground reservations without phone calls', 'Owners: simple booking management with no double bookings'],
      channels: ['Mobile app', 'Website', 'Sports communities', 'Direct outreach to ground owners'],
      relationships: ['Self-service booking', 'Booking notifications', 'Customer support', 'Personal onboarding for owners'],
      revenue: ['Monthly owner subscription', 'Commission on successful bookings'],
      activities: ['Platform development', 'Booking management', 'Owner onboarding', 'Customer support'],
      partners: ['Sports facility owners', 'Payment providers', 'Sports communities and clubs'],
      resources: ['Development team', 'Booking software', 'Cloud infrastructure', 'Facility information'],
      costs: ['Development and salaries', 'Hosting', 'Marketing', 'Customer support', 'Payment processing fees'],
    },
  },
  {
    id: 'restaurant', name: 'Local restaurant software', type: 'Business software',
    lesson: 'The buyer is the owner, but waiters use it all day. Both must be happy.',
    blocks: {
      segments: ['Family restaurants with 5 to 20 tables', 'Users: waiters and kitchen staff', 'Payer: the owner'],
      value: ['Fewer wrong orders at busy times', 'Owner sees daily sales from anywhere', 'Works when the internet is down'],
      channels: ['Visits to restaurants', 'Supplier introductions', 'Demonstration on a tablet'],
      relationships: ['Setup and staff training in person', 'Phone support in Tamil and Sinhala', 'Monthly check-in call'],
      revenue: ['Monthly subscription per restaurant', 'One-time setup fee'],
      activities: ['Software development', 'Staff training', 'Phone support', 'Offline testing'],
      partners: ['Tablet and printer suppliers', 'Restaurant suppliers', 'Payment provider'],
      resources: ['Developers', 'Support staff who know restaurants', 'Demo devices', 'Cloud hosting'],
      costs: ['Salaries', 'Travel for visits', 'Hosting', 'Demo devices', 'Refunds and replacements'],
    },
  },
  {
    id: 'tutoring', name: 'Online tutoring platform', type: 'Education service',
    lesson: 'The student learns, the parent pays and the tutor delivers. Three groups need three promises.',
    blocks: {
      segments: ['A/L students outside main towns', 'Payer: parents', 'Tutors who want more students'],
      value: ['Good subject teachers without travelling', 'Parents see attendance and progress', 'Tutors get students and payments organised'],
      channels: ['School networks', 'Parent messaging groups', 'Website', 'Live online classroom'],
      relationships: ['Free first lesson', 'Progress message to parents each month', 'Student study groups'],
      revenue: ['Monthly class fee', 'Commission from each tutor’s classes'],
      activities: ['Checking tutor quality', 'Scheduling classes', 'Recording lessons', 'Protecting children online'],
      partners: ['Experienced tutors', 'Schools', 'Video meeting provider', 'Payment provider'],
      resources: ['Tutor network', 'Class platform', 'Syllabus materials', 'Coordinator'],
      costs: ['Tutor payments', 'Video and hosting fees', 'Coordinator salary', 'Marketing', 'Child safety checks'],
    },
  },
  {
    id: 'invoices', name: 'AI invoice processing', type: 'AI-powered service',
    lesson: 'AI creates a cost for every invoice, and people must still check mistakes. Price for both.',
    blocks: {
      segments: ['Accounting firms with many small clients', 'Shops that receive paper invoices'],
      value: ['Less typing at month end', 'Unclear amounts are marked for checking', 'Reads mixed English, Sinhala and Tamil invoices'],
      channels: ['Direct sales to accounting firms', 'Accountant referrals', 'Web upload', 'Email'],
      relationships: ['Free trial with real invoices', 'A person reviews uncertain results', 'Weekly accuracy report'],
      revenue: ['Price per invoice processed', 'Monthly minimum fee'],
      activities: ['Testing AI accuracy', 'Human checking', 'Security and data protection', 'Sales to firms'],
      partners: ['AI model provider', 'Cloud provider', 'Accounting software companies'],
      resources: ['Developers', 'Test set of invoices used with permission', 'Trained reviewers', 'Secure storage'],
      costs: ['AI API cost per invoice', 'Reviewer wages', 'Security and data protection', 'Cloud storage', 'Salaries'],
    },
  },
  {
    id: 'bakery', name: 'Traditional bakery', type: 'No technology needed',
    lesson: 'The canvas works for any business. Here, the daily routine and location matter most.',
    blocks: {
      segments: ['Families within walking distance', 'Small shops that resell bread', 'People ordering birthday cakes'],
      value: ['Fresh bread at 6 in the morning', 'Reliable daily supply for shops', 'Cakes made to order'],
      channels: ['Shop counter', 'Delivery by three-wheeler', 'Phone orders'],
      relationships: ['Friendly personal service', 'Known by name', 'Monthly account for regular shops'],
      revenue: ['Daily bread and short eats sales', 'Wholesale to shops', 'Cake orders'],
      activities: ['Baking', 'Buying ingredients', 'Early delivery', 'Hygiene and quality checks'],
      partners: ['Flour and sugar suppliers', 'Small shops', 'Oven repair technician'],
      resources: ['Skilled baker', 'Oven', 'Shop in a busy street', 'Family recipes'],
      costs: ['Ingredients', 'Wages', 'Electricity and gas', 'Rent', 'Unsold bread'],
    },
  },
  {
    id: 'tourism', name: 'Local tourism experience', type: 'Service business',
    lesson: 'The community is a partner, not scenery. If it does not benefit, the business cannot last.',
    blocks: {
      segments: ['Independent travellers who want local food and culture', 'Sri Lankan families visiting from abroad'],
      value: ['Cook and eat with a local family', 'Small groups with a guide who speaks their language', 'Money reaches the village'],
      channels: ['Guest houses', 'Travel review sites', 'Social media', 'Messaging'],
      relationships: ['Personal messages before the visit', 'Host stays with the group', 'Photos and thank-you note afterwards'],
      revenue: ['Fee per guest', 'Private group bookings', 'Sales of local crafts'],
      activities: ['Planning visits', 'Training host families', 'Guiding', 'Food safety checks'],
      partners: ['Host families', 'Guest houses', 'Three-wheeler drivers', 'Local craft makers'],
      resources: ['Trained guide', 'Trusted host families', 'Local knowledge', 'First aid kit and insurance'],
      costs: ['Payments to hosts', 'Guide wages', 'Food', 'Transport', 'Insurance', 'Booking site fees'],
    },
  },
]
