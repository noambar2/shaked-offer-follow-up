// Mock data for the offer follow-up area ("מעקב הצעות קבלה"): applicants who got an offer and haven't replied.
import { reactive } from 'vue'

export type TaskStatus = 'new' | 'returned' | 'overdue'

export const taskStatusLabel: Record<TaskStatus, string> = {
  new: 'חדש',
  returned: 'הוחזר לתיקון',
  overdue: 'מעל 48 שעות',
}

export interface FollowUpTask {
  id: string
  candidateId: string
  fullName: string
  idNumber: string
  gender: 'זכר' | 'נקבה'
  subTypeCode: string
  subType: string
  statusReasonCode: string
  statusReason: string
  declarationType: 'הודעת פקיעה' | 'ביטול הצעה'
  status: TaskStatus
  // Who currently holds the task, when it isn't mine.
  handler?: string
}

const base = [
  { candidateId: '167238237', fullName: 'מיכל אשכנזי', gender: 'נקבה', statusReasonCode: '01', statusReason: 'רגיל', declarationType: 'הודעת פקיעה' },
  { candidateId: '347280392', fullName: 'אביב קרמר', gender: 'זכר', statusReasonCode: '01', statusReason: 'רגיל', declarationType: 'ביטול הצעה' },
  { candidateId: '398438404', fullName: 'ליאת שגיא', gender: 'נקבה', statusReasonCode: '21', statusReason: 'בירור כתובת לפני פקיעה', declarationType: 'ביטול הצעה' },
  { candidateId: '927372903', fullName: 'ענבל דרור', gender: 'נקבה', statusReasonCode: '22', statusReason: 'תזכורת לפני פקיעה', declarationType: 'הודעת פקיעה' },
  { candidateId: '927372904', fullName: 'שני לביא', gender: 'נקבה', statusReasonCode: '31', statusReason: 'לא השיבה, ללא מענה', declarationType: 'ביטול הצעה' },
  { candidateId: '927372905', fullName: 'עוז פלד', gender: 'זכר', statusReasonCode: '33', statusReason: 'הודעת פקיעה', declarationType: 'הודעת פקיעה' },
] as const

const myStatuses: TaskStatus[] = ['returned', 'new', 'overdue', 'new', 'new', 'new']
const handlers = ['נטע ברגר', 'נטע ברגר', 'תומר אילון', 'תומר אילון', 'נטע ברגר', 'נטע ברגר']

function make(prefix: string, i: number, b: (typeof base)[number]): FollowUpTask {
  return {
    ...b,
    id: `${prefix}${i + 1}`,
    idNumber: '214567890',
    subTypeCode: '02',
    subType: 'אין מענה',
    status: myStatuses[i]!,
  }
}

export const followUpState = reactive({
  mine: base.map((b, i) => make('m', i, b)),
  others: base.map((b, i) => ({ ...make('o', i, b), handler: handlers[i] })),
})

export function findTask(id: string) {
  return followUpState.mine.find((t) => t.id === id) ?? followUpState.others.find((t) => t.id === id)
}

// Move a task from someone else's queue into mine.
export function pullTask(id: string) {
  const i = followUpState.others.findIndex((t) => t.id === id)
  if (i === -1) return
  const [task] = followUpState.others.splice(i, 1)
  followUpState.mine.unshift({ ...task!, handler: undefined, status: 'new' })
}

export const followUpKpis = {
  dialerApprovedPct: 22,
  mine: 13,
  newTasks: 10,
  returned: 3,
  withCoordinator: 21,
  withLead: 17,
  lapsedOffers: 6,
  lapsedFinal: 3,
  completed: 41,
  completedOf: 54,
  completedSinceYesterday: 12,
}

// True when the task currently sits in my queue (also after pulling it from someone else).
export function isMyTask(id: string) {
  return followUpState.mine.some((t) => t.id === id)
}
