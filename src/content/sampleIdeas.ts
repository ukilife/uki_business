import type { Combo } from '@/types'

type Source = { name: string; url: string }

export interface SampleIdea extends Combo {
  id: string
  name: string
  pitch: string
  statement: string
  scene: string
  payer: string
  ai: string
  exists: string
  sources: Source[]
  different: string
  advantage: string
  firstTest: string
  risk: string
  mustBeTrue: string
  /** Rupees per month. Invented starting points for the calculator, not market data. */
  money: { unit: string; price: number; cost: number; fixed: number }
}

/** When the “already exists” notes were last checked. */
export const SAMPLES_CHECKED = 'December 2026'

export const SAMPLE_IDEAS: SampleIdea[] = [
  {
    id: 'site-diary',
    name: 'Build From Abroad',
    pitch: 'Independent progress reports for people building a house in Sri Lanka while living overseas.',
    statement: 'How might we help overseas owners trust the progress of a house being built in Sri Lanka using site photos checked against the agreed plan?',
    customer: 'Overseas Sri Lankan home builders', problem: 'Cannot check building progress from abroad', capability: 'Photo and voice note checking',
    scene: 'An owner in Toronto pays the next instalment because a relative says the roof is “almost done”. Nobody has compared the work with the agreed stages.',
    payer: 'The owner abroad, monthly while the house is being built.',
    ai: 'Sorts site photos by room and stage, turns Tamil or Sinhala voice notes into an English report, and flags stages with no photo proof.',
    exists: 'Some builders already send overseas owners weekly updates or show live cameras. Those updates come from the builder being paid.',
    sources: [{ name: 'GRIT Constructions', url: 'https://www.expat.com/en/business/144750_grit-constructions.html' }, { name: 'MVIVO', url: 'https://www.dailymirror.lk/press_releases/More-Sri-Lankans-Living-Abroad-Are-Choosing-MVIVO-to-Build-Back-Home/335-334420' }],
    different: 'It works for the owner, not the builder, and links each payment to visible proof.',
    advantage: 'A trusted local visitor network and a record of what each building stage should look like.',
    firstTest: 'Visit one site weekly for a month. Send the owner a report you wrote by hand and ask them to pay for the second month.',
    risk: 'Photos cannot prove structural safety. Never replace a qualified engineer, and say so in every report.',
    mustBeTrue: 'Owners will pay someone independent instead of relying on a relative.',
    money: { unit: 'owners', price: 15000, cost: 7000, fixed: 120000 },
  },
  {
    id: 'offcuts',
    name: 'Offcut Match',
    pitch: 'Turns garment factory offcuts into searchable, ready-to-buy lots for small makers.',
    statement: 'How might we help small makers buy usable factory offcuts using photos that are sorted by colour, size and fabric?',
    customer: 'Bag, toy and craft makers', problem: 'Cannot find small amounts of affordable fabric', capability: 'Computer vision and a marketplace',
    scene: 'A bag maker needs 20 metres of navy fabric. A factory nearby has sacks of navy offcuts, but nobody has listed what is inside.',
    payer: 'Makers, through a margin on each lot sold.',
    ai: 'Reads a photo of a sack or table and suggests colour, usable piece sizes and pattern. A person confirms the fabric type.',
    exists: 'Offcuts are already sold informally, and brands such as House of Lonali make products from them. We found no Sri Lankan service that lists offcuts for small makers.',
    sources: [{ name: 'Cambridge TransTextile report', url: 'https://www.ifm.eng.cam.ac.uk/uploads/Resources/TransTextile_Report.pdf' }, { name: 'House of Lonali', url: 'https://yourstory.com/companies/lonali' }],
    different: 'It sells information as well as fabric: makers know what they are buying before they travel.',
    advantage: 'Supply agreements with factories and a growing library of labelled fabric photos.',
    firstTest: 'Sort three sacks by hand, post the lots in a WhatsApp group of makers and count how many are paid for.',
    risk: 'Factories may be bound by brand rules on leftover fabric. Get written permission first.',
    mustBeTrue: 'Factories will release small lots regularly, and makers will buy again.',
    money: { unit: 'regular makers', price: 6000, cost: 3500, fixed: 100000 },
  },
  {
    id: 'bakery',
    name: 'Morning Batch',
    pitch: 'Tells a bakery how much to bake tomorrow, using poya days, school holidays, rain and past sales.',
    statement: 'How might we help neighbourhood bakeries waste less bread using daily predictions based on local holidays, weather and past sales?',
    customer: 'Neighbourhood bakeries', problem: 'Unsold bread and items that run out early', capability: 'Prediction',
    scene: 'A bakery makes the same number of fish buns every day. On school holidays a tray is thrown away. On rainy evenings they sell out by five.',
    payer: 'The bakery owner, monthly.',
    ai: 'Learns the pattern for each item and suggests tomorrow’s quantity with a simple reason. The owner can always change it.',
    exists: 'A SLIIT student project is building forecasting for restaurants, and bakery forecasting tools are sold in Europe. We found none made for small Sri Lankan bakeries.',
    sources: [{ name: 'SLIIT Foresto project', url: 'https://foresto.netlify.app/' }, { name: 'British Baker on AI forecasting', url: 'https://bakeryinfo.co.uk/partner-features/ultra-fresh-over-produced-under-planned-why-ai-is-changing-bakery-forecasting-for-good/718568.article' }],
    different: 'No billing system needed. Staff send a photo or voice note of what is left at closing time.',
    advantage: 'Local demand patterns across many bakeries, which a new competitor would not have.',
    firstTest: 'Record leftovers for two weeks. Suggest quantities by hand for two more weeks and compare the waste.',
    risk: 'A bad suggestion costs money on the same day. Start with one item and show how uncertain the number is.',
    mustBeTrue: 'The money saved on waste is clearly more than the monthly fee.',
    money: { unit: 'bakeries', price: 4000, cost: 800, fixed: 90000 },
  },
  {
    id: 'parts',
    name: 'Part Finder',
    pitch: 'A mechanic sends a photo of a worn part and learns what it is and which nearby shop has it.',
    statement: 'How might we help small garages find the right spare part quickly using photo identification and live answers from nearby shops?',
    customer: 'Three-wheeler and motorcycle garages', problem: 'Hours lost searching for the right spare part', capability: 'Computer vision',
    scene: 'A mechanic closes the garage and carries a broken part to four shops. The vehicle, and its driver’s income, wait all day.',
    payer: 'Spare part shops, for each confirmed order.',
    ai: 'Suggests likely matches from a photo and vehicle model, then sends one question to several shops at once.',
    exists: 'mymech has a parts marketplace and ikman.lk has parts listings. We found no local service that identifies parts from a photo.',
    sources: [{ name: 'mymech', url: 'https://www.lankabusinessnews.com/mymech-sri-lankas-first-digital-platform-designed-to-connect-mechanics-and-vehicle-owners/' }, { name: 'ikman.lk parts', url: 'https://ikman.lk/en/ads/digana/auto-parts-accessories' }],
    different: 'It starts with the broken part in the mechanic’s hand, not with a part number or a listing.',
    advantage: 'Photos of confirmed matches, including local and compatible parts missing from official catalogues.',
    firstTest: 'Run a WhatsApp number for ten garages in one town. Phone the shops yourself and time each search.',
    risk: 'A wrong brake or steering part is dangerous. The shop must confirm the match before selling.',
    mustBeTrue: 'Shops will pay for orders they might have received anyway.',
    money: { unit: 'active shops', price: 5000, cost: 1000, fixed: 110000 },
  },
  {
    id: 'export',
    name: 'Label Ready',
    pitch: 'Checks a small food producer’s label and documents against the rules of the country they want to sell to.',
    statement: 'How might we help small food producers prepare correct export labels using document checks reviewed by an export specialist?',
    customer: 'Small spice and food producers', problem: 'Unsure which export label rules apply', capability: 'Document intelligence',
    scene: 'A spice producer has a buyer in Germany. The label has no allergen details, and reprinting 5,000 packets would remove the profit.',
    payer: 'The producer, for each product and country checked.',
    ai: 'Reads the label photo, compares it with a checked rule list, and shows what is missing and where the rule comes from.',
    exists: 'The Export Development Board runs label training, and consultants give advice. We found no local tool that checks a label for a small producer.',
    sources: [{ name: 'EDB labelling workshop', url: 'https://www.ft.lk/business/EDB-s-National-Packaging-Centre-empowers-exporters-with-EU-food-labelling-legislation-workshop/34-786251' }, { name: 'EU buyer requirements for spices', url: 'https://www.cbi.eu/market-information/spices-herbs/buyer-requirements' }],
    different: 'It reviews the producer’s actual label in Sinhala or Tamil, then an expert signs off.',
    advantage: 'An updated rule library, expert reviewers and a history of common local mistakes.',
    firstTest: 'Check ten labels by hand for one product and one country with help from an export officer. Charge for the last five.',
    risk: 'Rules change and mistakes are costly. Never promise approval, and show the date each rule was checked.',
    mustBeTrue: 'Enough small producers are close to exporting and will pay before a problem happens.',
    money: { unit: 'checks a month', price: 9000, cost: 4000, fixed: 100000 },
  },
  {
    id: 'safety',
    name: 'Two-Minute Toolbox',
    pitch: 'Creates short daily safety talks in Sinhala and Tamil from the real hazards on a work site.',
    statement: 'How might we help building contractors give useful daily safety talks using site photos turned into short Sinhala and Tamil audio?',
    customer: 'Small and medium building contractors', problem: 'Safety talks that workers do not understand or remember', capability: 'Voice and language technology',
    scene: 'A supervisor reads an English safety sheet to a mixed Sinhala and Tamil team. Everyone signs it. Nobody mentions the open lift shaft.',
    payer: 'The contractor, monthly for each site.',
    ai: 'Drafts a two-minute talk from today’s photo and task, speaks it in both languages, and asks workers one question by voice.',
    exists: 'Contractors already hold toolbox talks, and local research found such informal training is often more effective than formal courses. We found no local tool that builds them from site photos.',
    sources: [{ name: 'University of Moratuwa study', url: 'https://dl.lib.uom.lk/handle/123/24342' }],
    different: 'Each talk is about today’s site, in the workers’ language, and takes two minutes.',
    advantage: 'Approved safety content in both languages and relationships with contractors.',
    firstTest: 'Record talks for one site for two weeks with a safety officer. Ask workers the next day what they remember.',
    risk: 'Wrong advice can injure someone. A safety officer must approve every talk.',
    mustBeTrue: 'Contractors see enough value in fewer incidents or better records to pay monthly.',
    money: { unit: 'sites', price: 12000, cost: 4000, fixed: 130000 },
  },
  {
    id: 'tea',
    name: 'Leaf Feedback',
    pitch: 'Shows tea smallholders why their leaf was graded the way it was, and what to pluck differently next time.',
    statement: 'How might we help tea smallholders earn more from better leaf using photo grading with spoken advice at the collection point?',
    customer: 'Tea smallholders and leaf collectors', problem: 'No clear reason given for leaf quality grades', capability: 'Computer vision and voice',
    scene: 'A smallholder is told the leaf is poor and accepts a lower price. Nobody explains whether the plucking, the wait or the sack caused it.',
    payer: 'The tea factory, which needs a steady supply of better leaf.',
    ai: 'Estimates the share of good leaf from a photo at the collection point and gives one spoken tip in Tamil or Sinhala.',
    exists: 'This field is busy. Ballotronix reads leaf quality for growers and companies, and several research projects grade leaf from photos.',
    sources: [{ name: 'Solidaridad and Demetrix', url: 'https://ft.lk/agriculture/Solidaridad-and-Demetrix-introduce-cutting-edge-AI-based-agri-tech-solutions-to-Sri-Lanka-s-tea-industry/31-768515' }, { name: 'SLIIT leaf research', url: 'https://rda.sliit.lk/handle/123456789/3359' }],
    different: 'Others measure leaf for the buyer. This explains the result to the grower and tracks whether the next load improves.',
    advantage: 'Trust with collectors and grower history. Partnering with a grading company may beat competing with one.',
    firstTest: 'Spend two weeks at one collection point with an experienced leaf officer giving the tips. See if the next loads improve.',
    risk: 'A wrong grade affects income. Growers need a way to question it.',
    mustBeTrue: 'Clear feedback changes how people pluck, and factories will pay for that change.',
    money: { unit: 'collection points', price: 10000, cost: 3500, fixed: 130000 },
  },
  {
    id: 'tuition',
    name: 'Mistake Map',
    pitch: 'Shows a tuition teacher which misunderstanding is costing the class marks, from photos of written answers.',
    statement: 'How might we help tuition teachers see what a large class misunderstood using photos of handwritten Tamil and Sinhala answers?',
    customer: 'Tuition teachers with large classes', problem: 'No time to see why students lose marks', capability: 'Document intelligence',
    scene: 'A teacher with 120 students marks papers until midnight. Forty of them made the same mistake, but it is only noticed after the exam.',
    payer: 'The teacher or tuition institute, monthly.',
    ai: 'Groups similar mistakes across answer sheets and suggests what to teach again. The teacher decides every mark.',
    exists: 'EduOne, from a Sri Lankan company, marks answer sheets against a marking scheme. We could not confirm support for handwritten Tamil or Sinhala.',
    sources: [{ name: 'EduOne listing', url: 'https://www.producthunt.com/@dilankasanjaya/forums' }],
    different: 'It plans the next lesson for the whole class. It does not replace the teacher’s marking.',
    advantage: 'Syllabus-specific mistake patterns built with teachers, in both languages.',
    firstTest: 'Take one question from one class. Group the mistakes by hand and see if the teacher changes the next lesson.',
    risk: 'Children’s work is personal data. Remove names, get permission and keep photos only as long as needed.',
    mustBeTrue: 'Handwriting can be read well enough, and teachers will photograph the papers.',
    money: { unit: 'teachers', price: 3500, cost: 1200, fixed: 100000 },
  },
]

export const CROWDED: { name: string; text: string; source: Source }[] = [
  { name: 'A credit book app for small shops', text: 'Shopbook already sends payment reminders in Sinhala, Tamil and English.', source: { name: 'Shopbook', url: 'https://apps.apple.com/lk/app/shopbook/id1602633267' } },
  { name: 'A general tourism assistant', text: 'Dialog has piloted a multilingual one that works by phone call. Large hotels have their own.', source: { name: 'Dialog pilot', url: 'https://island.lk/dialog-launches-ai-powered-tourism-assistant/' } },
  { name: 'A government forms helper', text: 'The government has started publishing common forms online in three languages.', source: { name: 'Daily Mirror', url: 'https://www.dailymirror.lk/latest-news/Government-launches-23-trilingual-public-service-application-forms-online/342-344396' } },
]
