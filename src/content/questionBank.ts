import type { Objective } from '@/types'

export interface BankQuestion {
  text: string
  objective: Objective
  followUp: string
}

export const QUESTION_BANK: BankQuestion[] = [
  { objective: 'background', text: 'Can you walk me through a typical day in your role?', followUp: 'Which part of the day takes the most effort?' },
  { objective: 'background', text: 'How do you currently carry out this activity?', followUp: 'Who else is involved?' },
  { objective: 'existence', text: 'What challenges do you experience during this process?', followUp: 'Which of those affects you most?' },
  { objective: 'existence', text: 'Can you tell me about the last time this happened?', followUp: 'What did you do next?' },
  { objective: 'frequency', text: 'How often has this happened in the last month?', followUp: 'Is that usual, or was it a busy month?' },
  { objective: 'frequency', text: 'When was the last time you experienced this problem?', followUp: 'And the time before that?' },
  { objective: 'severity', text: 'What happens when this goes wrong?', followUp: 'Who is affected by it?' },
  { objective: 'severity', text: 'How much time does your current process take?', followUp: 'What would you normally be doing in that time?' },
  { objective: 'alternatives', text: 'How are you currently solving this problem?', followUp: 'What works well about that?' },
  { objective: 'alternatives', text: 'What have you already tried?', followUp: 'Why did you stop using it?' },
  { objective: 'payment', text: 'How much do you currently spend addressing this problem?', followUp: 'Who decides on that spending?' },
  { objective: 'payment', text: 'What was the last tool or service you paid for to help with this?', followUp: 'How did you decide it was worth paying for?' },
  { objective: 'access', text: 'Where do you usually look for help or new tools for your work?', followUp: 'Whose recommendation do you trust?' },
  { objective: 'closing', text: 'Is there anything else I should understand?', followUp: 'What did I not ask about?' },
  { objective: 'closing', text: 'Would you be comfortable with a follow-up conversation?', followUp: 'Who else faces this that I could speak to?' },
]
