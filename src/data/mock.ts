// All data in the mockup is static and lives here — there is no backend. Every name and number is invented.
import { reactive } from 'vue'

export type CallStatus = 'answered' | 'missed'

// A call decision: the coordinator (רכז/ת) recommends, the team lead (ראש/ת צוות) approves.
export type CallDecision = 'approved' | 'rejected' | 'pending'

export interface DialerRow {
  id: string
  personalNumber: string
  idNumber: string
  fullName: string
  gender: 'זכר' | 'נקבה'
  age: number
  birthDate: string
  stage: string
  stageGroup: 'beforeNotice' | 'afterNotice' | 'lapsed'
  track: string
  office: string
  /** The coordinator's recommendation (edited in the coordinator view). */
  recommendation: CallDecision
  /** The team lead's approval (edited in the team lead view). */
  approval: CallDecision
}

export const lastUpdated = '10:17'
export const editLockTime = '16:00'

// Live state of the dialer page; reactive so edits survive navigating away and back.
export const dialerState = reactive({
  lastUpdated,
  editLockTime,
  editClosed: false,
})

type Seed = [string, string, DialerRow['gender'], number, string, DialerRow['stageGroup'], string, string, CallDecision, CallDecision]
const stageLabels: Record<DialerRow['stageGroup'], string> = {
  beforeNotice: '1 - לפני הודעת פקיעה',
  afterNotice: '2 - אחרי הודעת פקיעה',
  lapsed: '3 - ההצעה בוטלה',
}
const seeds: Seed[] = [
  ['12345678', 'יואב רוזן', 'זכר', 19.7, '23.05.2005', 'beforeNotice', 'קבלה רגילה', 'הדר', 'rejected', 'pending'],
  ['22345671', 'אלון מזרחי', 'זכר', 21.8, '05.05.2003', 'afterNotice', 'קבלה רגילה', 'הגפן', 'approved', 'approved'],
  ['32345672', 'הדס קורן', 'נקבה', 20.7, '20.08.2004', 'beforeNotice', 'שוהה בחו״ל, ללא דחייה', 'הנגב', 'rejected', 'rejected'],
  ['42345673', 'רוני אלמוג', 'נקבה', 19.7, '18.03.2005', 'afterNotice', 'קבלה רגילה', 'הנגב', 'approved', 'approved'],
  ['52345674', 'עידו שפירא', 'זכר', 22.4, '29.11.2002', 'lapsed', 'קבלה רגילה', 'הכרמל', 'rejected', 'approved'],
  ['62345675', 'אריאל נחום', 'זכר', 23.8, '02.01.2001', 'beforeNotice', 'קבלה רגילה', 'הנגב', 'approved', 'pending'],
  ['72345676', 'גיל טל', 'זכר', 19.7, '15.09.2004', 'beforeNotice', 'קבלה רגילה', 'הנגב', 'pending', 'pending'],
  ['82345677', 'אסף בן חיים', 'זכר', 20.7, '10.12.2004', 'lapsed', 'קבלה רגילה', 'הנגב', 'pending', 'pending'],
  ['92345678', 'תמר אהרוני', 'נקבה', 19.8, '11.12.2004', 'beforeNotice', 'קבלה רגילה', 'הדר', 'approved', 'pending'],
  ['10234567', 'נדב ויס', 'זכר', 21.4, '04.07.2003', 'beforeNotice', 'קבלה רגילה', 'העמק', 'rejected', 'pending'],
  ['11234567', 'יעל גרינברג', 'נקבה', 20.4, '14.02.2004', 'beforeNotice', 'קבלה רגילה', 'העמק', 'rejected', 'pending'],
  ['12234567', 'עמית סלע', 'זכר', 19.5, '27.10.2005', 'afterNotice', 'קבלה רגילה', 'הנגב', 'approved', 'pending'],
]

export const dialerRows: DialerRow[] = reactive(
  seeds.map(([personalNumber, fullName, gender, age, birthDate, stageGroup, track, office, recommendation, approval], i) => ({
    id: String(i + 1),
    personalNumber,
    idNumber: String(209842881 + i * 7919).slice(0, 9),
    fullName,
    gender,
    age,
    birthDate,
    stage: stageLabels[stageGroup],
    stageGroup,
    track,
    office,
    recommendation,
    approval,
  })),
)
